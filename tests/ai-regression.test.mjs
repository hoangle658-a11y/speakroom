import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import worker, { handleGeminiLearning } from '../server/gemini-learning.mjs';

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

function tutorTurn(reply, corrected = '') {
  const turn = { kind: corrected ? 'correction' : 'reply', reply, corrected };
  return { candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify(turn) }] } }] };
}

const tutorJson = value => ({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify(value) }] } }] });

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
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.accepted, false);
    assert.equal(body.issues.length, 1);
  });
});

test('a silent rewrite is treated as a correction, and overlong feedback is shortened', async () => {
  const answer = 'I from Hanoi';
  const result = { ...grade(true, 'none', [], 'I am from Hanoi.', answer), explanationVi: 'Thiếu động từ. '.repeat(200) };
  await withFakeGemini(tutorJson(result), async () => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task(answer)), env);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.accepted, false);
    assert.equal(body.severity, 'minor');
    assert.equal(body.issues.length, 1);
    assert.ok(body.explanationVi.length <= 1000);
  });
});

test('evaluation sends the conversation around the answer', async () => {
  const answer = "I'm from Da Nang.";
  const payload = { ...task(answer), partner: 'Mia · Classmate', nextPrompt: 'What do you study?',
    scriptedReaction: 'I grew up near there.', history: [{ role: 'assistant', text: 'Hi, I am Mia.' }] };
  await withFakeGemini(tutorJson(grade(true, 'none', [], answer, answer)), async requests => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', payload), env);
    assert.equal(response.status, 200);
    const input = JSON.parse(JSON.parse(requests[0].options.body).contents[0].parts[0].text);
    for (const key of ['partner', 'nextPrompt', 'scriptedReaction', 'history']) assert.deepEqual(input[key], payload[key]);
  });
});

test('writing review keeps only corrections that quote the draft', async () => {
  const review = { scores: { task: 20, organization: 18, language: 17, accuracy: 30 }, summaryVi: 'Bài rõ ý.',
    strengths: ['“Hi Rob” hợp giọng.'], improved: 'Hi Rob! I will come at five.', nextStepVi: 'Thêm lời cảm ơn.',
    fixes: [{ wrong: 'I will came', right: 'I will come', whyVi: 'Sau will dùng nguyên mẫu.' },
      { wrong: 'not in the draft', right: 'x', whyVi: 'Bịa.' }] };
  const send = payload => handleGeminiLearning(makeRequest('/api/speakroom-ai/writing', 'POST', payload), env);
  await withFakeGemini(tutorJson(review), async requests => {
    const response = await send({ level: 'A1', task: 'Reply to Rob.', draft: 'Hi Rob! I will came at five.' });
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.fixes.length, 1);
    assert.equal(body.scores.accuracy, 25);
    assert.equal(body.total, 80);
    assert.equal((await send({ level: 'A1', task: 'Reply', draft: 'a'.repeat(4001) })).status, 400);
    assert.equal(requests.length, 1);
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
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return Response.json({ error: { message: 'Quota exceeded' } }, { status: 429 });
  };
  try {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task('I from Hanoi')), env);
    assert.equal(response.status, 429);
    // Primary, then the fallback model with its own quota.
    assert.equal(calls, 2);
  } finally { globalThis.fetch = original; }
});

test('text generation uses the compatible fallback model once on a transient server failure', async () => {
  const original = globalThis.fetch;
  const answer = 'I from Hanoi';
  const retry = { candidates: [{ finishReason: 'STOP', content: { parts: [{
    text: JSON.stringify(grade(false, 'minor', [{ category: 'grammar', explanationVi: 'Thiếu am.' }], 'I am from Hanoi.', answer)),
  }] } }] };
  const calls = [];
  globalThis.fetch = async url => {
    calls.push(String(url));
    return calls.length === 1
      ? Response.json({ error: { message: 'Temporarily unavailable' } }, { status: 503 })
      : Response.json(retry);
  };
  try {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/evaluate', 'POST', task(answer)), env);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).accepted, false);
    assert.equal(calls.length, 2);
    assert.match(calls[0], /gemini-3\.8-flash:generateContent$/);
    assert.match(calls[1], /gemini-3\.5-flash-lite:generateContent$/);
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
  await withFakeGemini(tutorTurn('Hello! What do you like learning?'), async (requests) => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/chat', 'POST',
      { level: 'beginner', text: 'Hello', history: [] }), env);
    assert.equal(response.status, 200);
    assert.match((await response.json()).reply, /Hello/);
    assert.match(requests[0].url, /generateContent/);
  });
});

test('full-length Vietnamese text history fits the request limit', async () => {
  const text = 'ễ'.repeat(500);
  const history = Array.from({ length: 12 }, (_, index) => ({
    role: index % 2 ? 'model' : 'user',
    text,
  }));
  await withFakeGemini(tutorTurn('What would you like to practise?'), async (requests) => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/chat', 'POST',
      { level: 'beginner', text, history }), env);
    assert.equal(response.status, 200);
    assert.equal(JSON.parse(requests[0].options.body).contents.length, 13);
  });
});

