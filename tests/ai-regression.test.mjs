import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { handleGeminiLearning } from '../server/gemini-learning.mjs';

const origin = 'https://speakroom.example.workers.dev';
const env = { SPEAKROOM_AUTH_MODE: 'sites', GEMINI_API_KEY: 'test-only', GEMINI_FREE_TIER_CONFIRMED: 'true' };
const scores = { context: 40, grammar: 25, vocabulary: 20, natural: 15 };

function makeRequest(path, method = 'POST', payload = {}) {
  return new Request(origin + path, {
    method,
    headers: {
      'Origin': origin,
      'oai-authenticated-user-id': 'verified-test-user',
      ...(method === 'POST' ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(method === 'POST' ? { body: JSON.stringify(payload) } : {}),
  });
}

function grade(accepted, severity, issues, corrected, original) {
  return { accepted, severity, issues, scores,
    corrected, original, natural: corrected,
    explanationVi: accepted ? 'Câu đúng.' : 'Sai ngữ pháp, cần sửa.',
    reaction: accepted ? 'Nice work!' : 'Please try that again.' };
}

async function withFakeGemini(result, callback) {
  const original = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url: String(url), options });
    return Response.json(result);
  };
  try { await callback(requests); } finally { globalThis.fetch = original; }
}

const task = (answer) => ({ level: 'beginner', gradingMode: 'guided_speaking',
  prompt: 'Where are you from?', answer, reference: 'I am from Hanoi.' });

test('grammar mistake never advances scripted speaking', async () => {
  const answer = 'I from Hanoi';
  await withFakeGemini({ candidates: [{ finishReason: 'STOP', content: { parts: [
    { text: JSON.stringify(grade(false, 'minor', [{ category: 'grammar',
      explanationVi: 'Thiếu động từ am.' }], 'I am from Hanoi.', answer)) },
  ] } }] }, async () => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task(answer)), env);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.accepted, false);
    assert.equal(body.severity, 'minor');
    assert.equal(body.issues[0].category, 'grammar');
  });
});

test('model cannot claim accepted when grammar is wrong', async () => {
  const answer = 'I from Hanoi';
  await withFakeGemini({ candidates: [{ finishReason: 'STOP', content: { parts: [
    { text: JSON.stringify(grade(true, 'minor', [{ category: 'grammar',
      explanationVi: 'Thiếu am.' }], 'I am from Hanoi.', answer)) },
  ] } }] }, async () => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task(answer)), env);
    assert.equal(response.status, 502);
    assert.equal((await response.json()).error.code, 'invalid_evaluation');
  });
});

test('valid equivalent answer may advance', async () => {
  const answer = "I'm from Da Nang.";
  await withFakeGemini({ candidates: [{ finishReason: 'STOP', content: { parts: [
    { text: JSON.stringify(grade(true, 'none', [], answer, answer)) },
  ] } }] }, async () => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task(answer)), env);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).accepted, true);
  });
});

test('AI provider failure cannot be mistaken for passing', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ error: { message: 'Quota exceeded' } }, { status: 429 });
  try {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task('I from Hanoi')), env);
    assert.equal(response.status, 429);
  } finally { globalThis.fetch = original; }
});

test('public callers cannot spoof Sites identity on Cloudflare without access auth', async () => {
  const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task('I am from Hanoi.')),
    { GEMINI_API_KEY: 'test-only', GEMINI_FREE_TIER_CONFIRMED: 'true' });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error.code, 'auth_not_configured');
});

test('cross-site requests are blocked', async () => {
  const request = new Request(origin + '/api/speakroom-ai/evaluate', {
    method: 'POST',
    headers: { Origin: 'https://hostile.example', 'oai-authenticated-user-id': 'test',
      'Content-Type': 'application/json' },
    body: JSON.stringify(task('I am from Hanoi.')),
  });
  const response = await handleGeminiLearning(request, env);
  assert.equal(response.status, 403);
});

test('text tutor provides a reply without opening microphone', async () => {
  await withFakeGemini({ candidates: [{ finishReason: 'STOP', content: {
    parts: [{ text: 'Hello! What do you like learning?' }] } }] }, async (requests) => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/chat', 'POST',
      { level: 'beginner', text: 'Hello', history: [] }), env);
    assert.equal(response.status, 200);
    assert.match((await response.json()).reply, /Hello/);
    assert.match(requests[0].url, /generateContent/);
  });
});

test('client never uses local regex match to bypass strict AI grading', () => {
  const source = readFileSync(new URL('../dist/practice.js', import.meta.url), 'utf8');
  assert.match(source, /if \(!feedback\.aside\) \{/);
  assert.match(source, /gradingMode: 'guided_speaking'/);
  assert.match(source, /if \(!feedback\.matched\) \{/);
  assert.doesNotMatch(source, /knownAnswer = examples\(turn\)/);
});

test('tutor text input is available independently of the voice session', () => {
  const source = readFileSync(new URL('../dist/live-tutor.js', import.meta.url), 'utf8');
  assert.match(source, /<form data-live-form class="live-text">/);
  assert.match(source, /fetch\(api\('chat'\)/);
});

test('worker deployment actually routes API through Worker script', () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  assert.equal(config.assets.binding, 'ASSETS');
  assert.ok(config.assets.run_worker_first.includes('/api/speakroom-ai/*'));
});

test('Live ephemeral token uses v1beta and locks Gemini Live model', async () => {
  const original = globalThis.fetch;
  let call;
  globalThis.fetch = async (url, options) => {
    call = { url: String(url), body: JSON.parse(options.body) };
    return Response.json({ name: 'auth_tokens/mock-test-token' });
  };
  try {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/live-token', 'POST',
      { level: 'beginner' }), env);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).model, 'gemini-3.8-live');
    assert.match(call.url, /\/v1beta\/auth_tokens$/);
    assert.equal(call.body.uses, 1);
    assert.equal(call.body.liveConnectConstraints.model, 'models/gemini-3.8-live');
    assert.deepEqual(call.body.liveConnectConstraints.config.responseModalities, ['AUDIO']);
  } finally { globalThis.fetch = original; }
});

test('voice client uses constrained v1beta WebSocket and attaches ephemeral token', () => {
  const source = readFileSync(new URL('../dist/live-tutor.js', import.meta.url), 'utf8');
  assert.match(source, /v1beta\.GenerativeService\.BidiGenerateContentConstrained/);
  assert.match(source, /url\.searchParams\.set\('access_token', grant\.token\)/);
  assert.match(source, /current\.closing\) stop\(/);
});

test('Gemini token unavailable is never silently presented as a working voice session', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ error: { message: 'Model not found' } }, { status: 404 });
  try {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/live-token', 'POST',
      { level: 'beginner' }), env);
    assert.equal(response.status, 503);
    assert.equal((await response.json()).error.code, 'provider_model_unavailable');
  } finally { globalThis.fetch = original; }
});
