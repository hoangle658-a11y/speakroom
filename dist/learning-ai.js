const base = new URL('./api/speakroom-ai/', import.meta.url);
const unavailable = { configured: false, evaluation: false, live: false };
let pendingStatus;

const errorHints = new Map([
  ['quota_exceeded', 'Gemini đang giới hạn lượt sử dụng. Bạn có thể thử lại sau.'],
  ['provider_access', 'Dự án Gemini chưa được cấp quyền cho tính năng này.'],
  ['gemini_not_configured', 'Speakroom chưa kết nối với dự án Gemini.'],
  ['provider_invalid_key', 'Gemini không chấp nhận khóa API của Speakroom.'],
  ['provider_key_restricted', 'Khóa Gemini bị giới hạn quyền truy cập từ Speakroom.'],
  ['provider_region', 'Gemini từ chối yêu cầu do giới hạn khu vực.'],
  ['provider_model_unavailable', 'Mô hình Gemini đang dùng chưa khả dụng.'],
  ['provider_request_rejected', 'Gemini không chấp nhận yêu cầu của Speakroom.'],
  ['provider_timeout', 'Gemini phản hồi quá chậm. Bạn có thể thử lại sau.'],
  ['provider_unreachable', 'Speakroom chưa kết nối được với Gemini.'],
  ['provider_error', 'Gemini chưa xử lý được lượt này.'],
  ['invalid_provider_response', 'Gemini chưa trả kết quả hợp lệ.'],
  ['invalid_evaluation', 'Gemini chưa trả kết quả hợp lệ.'],
  ['invalid_expression', 'Gemini chưa trả được gợi ý hoàn chỉnh.'],
  ['invalid_expression_request', 'Yêu cầu diễn đạt chưa đúng định dạng.'],
  ['sign_in_required', 'Đăng nhập qua Cloudflare Access để dùng AI.'],
  ['auth_not_configured', 'Speakroom chưa thiết lập lớp xác thực AI an toàn trên Cloudflare.'],
  ['invalid_chat_request', 'Tin nhắn gửi cho gia sư chưa hợp lệ.'],
  ['origin_denied', 'Mở bài luyện trực tiếp trên Speakroom để dùng Gemini.'],
]);

export function learningAIErrorHint(error) {
  return errorHints.get(error?.code) ?? 'AI tạm thời gián đoạn.';
}

async function requestJson(url, options, maxWait, signal) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  else signal?.addEventListener('abort', abort, { once: true });
  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    abort();
  }, maxWait);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.headers.get('content-type')?.includes('application/json')) {
      throw new Error('Response unavailable');
    }
    const body = await response.json();
    if (!response.ok) {
      const code = body?.error?.code;
      const error = new Error('Response unavailable');
      if (errorHints.has(code)) error.code = code;
      throw error;
    }
    return body;
  } catch (error) {
    if (timedOut) throw Object.assign(new Error('Response timed out'), { code: 'provider_timeout' });
    throw error;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener('abort', abort);
  }
}

async function readStatus() {
  try {
    const status = await requestJson(new URL('status', base), {
      credentials: 'same-origin', cache: 'no-store',
    }, 4500);
    if (status?.configured === true) {
      return { configured: true, evaluation: status.evaluation === true, live: status.live === true };
    }
  } catch {
    return unavailable;
  }
  return unavailable;
}

export function learningAIStatus() {
  if (!pendingStatus) {
    pendingStatus = readStatus().then(status => {
      if (!status.configured) pendingStatus = undefined;
      return status;
    });
  }
  return pendingStatus;
}

const expressionRegisters = new Set(['casual', 'polite', 'formal', 'neutral']);

export async function suggestExpression(request, signal) {
  const result = await requestJson(new URL('express', base), {
    method: 'POST', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  }, 20_000, signal);
  if (validExpression(result, request.mode)) return result;
  throw Object.assign(new Error('Expression response format'), { code: 'invalid_expression' });
}

function validExpression(result, mode) {
  if (typeof result?.messageVi !== 'string' || result.messageVi.length > 400 || !Array.isArray(result.suggestions)) return false;
  if (result.kind === 'answer') return mode === 'auto' && result.messageVi === '' && result.suggestions.length === 0;
  if (result.kind === 'clarify') return Boolean(result.messageVi.trim()) && result.suggestions.length === 0;
  return result.kind === 'suggestions' && Boolean(result.messageVi.trim()) && result.suggestions.length >= 2 && result.suggestions.length <= 3
    && result.suggestions.every(item => expressionRegisters.has(item?.register)
      && Object.entries({ english: 300, vietnamese: 350, usageVi: 300 }).every(([key, max]) =>
        typeof item[key] === 'string' && item[key].trim() && item[key].length <= max));
}

const limits = { context: 40, grammar: 25, vocabulary: 20, natural: 15 };
const speakingIssueCategories = new Set(['grammar', 'vocabulary', 'structure', 'context']);

export async function gradeOpenAnswer({ signal, ...answer }) {
  const item = await requestJson(new URL('evaluate', base), {
    method: 'POST', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answer),
  }, 20_000, signal);
  if (typeof item?.accepted !== 'boolean'
    || !['none', 'minor', 'major'].includes(item.severity)
    || !['original', 'corrected', 'natural', 'explanationVi', 'reaction'].every(key =>
      typeof item[key] === 'string' && item[key].length <= 2500)
    || !Object.entries(limits).every(([key, max]) => Number.isInteger(item.scores?.[key])
      && item.scores[key] >= 0 && item.scores[key] <= max)
    || (answer.gradingMode === 'guided_speaking' && !validSpeakingGrade(item, answer.answer))) {
    throw Object.assign(new Error('Evaluation response format'), { code: 'invalid_evaluation' });
  }
  return { ...item, total: Object.keys(limits).reduce((sum, key) => sum + item.scores[key], 0) };
}

function validSpeakingGrade({ accepted, severity, issues, original, corrected, reaction }, answer) {
  return typeof answer === 'string' && original === answer.trim() && corrected.trim() !== '' && reaction.trim() !== ''
    && accepted === (severity === 'none')
    && Array.isArray(issues) && issues.length <= 6 && (issues.length === 0) === accepted
    && issues.every(issue => speakingIssueCategories.has(issue?.category)
      && typeof issue.explanationVi === 'string' && issue.explanationVi.trim().length > 0
      && issue.explanationVi.length <= 320);
}