test('malformed and truncated Gemini text replies return a controlled error', async () => {
  for (const candidate of [
    { finishReason: 'STOP', content: { parts: {} } },
    { finishReason: 'MAX_TOKENS', content: { parts: [{ text: 'A partial reply' }] } },
  ]) {
    await withFakeGemini({ candidates: [candidate] }, async () => {
      const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/chat', 'POST',
        { level: 'beginner', text: 'Hello', history: [] }), env);
      assert.equal(response.status, 502);
      assert.equal((await response.json()).error.code, 'invalid_provider_response');
    });
  }
});

test('authenticated sign-in returns to the tutor without calling Gemini', async () => {
  await withFakeGemini({}, async (requests) => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/sign-in', 'GET'), env);
    assert.equal(response.status, 303);
    assert.equal(response.headers.get('Location'), '/#tutor');
    assert.equal(requests.length, 0);
  });
});

test('Cloudflare Access verifies a signed session and rejects the wrong audience', async () => {
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const issuer = 'https://speakroom-fixture.cloudflareaccess.com';
  const accessEnv = {
    ...env, SPEAKROOM_AUTH_MODE: 'access', SPEAKROOM_ACCESS_TEAM_DOMAIN: issuer, SPEAKROOM_ACCESS_AUD: 'tutor-fixture',
  };
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const header = encode({ alg: 'RS256', kid: 'fixture' });
  const request = (aud, source = 'assertion') => {
    const claims = encode({ iss: issuer, aud: [aud], exp: Math.floor(Date.now() / 1000) + 60 });
    const message = header + '.' + claims;
    const signature = sign('sha256', Buffer.from(message), privateKey).toString('base64url');
    const token = message + '.' + signature;
    const headers = {
      assertion: { 'Cf-Access-Jwt-Assertion': token },
      cli: { 'Cf-Access-Token': token },
      browser: { Cookie: 'example=1; CF_Authorization=' + token },
    };
    return new Request(origin + '/api/speakroom-ai/status', { headers: headers[source] });
  };
  const jwk = { ...publicKey.export({ format: 'jwk' }), alg: 'RS256', kid: 'fixture' };
  await withFakeGemini({ keys: [jwk] }, async (requests) => {
    for (const source of ['assertion', 'cli', 'browser']) {
      const accepted = await handleGeminiLearning(request('tutor-fixture', source), accessEnv);
      assert.equal(accepted.status, 200);
      assert.equal((await accepted.json()).chat, true);
    }
    const denied = await handleGeminiLearning(request('other-application', 'browser'), accessEnv);
    assert.equal(denied.status, 401);
    assert.equal((await denied.json()).error.code, 'access_sign_in_required');
    assert.deepEqual(requests.map(call => call.url), Array(3).fill(issuer + '/cdn-cgi/access/certs'));
    assert.ok(requests.every(call => call.options.redirect === 'manual'));
  });
  await withFakeGemini({}, async () => {
    const unavailable = await handleGeminiLearning(request('tutor-fixture'), accessEnv);
    assert.equal(unavailable.status, 503);
    assert.equal((await unavailable.json()).error.code, 'access_unavailable');
  });
});

test('client never uses local regex match to bypass strict AI grading', () => {
  const source = readFileSync(new URL('../dist/practice.js', import.meta.url), 'utf8');
  assert.match(source, /if \(!aside\) \{/);
  assert.match(source, /gradingMode: 'guided_speaking'/);
  assert.match(source, /if \(!feedback\.matched\) \{/);
  assert.doesNotMatch(source, /turn\.matches/);
});

test('tutor text input is available independently of the voice session', () => {
  const source = readFileSync(new URL('../dist/live-tutor.js', import.meta.url), 'utf8');
  assert.match(source, /<form data-live-form class="live-text">/);
  assert.match(source, /if \(!current\) \{[\s\S]+?await ai\.chatWithTutor\(/);
});

test('tutor leads in English and speaks only English and Vietnamese', async () => {
  const text = 'Bonjour ! Réponds-moi en français.';
  const reply = 'Hi! We can practice English together. How are you today?';
  await withFakeGemini(tutorTurn(reply), async requests => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/chat', 'POST',
      { level: 'beginner', text, history: [] }), env);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.reply, reply);
    assert.equal(body.kind, 'reply');
    const { systemInstruction, contents } = JSON.parse(requests[0].options.body);
    assert.match(systemInstruction.parts[0].text, /speak only American English and Vietnamese/);
    assert.match(systemInstruction.parts[0].text, /When the learner answers in Vietnamese, treat it as a real answer/);
    assert.match(systemInstruction.parts[0].text, /clearly asks how to say something in English/);
    assert.equal(contents[0].parts[0].text, text);
  });
});

