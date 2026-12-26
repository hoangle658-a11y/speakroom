const base = new URL('./api/speakroom-ai/', import.meta.url);
export const learningAISignInUrl = new URL('sign-in', base).href;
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
  ['network_unavailable', 'Trình duyệt chưa kết nối được với API của Speakroom.'],
  ['provider_error', 'Gemini chưa xử lý được lượt này.'],
  ['invalid_provider_response', 'Gemini chưa trả kết quả hợp lệ.'],
  ['invalid_evaluation', 'Gemini chưa trả kết quả hợp lệ.'],
  ['invalid_expression', 'Gemini chưa trả được gợi ý hoàn chỉnh.'],
  ['invalid_expression_request', 'Yêu cầu diễn đạt chưa đúng định dạng.'],
  ['sign_in_required', 'Hãy đăng nhập để dùng AI.'],
  ['access_sign_in_required', 'Hãy đăng nhập bằng Cloudflare Access để dùng AI.'],
  ['access_unavailable', 'Speakroom chưa kết nối được với Cloudflare Access. Bạn có thể thử lại sau.'],
  ['ai_route_missing', 'API AI chưa được triển khai trên địa chỉ Speakroom này.'],
  ['auth_not_configured', 'Speakroom chưa thiết lập lớp xác thực AI an toàn trên Cloudflare.'],
  ['invalid_chat_request', 'Tin nhắn gửi cho gia sư chưa hợp lệ.'],
  ['invalid_live_token', 'Gemini chưa cấp mã phiên thoại hợp lệ.'],
  ['invalid_writing', 'Bài viết đang trống hoặc dài quá 4.000 ký tự.'],
  ['invalid_request', 'Yêu cầu chưa đúng định dạng hoặc quá dài.'],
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
    const response = await fetch(url, { ...options, redirect: 'manual', signal: controller.signal }).catch(error => {
      if (controller.signal.aborted) throw error;
      throw Object.assign(new Error('Could not reach Speakroom AI', { cause: error }), { code: 'network_unavailable' });
    });
    if (response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400)) {
      throw Object.assign(new Error('Sign-in required'), { code: 'access_sign_in_required' });
    }
    if (response.status === 404) {
      throw Object.assign(new Error('AI route unavailable'), { code: 'ai_route_missing' });
    }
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
    const status = await requestTutorStatus();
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

export function requestTutorStatus(signal) {
  return requestJson(new URL('status', base), { credentials: 'same-origin', cache: 'no-store' }, 8000, signal);
}

function postJson(endpoint, request, signal) {
  return requestJson(new URL(endpoint, base), {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  }, 28_000, signal);
}

export function requestTutorToken(context, signal) {
  return postJson('live-token', context, signal);
}

export async function chatWithTutor(request, signal) {
  const result = await postJson('chat', request, signal);
  const text = value => typeof value === 'string' ? value : '';
  if (text(result?.reply).trim() && result.reply.length <= 1500) return {
    kind: result.kind === 'correction' ? 'correction' : 'reply', reply: result.reply,
    replyVi: text(result.replyVi), corrected: text(result.corrected), better: text(result.better), noteVi: text(result.noteVi),
    ideas: Array.isArray(result.ideas) ? result.ideas.filter(idea => text(idea).trim()).slice(0, 2) : [],
  };
  throw Object.assign(new Error('Tutor response format'), { code: 'invalid_provider_response' });
}

export async function translateToVietnamese(text, signal) {
  const result = await postJson('translate', { text }, signal);
  if (typeof result?.translation === 'string' && result.translation.trim()) return result.translation;
  throw Object.assign(new Error('Translation response format'), { code: 'invalid_provider_response' });
}

export async function reviewWriting(request, signal) {
  const result = await postJson('writing', request, signal);
  const scored = ['task', 'organization', 'language', 'accuracy'].every(key => Number.isInteger(result?.scores?.[key]));
  if (scored && Number.isInteger(result.total) && typeof result.summaryVi === 'string' && typeof result.improved === 'string'
    && Array.isArray(result.strengths) && Array.isArray(result.fixes)) return result;
  throw Object.assign(new Error('Writing review format'), { code: 'invalid_evaluation' });
}

const expressionRegisters = new Set(['casual', 'polite', 'formal', 'neutral']);

export async function suggestExpression(request, signal) {
  const result = await postJson('express', request, signal);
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
  const item = await postJson('evaluate', answer, signal);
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
