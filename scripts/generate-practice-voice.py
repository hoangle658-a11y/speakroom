"""Generate static Kokoro speech files from the English practice lessons.

Run with Python 3.12, kokoro-onnx 0.6.1, Node 22+ and FFmpeg with libmp3lame.
Provide Kokoro v1.0 int8 ONNX weights and voices-v1.0.bin from the Kokoro ONNX release.
"""

import argparse
from concurrent.futures import ProcessPoolExecutor
from hashlib import sha256
import json
import os
from pathlib import Path
import subprocess
import sys

from kokoro_onnx import Kokoro
import onnxruntime

PROJECT = Path(__file__).resolve().parents[1]
DIST = PROJECT / 'dist'
GENERICS = (
    'Sure, let me say that again.',
    'Got it! Thanks for telling me.',
    'Anytime! Shall we give that question a go?',
    'Hey there! Want to try that question?',
    'Well, that was a plot twist! Want to try that question again?',
    "I might've missed what you meant. Can you put it another way?",
    "Hang on, I think we took a little detour! Let's try that one again.",
)
PARTNER_VOICES = {
    'introductions': 'am_michael',
    'coffee': 'af_heart',
    'directions': 'am_liam',
    'shopping': 'af_sarah',
    'daily-life': 'af_bella',
    'weekend': 'am_puck',
    'airport': 'af_kore',
    'phone': 'am_fenrir',
    'interview': 'am_michael',
    'opinions': 'af_sarah',
    'presentation': 'am_liam',
    'hospitality-restaurant-welcome': 'am_liam',
    'hospitality-hotel-check-in': 'af_heart',
    'hospitality-ordering': 'af_sarah',
    'hospitality-payment': 'af_bella',
    'hospitality-long-stay': 'am_puck',
    'hospitality-extension': 'af_kore',
    'hospitality-service-recovery': 'af_sarah',
    'hospitality-restaurant-recovery': 'am_liam',
    'extra-c-library-study': 'af_sarah',
    'extra-c-send-package': 'af_kore',
    'extra-c-laundromat': 'am_liam',
    'extra-c-city-bike-rental': 'am_echo',
    'extra-c-roommate-dinner': 'af_bella',
    'extra-c-hotel-comfort-request': 'am_michael',
    'extra-c-restaurant-takeout-desk': 'af_heart',
    'extra-c-accessible-conference': 'af_heart',
    'extra-c-project-near-miss': 'am_michael',
    'extra-c-hotel-water-leak': 'af_kore',
    'extra-c-restaurant-event-count': 'am_liam',
}
DEFAULT_VOICES = ('af_heart', 'am_michael', 'af_bella', 'am_liam')
MODEL_ANSWER_VOICE = 'af_nova'
renderer = None


def read_lessons(paths):
    loader = """
      import { resolve } from 'node:path';
      import { pathToFileURL } from 'node:url';
      const sources = await Promise.all(process.argv.slice(1).map(path =>
        import(pathToFileURL(resolve(path)).href)));
      const lessons = sources.flatMap(item => item.lessons ?? item.hospitalityLessons ?? item.default);
      console.log(JSON.stringify(lessons));
    """
    result = subprocess.run(
        ['node', '--input-type=module', '--eval', loader, *map(str, paths)],
        check=True, capture_output=True, text=True, encoding='utf-8'
    )
    return json.loads(result.stdout)


