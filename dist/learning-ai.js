const base = new URL('./api/speakroom-ai/', import.meta.url);
const unavailable = { configured: false, evaluation: false, live: false };
let pendingStatus;

async function readStatus() {
  try {
    const response = await fetch(new URL('status', base), {
      credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(4500),
    });
    if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
      const status = await response.json();
      if (status.configured === true) {
        return { configured: true, evaluation: status.evaluation === true, live: status.live === true };
      }
    }
  } catch {
    return unavailable;
  }
  return unavailable;
}

export function learningAIStatus() {
  if (!pendingStatus) pendingStatus = readStatus();
  return pendingStatus;
}

const limits = { context: 40, grammar: 25, vocabulary: 20, natural: 15 };

export async function gradeOpenAnswer({ signal, ...answer }) {
  const timeout = AbortSignal.timeout(18_000);
  const response = await fetch(new URL('evaluate', base), {
    method: 'POST', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answer),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });
  if (!response.ok) throw new Error('Evaluation unavailable');
  const item = await response.json();
  if (typeof item?.accepted !== 'boolean'
    || !['none', 'minor', 'major'].includes(item.severity)
    || !['original', 'corrected', 'natural', 'explanationVi', 'reaction'].every(key =>
      typeof item[key] === 'string' && item[key].length <= 2500)
    || !Object.entries(limits).every(([key, max]) => Number.isInteger(item.scores?.[key])
      && item.scores[key] >= 0 && item.scores[key] <= max)) {
    throw new Error('Evaluation response format');
  }
  return { ...item, total: Object.keys(limits).reduce((sum, key) => sum + item.scores[key], 0) };
}
