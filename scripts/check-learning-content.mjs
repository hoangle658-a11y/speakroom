import assert from 'node:assert/strict';
import { open, readFile } from 'node:fs/promises';

import { lessons, speakingDrills } from '../dist/dialogue-catalog.js';
import { clauseExamBank } from '../dist/exam-clause-bank.js';
import { clauseExamQuestions } from '../dist/exam-clause-questions.js';
import { dialogueExamBank } from '../dist/exam-dialogue-bank.js';
import { dialogueExamQuestions } from '../dist/exam-dialogue-questions.js';
import { modalExamBank } from '../dist/exam-modal-bank.js';
import { modalExamQuestions } from '../dist/exam-modal-questions.js';
import { verbExamBank } from '../dist/exam-verb-bank.js';
import { verbExamQuestions } from '../dist/exam-verb-questions.js';
import { wordExamBank } from '../dist/exam-word-bank.js';
import { wordExamQuestions } from '../dist/exam-word-questions.js';
import { grammarExamQuestions } from '../dist/grammar-exam-data.js';
import { extraGrammarExamQuestions } from '../dist/grammar-exam-extra.js';
import { normalizeAnswer } from '../dist/grammar.js';
import { listeningExpansion } from '../dist/listening-expansion.js';
import { films, originals } from '../dist/listening.js';
import { chatLessons } from '../dist/dialogue-chat-catalog.js';
import { literacyUnits } from '../dist/literacy-course-data.js';
import { vocabularyLessons } from '../dist/vocabulary-data.js';

const args = process.argv.slice(2);
assert(args.length === 0 || (args.length === 1 && args[0] === '--data-only'),
  'Usage: node scripts/check-learning-content.mjs [--data-only]');
const dataOnly = args.includes('--data-only');
const dist = new URL('../dist/', import.meta.url);
const listening = [...originals, ...listeningExpansion, ...films];
const examQuestions = [
  ...grammarExamQuestions, ...extraGrammarExamQuestions,
  ...verbExamQuestions, ...wordExamQuestions, ...clauseExamQuestions, ...modalExamQuestions, ...dialogueExamQuestions,
  ...verbExamBank, ...wordExamBank, ...clauseExamBank, ...modalExamBank, ...dialogueExamBank,
];

function checkText(value, label) {
  assert(typeof value === 'string' && value.trim(), `${label} is empty`);
}

function checkUnique(values, label) {
  const seen = new Set();
  for (const value of values) {
    assert(!seen.has(value), `Duplicate ${label}: ${value}`);
    seen.add(value);
  }
}