test('text tutor shows only one correction and retry cue before continuing', async () => {
  const model = tutorTurn('Nice to meet you! Where are you from?', 'Try saying: My name is Lan. Please try again.');
  await withFakeGemini(model, async requests => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/chat', 'POST',
      { level: 'beginner', text: 'My name Lan.', history: [] }), env);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { kind: 'correction', reply: 'Try saying: My name is Lan.\n\nPlease try again.',
      corrected: 'My name is Lan.', noteVi: '' });
    const { generationConfig } = JSON.parse(requests[0].options.body);
    assert.equal(generationConfig.responseMimeType, 'application/json');
  });
});

test('worker deployment routes the API and preserves Cloudflare runtime settings', () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  assert.equal(config.keep_vars, true);
  assert.equal(config.assets.binding, 'ASSETS');
  assert.ok(config.assets.run_worker_first.includes('/api/speakroom-ai/*'));
  assert.ok(config.assets.run_worker_first.includes('/transcription-model/*'));
});

test('transcription assets stream public, pinned files from the app origin', async () => {
  const restore = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return new Response('model data');
  };
  try {
    const revision = '794207fec2761281fe63a23a94b7e9f53a4efbc1';
    const model = origin + '/transcription-model/' + revision + '/';
    const file = 'onnx/encoder_model_quantized.onnx';
    const response = await worker.fetch(new Request(model + file + '?unused=true',
      { headers: { Cookie: 'test-only' } }), {});
    assert.equal(response.status, 200);
    assert.equal(await response.text(), 'model data');
    assert.match(response.headers.get('Cache-Control'), /immutable/);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://huggingface.co/onnx-community/whisper-tiny.en/resolve/' + revision + '/' + file);
    assert.equal(calls[0].options.headers, undefined);
    assert.equal((await worker.fetch(new Request(model + 'unknown'), {})).status, 404);
    assert.equal((await worker.fetch(new Request(model + file, { method: 'POST' }), {})).status, 405);
    assert.equal(calls.length, 1);
  } finally { globalThis.fetch = restore; }
});

test('Live ephemeral token uses the v1beta REST setup schema', async () => {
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
    const { bidiGenerateContentSetup } = call.body;
    assert.equal(bidiGenerateContentSetup.model, 'models/gemini-3.8-live');
    assert.deepEqual(bidiGenerateContentSetup.generationConfig.responseModalities, ['AUDIO']);
    assert.equal(bidiGenerateContentSetup.generationConfig.speechConfig.languageCode, 'en-US');
    assert.equal(bidiGenerateContentSetup.generationConfig.speechConfig.voiceConfig.prebuiltVoiceConfig.voiceName, 'Aoede');
    assert.deepEqual(bidiGenerateContentSetup.inputAudioTranscription, { languageCodes: ['en-US', 'vi-VN'] });
    assert.deepEqual(bidiGenerateContentSetup.outputAudioTranscription, {});
    assert.match(bidiGenerateContentSetup.systemInstruction.parts[0].text, /speak only American English and Vietnamese/);
    assert.match(bidiGenerateContentSetup.systemInstruction.parts[0].text, /When the learner answers in Vietnamese, treat it as a real answer/);
    assert.match(bidiGenerateContentSetup.systemInstruction.parts[0].text, /Wait for a correct attempt before greeting/);
    assert.equal(call.body.liveConnectConstraints, undefined);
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

test('voice captions can be translated on demand with the light model first', async () => {
  const send = payload => handleGeminiLearning(makeRequest('/api/speakroom-ai/translate', 'POST', payload), env);
  await withFakeGemini(tutorJson({ translation: 'Bạn xem phim đó chưa?' }), async requests => {
    const response = await send({ text: 'Have you seen that movie?' });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { translation: 'Bạn xem phim đó chưa?' });
    assert.match(requests[0].url, /gemini-3\.5-flash-lite:generateContent$/);
    assert.equal((await send({ text: ' ' })).status, 400);
    assert.equal(requests.length, 1);
  });
  await withFakeGemini(tutorJson({}), async () => assert.equal((await send({ text: 'Hi' })).status, 502));
});

test('tutor translates on request in text and voice', async () => {
  await withFakeGemini(tutorTurn('Bạn khỏe không?'), async requests => {
    const response = await handleGeminiLearning(makeRequest('/api/speakroom-ai/chat', 'POST',
      { level: 'A1', text: 'dịch câu đó', history: [{ role: 'model', text: 'How are you?' }] }), env);
    assert.equal((await response.json()).reply, 'Bạn khỏe không?');
    assert.match(requests[0].options.body, /translate exactly that sentence, or your own previous message/);
  });
  await withFakeGemini({ name: 'auth_tokens/test' }, async requests => {
    await handleGeminiLearning(makeRequest('/api/speakroom-ai/live-token', 'POST', { level: 'A1' }), env);
    assert.match(requests[0].options.body, /translate exactly that sentence, or your own previous message/);
  });
});
