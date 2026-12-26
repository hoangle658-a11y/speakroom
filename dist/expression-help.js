import { learningAIErrorHint, suggestExpression } from './learning-ai.js';

const registerLabels = { casual: 'Thân mật', polite: 'Lịch sự', formal: 'Trang trọng', neutral: 'Thông dụng' };
const commonReplies = /^(?:yes|no|yeah|yep|nope|sure|okay|ok|(?:no,? )?thanks|(?:no,? )?thank you|of course|not really|absolutely)[.!?]*$/i;
const explicitHelp = /^(?:please\s+)?(?:how (?:do|can|should) i (?:say|express|word)(?:\s|[?!.]|$)|help me (?:say|express|word|phrase)(?:\s|[?!.]|$)|i (?:do not|don't) know how to (?:say|express)(?:\s|[?!.]|$))/i;
const vietnameseWords = /^(?:tôi|mình|bạn|muốn|không|được|việt|tiếng|thường|đang|cũng|chưa|cần|nói|người|hôm|để|phải|vâng|có|rồi|đây|nhé|vậy|này|điều|khó|nghĩ|hiểu|hỏi|quên|cho|cảm|ơn|chào|tối|và|một|gọi|thích|mấy|nên|chơi|xong|đến|về|sau|trước|sáng|chiều|tuần|tháng|đi|làm|mua|gặp)$/i;
const vietnameseAscii = /^(?:toi|minh|muon|khong|thuong|duoc|tieng|nguoi|biet|dien|phai|chua|thich|nha|xem|phim|mot)$/i;
let panelSequence = 0;

// High-confidence local routing only. Ambiguous English is interpreted against the exercise by the API.
export function isExpressionHelpRequest(value) {
  const text = value.trim().normalize('NFC');
  if (explicitHelp.test(text)) return true;
  const words = text.match(/[\p{L}\p{M}]+/gu) ?? [];
  const accented = words.filter(word => /[^\x00-\x7f]/.test(word) && vietnameseWords.test(word)).length;
  const ascii = words.filter(word => vietnameseAscii.test(word)).length;
  return (accented >= 1 && (words.length === 1 || accented >= 2 || accented + ascii >= 2
    || /^(?:tôi|mình|muốn|không|đang|chưa)$/i.test(words[0])))
    || (ascii >= 2 && ascii / words.length >= 0.4)
    || /^(?:cà phê|hôm nay|xin chào|cảm ơn|tạm biệt|dạ|ừ|khách sạn)[\s.!?]*$/i.test(text);
}

const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'")
  .match(/[\p{L}\p{M}\p{N}']+/gu)?.join(' ') ?? '';

function nameCue(text, prompt, graded) {
  return !graded && /^name[?.!]*$/i.test(text)
    && /\b(?:what(?:'s| is) your (?:full )?name|what (?:can|should) i call you)\b/i.test(prompt);
}

const nameExamples = [
  { english: 'My name is [your name].', vietnamese: 'Tên tôi là [tên bạn].', register: 'neutral', usageVi: 'Cách giới thiệu rõ ràng trong hầu hết tình huống.' },
  { english: "I'm [your name].", vietnamese: 'Mình là [tên bạn].', register: 'casual', usageVi: 'Gọn và tự nhiên khi mới gặp bạn bè.' },
  { english: 'You can call me [your name].', vietnamese: 'Bạn có thể gọi mình là [tên bạn].', register: 'neutral', usageVi: 'Dùng tên bạn muốn người kia gọi.' },
];

function checkWithAI(value, context) {
  if (isExpressionHelpRequest(value) || nameCue(value, context.prompt ?? '', context.graded)) return true;
  if (commonReplies.test(value)) return false;
  if (/(?:\.\.\.|…|_{2,})/.test(value)) return true;
  const normalized = normalize(value);
  if (!context.graded && context.examples?.some(item => normalize(item.english) === normalized)) return false;
  if (!normalized) return false;
  return !context.graded && normalized.split(' ').length <= 2;
}

function describeRequest(value, context, mode) {
  const history = (context.history ?? []).filter(item => item.text?.trim()).slice(-6)
    .map(item => ({ role: item.role, text: item.text.trim().slice(0, 320) }));
  const request = {
    input: value.slice(0, 800),
    prompt: (context.prompt?.trim() || 'Bạn đang luyện diễn đạt bằng tiếng Anh.').slice(0, 1000),
    scenario: (context.scenario ?? '').trim().slice(0, 400),
    level: context.level ?? 'beginner',
    mode,
    graded: context.graded === true,
    history,
  };
  const encoder = new TextEncoder();
  while (history.length && encoder.encode(JSON.stringify(request)).length > 7900) history.shift();
  return request;
}

function offlineResult(value, context, mode, error) {
  const reason = learningAIErrorHint(error);
  if (nameCue(value, context.prompt ?? '', context.graded)) {
    return { kind: 'suggestions', source: 'lesson', messageVi: reason + ' Thay phần trong ngoặc bằng tên của bạn.', suggestions: nameExamples };
  }
  if (mode === 'auto' && !isExpressionHelpRequest(value)) return { kind: 'answer', retry: true };
  const samples = !context.graded && mode === 'help' && !isExpressionHelpRequest(value) && context.examples;
  if (samples?.length >= 2) {
    return {
      kind: 'suggestions', source: 'lesson', messageVi: reason + ' Đây là mẫu có sẵn trong bài. Bạn có thể thay thông tin để diễn đạt ý của mình.',
      suggestions: samples.slice(0, 3).map(item => ({ ...item, register: item.register ?? 'neutral',
        usageVi: item.usageVi ?? 'Thay chi tiết trong câu cho đúng với ý bạn.' })),
    };
  }
  return {
    kind: 'clarify', source: 'offline',
    messageVi: reason + ' Cần kết nối Gemini để gợi ý theo ý bạn. Nội dung vẫn ở trong ô trả lời.',
    suggestions: [],
  };
}

function createElement(document, tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(document, className, label) {
  const node = createElement(document, 'button', className, label);
  node.type = 'button';
  return node;
}

function speakWithBrowser(text, view) {
  if (!view.speechSynthesis || !view.SpeechSynthesisUtterance) return false;
  const utterance = new view.SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  const voices = view.speechSynthesis.getVoices();
  utterance.voice = voices.find(voice => voice.localService && voice.lang === 'en-US')
    ?? voices.find(voice => voice.lang === 'en-US') ?? null;
  view.speechSynthesis.cancel();
  view.speechSynthesis.speak(utterance);
  return true;
}

// With auto off, drafts go straight through and help opens only from its button.
export function mountExpressionHelp({ auto = true, input, context, signal, canUse = () => true, speak }) {
  const document = input.ownerDocument;
  const view = document.defaultView;
  const root = createElement(document, 'div', 'exp-help');
  const trigger = button(document, 'exp-trigger', 'Giúp tôi diễn đạt');
  const panel = createElement(document, 'section', 'exp-panel');
  const source = createElement(document, 'span', 'exp-source');
  const status = createElement(document, 'p', 'exp-status');
  const cards = createElement(document, 'ol', 'exp-cards');
  panel.id = 'expression-help-' + ++panelSequence;
  panel.hidden = true;
  source.hidden = true;
  cards.hidden = true;
  status.setAttribute('role', 'status');
  trigger.setAttribute('aria-controls', panel.id);
  trigger.setAttribute('aria-expanded', 'false');
  panel.append(source, status, cards);
  root.append(trigger, panel);
  const row = input.closest('.spr-composer-input');
  const liveForm = input.closest('.live-text');
  if (liveForm) liveForm.append(root);
  else (row ?? input).after(root);

  const lifetime = new view.AbortController();
  let pending;
  let last;
  let timer;
  let templateParts = [];
  const current = () => !lifetime.signal.aborted && !signal?.aborted && input.isConnected && canUse();
  const draft = () => input.value.trim();
  const editContext = () => context() ?? {};
  const snapshot = (value, details) => JSON.stringify([value, details.prompt, details.scenario,
    details.level, details.graded, details.history?.slice(-6)]);
  const unresolvedTemplate = () => templateParts.some(part => input.value.includes(part));

  function expand(open) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  function reset() {
    clearTimeout(timer);
    pending?.controller.abort();
    pending = undefined;
    last = undefined;
    templateParts = [];
    root.removeAttribute('aria-busy');
    cards.replaceChildren();
    cards.hidden = true;
    source.hidden = true;
    status.textContent = '';
    expand(false);
  }

  function dispose() {
    reset();
    lifetime.abort();
    signal?.removeEventListener('abort', dispose);
    root.remove();
  }

  function render(result, key) {
    if (result.kind === 'answer') {
      expand(false);
      return;
    }
    expand(true);
    source.textContent = ({ ai: 'Gợi ý từ Gemini', lesson: 'Mẫu có sẵn của bài' })[result.source] ?? '';
    source.hidden = !source.textContent;
    status.textContent = result.messageVi;
    cards.replaceChildren(...result.suggestions.map(item => {
      const card = createElement(document, 'li', 'exp-card');
      const english = createElement(document, 'p', 'exp-english', item.english);
      const vietnamese = createElement(document, 'p', 'exp-vietnamese', item.vietnamese);
      const note = createElement(document, 'p', 'exp-usage', item.usageVi);
      const tone = createElement(document, 'span', 'exp-register', registerLabels[item.register]);
      const actions = createElement(document, 'div', 'exp-actions');
      const hear = button(document, 'exp-listen', 'Nghe');
      const choose = button(document, 'exp-choose', 'Dùng mẫu');
      english.lang = 'en-US';
      hear.addEventListener('click', () => {
        if (!current()) return;
        if (speak) speak(item.english, hear);
        else if (!speakWithBrowser(item.english, view)) status.textContent = 'Trình duyệt hiện chưa phát được giọng đọc.';
      });
      choose.addEventListener('click', () => {
        if (!current() || snapshot(draft(), editContext()) !== key) return;
        if (input.maxLength >= 0 && item.english.length > input.maxLength) {
          status.textContent = 'Mẫu dài hơn ô trả lời. Bạn có thể dùng một phần rồi viết lại.';
          return;
        }
        input.value = item.english;
        templateParts = item.english.match(/\[[^\]\r\n]{1,70}\]/g) ?? [];
        input.dispatchEvent(new view.Event('input', { bubbles: true }));
        input.focus({ preventScroll: true });
        const first = templateParts[0];
        if (first) {
          const start = input.value.indexOf(first);
          input.setSelectionRange?.(start, start + first.length);
        }
      });
      actions.append(hear, choose);
      card.append(tone, english, vietnamese, note, actions);
      return card;
    }));
    cards.hidden = !result.suggestions.length;
  }

  function request(mode, value, details, key) {
    if (pending?.key === key && (pending.mode === mode || pending.mode === 'help')) return pending.promise;
    pending?.controller.abort();
    const task = { key, mode, controller: new view.AbortController() };
    pending = task;
    if (mode === 'help' || isExpressionHelpRequest(value)) {
      expand(true);
      source.hidden = true;
      cards.hidden = true;
      status.textContent = 'Đang tìm cách diễn đạt phù hợp…';
    }
    root.setAttribute('aria-busy', 'true');
    task.promise = (async () => {
      let result;
      try {
        const response = await suggestExpression(describeRequest(value, details, mode), task.controller.signal);
        result = response.kind === 'answer' && isExpressionHelpRequest(value)
          ? { kind: 'clarify', messageVi: 'Bạn muốn nói ý gì bằng tiếng Anh? Có thể thêm vài từ để mình hiểu rõ hơn.', suggestions: [] }
          : { ...response, source: 'ai' };
      } catch (error) {
        result = offlineResult(value, details, mode, error);
      } finally {
        if (pending === task) {
          pending = undefined;
          root.removeAttribute('aria-busy');
        }
      }
      if (!current() || task.controller.signal.aborted || snapshot(draft(), editContext()) !== key) return null;
      if (!result.retry && result.source !== 'offline' && result.source !== 'lesson') last = { key, mode, result };
      render(result, key);
      return result;
    })();
    return task.promise;
  }

  function needsHelp() {
    const value = draft();
    return unresolvedTemplate() || (auto && isExpressionHelpRequest(value))
      || (last?.mode === 'auto' && last.key === snapshot(value, editContext()) && last.result.kind !== 'answer');
  }

  function shouldReview() {
    const value = draft();
    return needsHelp() || Boolean(value && checkWithAI(value, editContext()));
  }

  async function intercept() {
    clearTimeout(timer);
    if (!current()) return true;
    if (unresolvedTemplate()) {
      expand(true);
      status.textContent = 'Điền thông tin của bạn vào chỗ trong ngoặc rồi gửi.';
      return true;
    }
    const value = draft();
    if (!auto || !value) return false;
    const details = editContext();
    const key = snapshot(value, details);
    if (last?.key === key && (last.mode === 'auto' || isExpressionHelpRequest(value))) {
      render(last.result, key);
      return last.result.kind !== 'answer';
    }
    if (!checkWithAI(value, details)) return false;
    if (value.length > 800) {
      if (!isExpressionHelpRequest(value)) return false;
      render({ kind: 'clarify', messageVi: 'Bạn hãy tóm tắt phần cần trợ giúp trong 800 ký tự.', suggestions: [] }, key);
      return true;
    }
    const result = await request('auto', value, details, key);
    return !result || result.kind !== 'answer';
  }

  function onInput(event) {
    clearTimeout(timer);
    pending?.controller.abort();
    pending = undefined;
    last = undefined;
    root.removeAttribute('aria-busy');
    expand(false);
    if (!auto || event.isComposing || !isExpressionHelpRequest(draft())) return;
    timer = setTimeout(() => { if (current()) void intercept(); }, 850);
  }

  trigger.addEventListener('click', () => {
    if (!current()) return;
    clearTimeout(timer);
    const value = draft();
    const details = editContext();
    const key = snapshot(value, details);
    if (!panel.hidden && last?.key === key && last.result.kind === 'suggestions') {
      expand(false);
      return;
    }
    if (last?.key === key && last.result.kind === 'suggestions') {
      render(last.result, key);
      return;
    }
    if (!value || value.length > 800) {
      const messageVi = value ? 'Bạn hãy tóm tắt phần cần trợ giúp trong 800 ký tự.'
        : 'Bạn muốn nói ý gì? Viết ý của bạn bằng tiếng Việt hoặc nhập một vài từ khóa.';
      render({ kind: 'clarify', messageVi, suggestions: [] }, key);
      return;
    }
    void request('help', value, details, key);
  }, { signal: lifetime.signal });
  input.addEventListener('input', onInput, { signal: lifetime.signal });
  input.addEventListener('compositionend', onInput, { signal: lifetime.signal });
  if (signal?.aborted) dispose();
  else signal?.addEventListener('abort', dispose, { once: true });
  return { intercept, needsHelp, shouldReview, reset, dispose };
}