function checkIds(records, label) {
  const ids = records.map(({ id }) => id);
  for (const id of ids) assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Invalid ${label} ID: ${id}`);
  checkUnique(ids, `${label} ID`);
}

function checkDialogue() {
  assert.equal(lessons.length, 30, 'Dialogue lesson count');
  assert.equal(lessons.filter(lesson => lesson.level === 'beginner').length, 21, 'Beginner dialogue lesson count');
  assert.equal(lessons.filter(lesson => lesson.level === 'advanced').length, 9, 'Advanced dialogue lesson count');
  checkIds([...lessons, ...speakingDrills], 'dialogue and speaking');
  const prompts = [];
  let answerModels = 0;
  for (const lesson of lessons) {
    for (const key of ['title', 'subtitle', 'intro', 'role', 'partner', 'icon']) {
      checkText(lesson[key], `${lesson.id} ${key}`);
    }
    assert.equal(lesson.turns.length, 10, `${lesson.id} turn count`);
    for (const [index, turn] of lesson.turns.entries()) {
      const label = `${lesson.id} turn ${index + 1}`;
      for (const key of ['prompt', 'promptVi', 'react', 'reactVi', 'hint']) {
        checkText(turn[key], `${label} ${key}`);
      }
      assert(turn.matches?.length && turn.matches.every(pattern => pattern instanceof RegExp), `${label} match patterns`);
      assert.equal(turn.alternatives?.length, 2, `${label} alternative answers`);
      const models = [{ en: turn.answer, vi: turn.answerVi }, ...turn.alternatives];
      for (const model of models) {
        checkText(model.en, `${label} English answer`);
        checkText(model.vi, `${label} Vietnamese answer`);
        const normalized = model.en.normalize('NFKC').replace(/[‘’]/g, "'");
        assert(turn.matches.some(pattern => new RegExp(pattern).test(normalized)), `${label} rejected model: ${model.en}`);
      }
      checkUnique(models.map(({ en }) => normalizeAnswer(en)), `${label} answer`);
      for (const reaction of turn.reactions ?? []) {
        assert(reaction.match instanceof RegExp, `${label} adaptive reaction match pattern`);
        checkText(reaction.en, `${label} adaptive English reaction`);
        checkText(reaction.vi, `${label} adaptive Vietnamese reaction`);
      }
      answerModels += models.length;
      prompts.push(normalizeAnswer(turn.prompt));
    }
  }
  assert.equal(prompts.length, 300, 'Dialogue turn count');
  checkUnique(prompts, 'dialogue prompt');
  assert.equal(answerModels, 900, 'Bilingual answer model count');

  assert.equal(speakingDrills.length, 120, 'Speaking drill count');
  const source = new Map(lessons.map(lesson => [lesson.id, lesson]));
  for (const drill of speakingDrills) {
    const lesson = source.get(drill.sourceLessonId);
    assert(lesson, `${drill.id} missing source lesson`);
    assert.equal(drill.level, lesson.level, `${drill.id} source level`);
    assert([0, 3, 6, 9].includes(drill.sourceTurnIndex), `${drill.id} invalid source turn`);
    assert.equal(drill.turns.length, 1, `${drill.id} turn count`);
    assert.deepEqual(drill.turns[0], lesson.turns[drill.sourceTurnIndex], `${drill.id} source turn`);
  }
  const drillSources = new Set(speakingDrills.map(drill => `${drill.sourceLessonId}:${drill.sourceTurnIndex}`));
  assert.equal(drillSources.size, speakingDrills.length, 'Distinct speaking drill source turns');

  console.log('Dialogue: 30 lessons (21 beginner, 9 advanced), 300 turns, 900 bilingual answers, 120 drills.');
}

function checkExamQuestions() {
  assert.equal(examQuestions.length, 1050, 'Exam question count');
  for (const level of ['beginner', 'intermediate', 'advanced']) {
    assert.equal(examQuestions.filter(question => question.level === level).length, 350, `${level} exam question count`);
  }
  checkIds(examQuestions, 'exam question');
  checkUnique(examQuestions.map(({ prompt }) => normalizeAnswer(prompt)), 'exam prompt');
  let choices = 0;
  let fills = 0;
  for (const question of examQuestions) {
    for (const key of ['prompt', 'topic', 'explanation']) checkText(question[key], `${question.id} ${key}`);
    assert(question.answers?.length, `${question.id} needs an answer`);
    for (const answer of question.answers) {
      checkText(answer, `${question.id} answer`);
      assert(normalizeAnswer(answer), `${question.id} answer normalizes to an empty string`);
    }
    if (question.kind === 'choice') {
      assert(question.options?.length >= 2, `${question.id} needs choices`);
      const options = question.options.map(normalizeAnswer);
      assert(options.every(Boolean), `${question.id} has an empty choice`);
      checkUnique(options, `${question.id} choice`);
      const correct = new Set(question.answers.map(normalizeAnswer));
      assert.equal(correct.size, 1, `${question.id} needs one correct choice`);
      assert(options.includes([...correct][0]), `${question.id} answer missing from choices`);
      choices++;
    } else {
      assert.equal(question.kind, 'text', `${question.id} invalid question kind`);
      assert(question.prompt.includes('___'), `${question.id} needs a blank for a typed answer`);
      fills++;
    }
  }
  console.log(`Grammar exams: ${examQuestions.length} questions (350 per level, ${choices} choice and ${fills} fill).`);
}

function normalizeListeningAnswer(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^a-z\d\s:]/g, ' ').replace(/\s+/g, ' ').trim();
}

async function checkListening() {
  assert.equal(originals.length, 6, 'Original listening recording count');
  assert.equal(listeningExpansion.length, 92, 'Additional listening recording count');
  assert.equal(films.length, 2, 'Listening film count');
  assert.equal(listening.length, 100, 'Listening item count');
  checkIds(listening, 'listening item');
  checkUnique(listening.map(({ question }) => normalizeAnswer(question)), 'listening question');
  checkUnique(listening.map(({ media }) => media), 'listening media URL');
  for (const item of listening) {
    for (const key of ['title', 'english', 'question', 'solution', 'listenHint', 'credit']) {
      checkText(item[key], `${item.id} ${key}`);
    }
    assert(['Cơ bản', 'Trung cấp', 'Nâng cao'].includes(item.level), `${item.id} invalid level`);
    assert(item.criteria?.length && item.criteria.every(pattern => pattern instanceof RegExp), `${item.id} answer criteria`);
    const modelAnswers = item.solution.split(' / ');
    assert.equal(modelAnswers.length, 2, `${item.id} needs two model answer languages`);
    for (const answer of modelAnswers) {
      checkText(answer, `${item.id} model answer`);
      const normalized = normalizeListeningAnswer(answer);
      assert(item.criteria.every(pattern => new RegExp(pattern).test(normalized)), `${item.id} rejects model: ${answer}`);
    }

    if (item.category === 'film') {
      assert(films.includes(item), `${item.id} missing from film list`);
      for (const key of ['media', 'source', 'watch']) assert.equal(new URL(item[key]).protocol, 'https:', `${item.id} ${key}`);
      assert(Number.isFinite(item.cue?.seconds) && item.cue.seconds > 0 && item.cue.label, `${item.id} film cue`);
      assert.match(item.captions, /^\.\/captions\/[a-z0-9-]+\.vtt$/, `${item.id} captions path`);
      assert.match(await readFile(new URL(item.captions, dist), 'utf8'), /^\uFEFF?WEBVTT\b/, `${item.id} captions format`);
      checkText(item.license?.name, `${item.id} film license`);
      assert.equal(new URL(item.license.url).protocol, 'https:', `${item.id} film license URL`);
    } else {
      assert(['dialogue', 'story'].includes(item.category), `${item.id} invalid listening category`);
      assert.equal(item.media, `./audio/${item.id}.mp3`, `${item.id} recording path`);
      assert(item.lines?.length >= 2, `${item.id} transcript needs at least two lines`);
      for (const [speaker, en, vi] of item.lines) {
        if (item.category === 'dialogue') checkText(speaker, `${item.id} transcript speaker`);
        checkText(en, `${item.id} English transcript`);
        checkText(vi, `${item.id} Vietnamese transcript`);
      }
    }
  }
  console.log('Listening: 98 bilingual recordings and two films with captions and cues.');
}

async function checkMp3(path) {
  const file = await open(new URL(path, dist), 'r');
  try {
    const { size } = await file.stat();
    assert(size >= 500, `Empty or truncated MP3: ${path}`);

    const header = Buffer.alloc(10);
    await file.read(header, 0, header.length, 0);
    let frameOffset = 0;
    if (header.toString('ascii', 0, 3) === 'ID3') {
      const sizeBytes = header.subarray(6);
      assert(sizeBytes.every(byte => byte < 128), `Invalid ID3 metadata size: ${path}`);
      frameOffset = 10 + sizeBytes.reduce((length, byte) => length * 128 + byte, 0);
      if (header[3] === 4 && (header[5] & 0x10)) frameOffset += 10;
    }

    const frame = Buffer.alloc(4);
    const { bytesRead } = await file.read(frame, 0, frame.length, frameOffset);
    assert(bytesRead === frame.length && frame[0] === 0xff && (frame[1] & 0xe0) === 0xe0
      && (frame[1] & 0x18) !== 0x08 && (frame[1] & 0x06) === 0x02
      && (frame[2] >> 4) > 0 && (frame[2] >> 4) < 15 && (frame[2] & 0x0c) !== 0x0c,
    `No valid MPEG Layer III frame after metadata: ${path}`);
  } finally {
    await file.close();
  }
}

async function checkAudio() {
  const { voiceClips } = await import('../dist/voice-clips.js');
  assert.deepEqual(Object.keys(voiceClips).sort(), lessons.map(lesson => lesson.id).sort(), 'Practice manifest lesson IDs');
  const recordings = new Set();
  let mappings = 0;
  for (const { id, turns } of lessons) {
    const clips = voiceClips[id];
    for (const [index, turn] of turns.entries()) {
      const required = [turn.prompt, turn.react, turn.answer, ...(turn.reactions ?? []).map(({ en }) => en)];
      for (const text of required) {
        assert(Object.hasOwn(clips, text), `${id} turn ${index + 1} missing practice clip for ${text}`);
      }
    }
    for (const [text, filename] of Object.entries(clips)) {
      checkText(text, `${id} practice clip text`);
      assert.match(filename, /^[a-z]+_[a-z0-9]+-[a-f0-9]{16}\.mp3$/, `${id} invalid practice clip filename`);
      recordings.add(`./voice/${filename}`);
      mappings++;
    }
  }
  for (const path of recordings) await checkMp3(path);
  for (const item of listening) if (item.category !== 'film') await checkMp3(item.media);

  console.log(`Audio: ${mappings} practice mappings, ${recordings.size} practice MP3s and 98 listening MP3s.`);
}

function checkCourses() {
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  for (const [label, items, minimum] of [['chat', chatLessons.map(item => ({ ...item, level: item.cefr })), 8],
    ['vocabulary', vocabularyLessons, 6], ['literacy', literacyUnits, 5]]) {
    checkIds(items, label);
    for (const level of levels) assert(items.filter(item => item.level === level).length >= minimum, `${label} needs more ${level} content`);
    assert(items.every(item => levels.includes(item.level)), `${label} level`);
  }
  for (const { id, intro, partner, turns } of chatLessons) {
    // The AI routes accept at most these lengths.
    assert(intro.length <= 400 && partner.length <= 200, `${id} context length`);
    assert.equal(turns.length, 10, `${id} turn count`);
    turns.forEach((turn, index) => {
      for (const key of ['prompt', 'promptVi', 'answer', 'answerVi', 'hint', 'react', 'reactVi']) checkText(turn[key], `${id} turn ${index + 1} ${key}`);
      assert(turn.alternatives?.length, `${id} turn ${index + 1} alternatives`);
      assert(turn.react.length <= 600 && turn.prompt.length <= 1000, `${id} turn ${index + 1} length`);
    });
  }
  for (const { id, entries, exercises, task } of vocabularyLessons) {
    assert(entries.length >= 6 && exercises.length >= 3, `${id} size`);
    for (const exercise of exercises) {
      checkText(exercise.explanation, `${id} explanation`);
      if (exercise.kind === 'choice') {
        checkUnique(exercise.options, `${id} option`);
        assert(exercise.options.includes(exercise.answers[0]), `${id} answer missing from choices`);
      } else assert(exercise.prompt.includes('___'), `${id} needs a blank`);
    }
    checkText(task.example, `${id} task example`);
  }
  for (const unit of literacyUnits) {
    for (const key of ['title', 'genre', 'strategy', 'task', 'model', 'review']) checkText(unit[key], `${unit.id} ${key}`);
    assert(unit.model.length <= 3000 && unit.task.length <= 1500, `${unit.id} length`);
    assert(unit.questions.length >= 4 && unit.plan.length && unit.sources.length, `${unit.id} size`);
    for (const [question, options, explanation] of unit.questions) {
      checkText(question, `${unit.id} question`);
      checkText(explanation, `${unit.id} explanation`);
      assert(options.length === 3, `${unit.id} option count`);
      checkUnique(options, `${unit.id} option`);
    }
  }
  console.log(`Courses: ${chatLessons.length} chats, ${vocabularyLessons.length} vocabulary topics, ${literacyUnits.length} reading and writing units.`);
}

checkDialogue();
checkCourses();
checkExamQuestions();
await checkListening();
if (dataOnly) console.log('Data-only check complete. MP3 and practice manifest checks skipped.');
else await checkAudio();