def build_index(lessons, include_alternatives=False):
    clips = {}
    recordings = {}
    for index, lesson in enumerate(lessons):
        lesson_id = lesson['id']
        partner = PARTNER_VOICES.get(lesson_id, DEFAULT_VOICES[index % len(DEFAULT_VOICES)])
        speed = 0.94 if lesson['level'] == 'beginner' else 1.0
        prompts = list(GENERICS)
        answers = []
        for turn in lesson['turns']:
            prompts.append(turn['prompt'])
            if turn.get('react'):
                prompts.append(turn['react'])
            prompts.extend(reaction['en'] for reaction in turn.get('reactions', []))
            answers.append(turn['answer'])
            if include_alternatives:
                answers.extend(alternative['en'] for alternative in turn.get('alternatives', []))
        index_for_lesson = clips[lesson_id] = {}
        for voice, phrases in ((partner, prompts), (MODEL_ANSWER_VOICE, answers)):
            for text in phrases:
                if text in index_for_lesson:
                    continue
                digest = sha256(f'{voice}\n{speed}\n{text}'.encode()).hexdigest()[:16]
                filename = f'{voice}-{digest}.mp3'
                index_for_lesson[text] = filename
                recordings[filename] = (text, voice, speed)
    return clips, recordings


def initialize_renderer(model_path, voices_path):
    global renderer
    options = onnxruntime.SessionOptions()
    options.intra_op_num_threads = 1
    options.inter_op_num_threads = 1
    options.log_severity_level = 3
    session = onnxruntime.InferenceSession(
        model_path, sess_options=options, providers=['CPUExecutionProvider']
    )
    renderer = Kokoro.from_session(session, voices_path)


def render_clip(task):
    output, text, voice, speed = task
    output = Path(output)
    samples, rate = renderer.create(text, voice=voice, speed=speed, lang='en-us')
    if len(samples) < rate / 5:
        raise RuntimeError(f'Audio shorter than 200ms for {text!r}')
    temporary = output.with_suffix(f'.{os.getpid()}.part.mp3')
    subprocess.run(
        [
            'ffmpeg', '-hide_banner', '-loglevel', 'error', '-threads', '1', '-y',
            '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', 'pipe:0',
            '-c:a', 'libmp3lame', '-b:a', '56k', str(temporary)
        ],
        input=samples.astype('<f4', copy=False).tobytes(), check=True
    )
    temporary.replace(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--model', type=Path, required=True)
    parser.add_argument('--voices', type=Path, required=True)
    parser.add_argument('--jobs', type=int, default=2)
    parser.add_argument('--lesson-file', type=Path, action='append',
                        help='Repeat to include additional lesson modules.')
    parser.add_argument('--assets-only', action='store_true',
                        help='Cache rendered clips without changing the published index.')
    parser.add_argument('--include-alternatives', action='store_true',
                        help='Also render each alternative answer.')
    args = parser.parse_args()
    catalog = DIST / 'dialogue-catalog.js'
    if args.lesson_file:
        paths = args.lesson_file
    elif catalog.is_file():
        paths = [catalog]
    else:
        paths = [DIST / 'lessons.js', DIST / 'hospitality.js']
    clips, recordings = build_index(read_lessons(paths), args.include_alternatives)
    voice_directory = DIST / 'voice'
    voice_directory.mkdir(exist_ok=True)
    pending = []
    for filename, recording in recordings.items():
        path = voice_directory / filename
        if not path.is_file() or path.stat().st_size < 500:
            pending.append((str(path), *recording))
    print(f'{len(clips)} lessons, {len(recordings)} recordings, {len(pending)} titles to synthesize.', flush=True)
    if pending:
        with ProcessPoolExecutor(
            max_workers=args.jobs, initializer=initialize_renderer,
            initargs=(str(args.model), str(args.voices))
        ) as executor:
            for count, _ in enumerate(executor.map(render_clip, pending), 1):
                if count % 20 == 0 or count == len(pending):
                    print(f'Generated {count}/{len(pending)} clips.', flush=True)

    if args.assets_only:
        return 0

    manifest = DIST / 'voice-clips.js'
    pending_manifest = manifest.with_suffix('.js.part')
    pending_manifest.write_text(
        'export const voiceClips = ' + json.dumps(clips, ensure_ascii=False, indent=2) + ';\n',
        encoding='utf-8'
    )
    pending_manifest.replace(manifest)
    print(f'Wrote {manifest} with {sum(len(item) for item in clips.values())} English text entries.')


if __name__ == '__main__':
    sys.exit(main())
