const SAMPLE_MS = 50;
const CALIBRATION_SAMPLES = 5;
const ACTIVE_SAMPLES = 3;
const RESUME_GAP_MS = 350;
const MIN_VOICE_RMS = 0.009;

export const practiceSilenceMs = 5_000;

function signalRms(samples) {
  let sum = 0;
  let squares = 0;
  for (const sample of samples) {
    sum += sample;
    squares += sample * sample;
  }
  const mean = sum / samples.length;
  return Math.sqrt(Math.max(0, squares / samples.length - mean * mean));
}

export function monitorPracticeSilence(stream, {
  onSilence,
  onActivity,
  onUnavailable,
  silenceMs = practiceSilenceMs,
  AudioContext = globalThis.AudioContext ?? globalThis.webkitAudioContext,
  now = () => performance.now(),
  schedule = (handler, interval) => setInterval(handler, interval),
  unschedule = interval => clearInterval(interval),
} = {}) {
  const tracks = stream?.getAudioTracks?.() ?? [];
  const calibration = [];
  let context;
  let source;
  let analyser;
  let timer;
  let stopped = false;
  let lastSample;
  let lastSpeech;
  let voiceSamples = 0;
  let noise = 0;

  function stop() {
    if (stopped) return;
    stopped = true;
    if (timer !== undefined) unschedule(timer);
    source?.disconnect();
    analyser?.disconnect();
    if (context && context.state !== 'closed') context.close().catch(() => {});
  }

  function unavailable() {
    if (stopped) return;
    stop();
    onUnavailable?.();
  }

  function noteSpeech(time) {
    const firstOrResumed = lastSpeech === undefined || time - lastSpeech > RESUME_GAP_MS;
    lastSpeech = time;
    if (firstOrResumed) onActivity?.();
  }

  function markSpeech() {
    if (!stopped) noteSpeech(now());
  }

  function sampleSilence(samples) {
    const time = now();
    const hasInput = tracks.some(track => track.enabled && !track.muted && track.readyState === 'live');
    if (context.state !== 'running' || !hasInput || (lastSample !== undefined && time - lastSample > 4 * SAMPLE_MS)) {
      // A paused graph or a throttled tab can't confirm silence during the gap.
      if (lastSpeech !== undefined) lastSpeech = time;
      lastSample = undefined;
      voiceSamples = 0;
      return;
    }
    lastSample = time;
    analyser.getFloatTimeDomainData(samples);
    const rms = signalRms(samples);
    if (calibration.length < CALIBRATION_SAMPLES) {
      calibration.push(rms);
      if (calibration.length === CALIBRATION_SAMPLES) {
        calibration.sort((first, second) => first - second);
        noise = calibration[1];
      }
      return;
    }

    const threshold = Math.max(MIN_VOICE_RMS, 2.8 * noise + 0.002);
    if (rms >= threshold) {
      if (++voiceSamples >= ACTIVE_SAMPLES) noteSpeech(time);
    } else {
      voiceSamples = 0;
      noise += (rms - noise) * (rms < noise ? 0.12 : 0.025);
    }
    if (!stopped && lastSpeech !== undefined && voiceSamples === 0 && time - lastSpeech >= silenceMs) {
      stop();
      onSilence?.();
    }
  }

  async function start() {
    try {
      if (!tracks.length || !AudioContext) throw new Error('Audio input unavailable');
      context = new AudioContext();
      source = context.createMediaStreamSource(stream);
      analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      const samples = new Float32Array(analyser.fftSize);
      source.connect(analyser);
      await context.resume();
      if (!stopped) timer = schedule(() => sampleSilence(samples), SAMPLE_MS);
    } catch {
      if (!stopped) queueMicrotask(unavailable);
    }
  }

  start();
  return { stop, markSpeech };
}
