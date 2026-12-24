import { markStudied } from './study-log.js';
import { grammarExamQuestions } from './grammar-exam-data.js';
import { extraGrammarExamQuestions } from './grammar-exam-extra.js';
import { verbExamQuestions } from './exam-verb-questions.js';
import { wordExamQuestions } from './exam-word-questions.js';
import { clauseExamQuestions } from './exam-clause-questions.js';
import { modalExamQuestions } from './exam-modal-questions.js';
import { dialogueExamQuestions } from './exam-dialogue-questions.js';
import { verbExamBank } from './exam-verb-bank.js';
import { wordExamBank } from './exam-word-bank.js';
import { clauseExamBank } from './exam-clause-bank.js';
import { modalExamBank } from './exam-modal-bank.js';
import { dialogueExamBank } from './exam-dialogue-bank.js';
import { grammarApplicationBank, grammarReferences } from './grammar-application-bank.js';
import { grammarAppliedExtension } from './grammar-applied-extension.js';
import { grammarCommunicationBank } from './grammar-communication-bank.js';
import { grammarPassageBank } from './grammar-passage-bank.js';
import { grammarSourceBank } from './grammar-source-bank.js';
import { escapeHtml, normalizeAnswer } from './grammar.js';
import { isAnswerEnter } from './answer-keys.js';
import { isExpressionHelpRequest, mountExpressionHelp } from './expression-help.js';

const levels = new Map([
  ['mixed', 'Trộn cấp độ'], ['A1', 'A1 · Nhập môn'], ['A2', 'A2 · Cơ bản'],
  ['B1', 'B1 · Trung cấp'], ['B2', 'B2 · Trung cao cấp'], ['C1', 'C1 · Nâng cao'],
]);
const legacyLevels = new Map([
  ['beginner', 'Cơ bản'], ['intermediate', 'Trung cấp'], ['advanced', 'Nâng cao'],
]);
const levelTitle = level => levels.get(level) ?? legacyLevels.get(level);
const counts = [30, 35];
const groups = new Map([
  ['mixed', { title: 'Đề tổng hợp', icon: 'clipboard', detail: 'Ôn nhiều nhóm ngữ pháp trong cùng một đề.' }],
  ['verbs', { title: 'Thì & động từ', icon: 'clock', detail: 'Các thì, dạng động từ và câu bị động.' }],
  ['words', { title: 'Từ loại & cụm từ', icon: 'book', detail: 'Danh từ, đại từ, lượng từ, mạo từ và giới từ.' }],
  ['dialogue', { title: 'Câu hỏi & lời yêu cầu', icon: 'chat', detail: 'Đặt câu hỏi, nhờ giúp và tường thuật.' }],
  ['modals', { title: 'Điều kiện & khiếm khuyết', icon: 'sparkle', detail: 'Giả định, khả năng, nghĩa vụ và lời khuyên.' }],
  ['clauses', { title: 'Mệnh đề & câu phức', icon: 'presentation', detail: 'Liên từ, mệnh đề quan hệ và cấu trúc nhấn mạnh.' }],
]);
const originalGroups = {
  verbs: [
    'be-checkout-keys', 'simple-present-delivery', 'simple-past-receipt', 'continuous-neighbors',
    'future-door', 'past-continuous-gate', 'present-negative-email', 'future-intention-dinner',
    'intermediate-exam-01', 'intermediate-exam-02', 'intermediate-exam-03', 'intermediate-exam-05', 'intermediate-exam-09',
    'intermediate-exam-10', 'future-perfect-applications', 'future-perfect-duration-hotel', 'extra-used-to-kiosk',
    'extra-perfect-passive-gerund',
  ],
  words: [
    'article-umbrella', 'preposition-bus-stop', 'comparing-tickets', 'quantity-sandwiches', 'possessive-pronoun-scarf',
    'plural-tooth', 'intermediate-exam-11', 'intermediate-exam-15', 'extra-demonstrative-gloves',
    'extra-object-pronoun-headphones', 'extra-there-is-pharmacy', 'extra-time-thursday', 'extra-adjective-enough-shelf',
    'extra-agreement-number-of', 'extra-comparative-correlative',
  ],
  dialogue: [
    'polite-instructions', 'intermediate-exam-06', 'intermediate-exam-12', 'intermediate-exam-13',
    'extra-neither-new-menu', 'extra-reported-request-menu',
  ],
  modals: [
    'intermediate-exam-04', 'intermediate-exam-08', 'mixed-conditional-backup', 'modal-perfect-announcement',
    'past-wish-confirmation', 'conditional-inversion-reservations', 'modal-perfect-unnecessary-purchase',
    'extra-modal-password', 'extra-unless-membership', 'extra-as-though-prior-experience',
  ],
};
const groupByQuestion = new Map(Object.entries(originalGroups).flatMap(([group, ids]) => ids.map(id => [id, group])));
const originalQuestions = [...grammarExamQuestions, ...extraGrammarExamQuestions]
  .map(question => ({ ...question, group: groupByQuestion.get(question.id) ?? 'clauses' }));
function inferCefr({ level, topic }) {
  const title = topic.toLocaleLowerCase('vi');
  if (level === 'beginner') {
    return /quá khứ|tương lai|so sánh hơn nhất|hiện tại hoàn thành|tần suất|gián tiếp/.test(title) ? 'A2' : 'A1';
  }
  if (level === 'intermediate') {
    return /tiếp diễn hoàn thành|hoàn thành tiếp diễn|tường thuật|mệnh đề quan hệ không|bị động với|câu hỏi đuôi|điều kiện loại 2/.test(title) ? 'B2' : 'B1';
  }
  return /đảo ngữ|giả định|nhấn mạnh|danh hóa|mệnh đề phân từ|thức giả định|tỉnh lược|câu hỏi đuôi với|cấu trúc đặc biệt|rút gọn mệnh đề hỏi/.test(title) ? 'C1' : 'B2';
}
const originalBank = [...originalQuestions, ...verbExamQuestions, ...wordExamQuestions,
  ...dialogueExamQuestions, ...modalExamQuestions, ...clauseExamQuestions,
  ...verbExamBank, ...wordExamBank, ...clauseExamBank, ...modalExamBank, ...dialogueExamBank];
export const examQuestions = [...originalBank.map(question => ({ ...question, cefr: inferCefr(question) })),
  ...grammarApplicationBank, ...grammarCommunicationBank, ...grammarPassageBank, ...grammarSourceBank,
  ...grammarAppliedExtension];
const bank = new Map(examQuestions.map(question => [question.id, question]));
const sessionKey = 'speakroom-grammar-exam-session-v1';
const resultPrefix = 'speakroom-grammar-exam-result-v1:';
const scoreFormat = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
const recentResults = new Map();
const maxResults = 8;
let { run, review, selectedLevel, selectedCount } = loadSession();
let deadlineTimer;
let notify;
let collectAnswers;

function loadSession() {
  const defaults = { run: null, review: null, selectedLevel: 'mixed', selectedCount: counts[0] };
  try {
    const saved = JSON.parse(sessionStorage.getItem(sessionKey));
    if (levels.has(saved?.selectedLevel)) defaults.selectedLevel = saved.selectedLevel;
    if (counts.includes(saved?.selectedCount)) defaults.selectedCount = saved.selectedCount;
    const run = saved?.run;
    if (run?.id && validConfig(run) && Number.isFinite(run.startedAt) && Number.isFinite(run.endsAt)
      && run.ids?.length === run.count && run.ids.every(id => bank.has(id))
      && run.answers && Object.values(run.answers).every(answer => typeof answer === 'string')) {
      return { ...defaults, run };
    }
    if (saved?.review?.items?.length && validConfig(saved.review)) {
      return { ...defaults, review: saved.review };
    }
  } catch {}
  return defaults;
}

function saveSession() {
  try { sessionStorage.setItem(sessionKey, JSON.stringify({ run, review, selectedLevel, selectedCount })); } catch {}
}

function validConfig({ group, level, count }) {
  return groups.has(group) && Boolean(levelTitle(level)) && counts.includes(count);
}

function listResults() {
  const results = new Map(recentResults);
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(resultPrefix)) continue;
      const result = JSON.parse(localStorage.getItem(key));
      if (result?.id && result.items?.length && validConfig(result)) results.set(result.id, result);
    }
  } catch {}
  return [...results.values()].sort((first, second) => second.finishedAt - first.finishedAt);
}

export function getGrammarExamProgress() {
  return listResults().length;
}

function rememberResult(result) {
  markStudied();
  recentResults.set(result.id, result);
  try { localStorage.setItem(resultPrefix + result.id, JSON.stringify(result)); } catch {}
  for (const old of listResults().slice(maxResults)) {
    recentResults.delete(old.id);
    try { localStorage.removeItem(resultPrefix + old.id); } catch {}
  }
}

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function poolFor(level) {
  return level === 'mixed' ? examQuestions : examQuestions.filter(question => question.cefr === level || question.level === level);
}

function drawQuestions({ group, level, count }) {
  const lastSeen = new Map();
  for (const result of listResults()) {
    if (!Array.isArray(result.questionIds)) continue;
    for (const id of result.questionIds) {
      if (!lastSeen.has(id)) lastSeen.set(id, result.finishedAt);
    }
  }
  const pool = shuffle(poolFor(level)).sort((a, b) => (lastSeen.get(a.id) ?? 0) - (lastSeen.get(b.id) ?? 0));
  if (group === 'mixed') return shuffle(pool.slice(0, count));
  const priority = pool.filter(question => question.group === group).slice(0, count);
  const general = pool.filter(question => question.group !== group).slice(0, count - priority.length);
  return shuffle([...priority, ...general]);
}

function start({ group, level, count }) {
  if (run || !validConfig({ group, level, count })) return;
  const startedAt = Date.now();
  const id = globalThis.crypto?.randomUUID?.() ?? startedAt.toString(36) + '-' + Math.random().toString(36).slice(2);
  run = {
    id, group, level, count, startedAt, endsAt: startedAt + count * 60_000,
    ids: drawQuestions({ group, level, count }).map(question => question.id), answers: {},
  };
  selectedLevel = levels.has(level) ? level : 'mixed';
  selectedCount = count;
  review = null;
  saveSession();
  scheduleDeadline();
}

function secondsLeft() {
  return Math.max(0, Math.ceil((run.endsAt - Date.now()) / 1000));
}

function scheduleDeadline() {
  window.clearTimeout(deadlineTimer);
  if (!run) return;
  if (secondsLeft() === 0) {
    finish();
    return;
  }
  deadlineTimer = window.setTimeout(scheduleDeadline, run.endsAt - Date.now());
}

function finish() {
  if (!run) return;
  window.clearTimeout(deadlineTimer);
  const timedOut = secondsLeft() === 0;
  collectAnswers?.(timedOut);
  const finishedAt = Math.min(Date.now(), run.endsAt);
  const items = run.ids.map(id => {
    const { prompt, topic, explanation, answers, context, optionNotes, source, kind } = bank.get(id);
    const draft = (run.answers[id] || '').trim();
    const reply = kind === 'text' && isExpressionHelpRequest(draft) ? '' : draft;
    const normalized = normalizeAnswer(reply);
    const status = !reply ? 'blank'
      : answers.some(answer => normalizeAnswer(answer) === normalized) ? 'correct' : 'incorrect';
    return { prompt, topic, reply, status, expected: answers[0], explanation, context, optionNotes, source };
  });
  const { id, group, level, count, startedAt } = run;
  review = { id, group, level, count, startedAt, finishedAt, timedOut, items, questionIds: run.ids };
  run = null;
  saveSession();
  rememberResult(review);
  notify?.();
}

function grade(result) {
  const right = result.items.filter(item => item.status === 'correct').length;
  const blank = result.items.filter(item => item.status === 'blank').length;
  const total = result.items.length;
  const score = Math.round(right * 100 / total) / 10;
  return { right, blank, total, wrong: total - right - blank, score: scoreFormat.format(score) };
}

function timeLabel(seconds) {
  return [Math.floor(seconds / 60), seconds % 60].map(part => String(part).padStart(2, '0')).join(':');
}

function icon(name, size) {
  return window.icon?.(name, size) ?? '';
}

function weakTopics(items) {
  const topics = new Map();
  for (const item of items) {
    const topic = item.topic;
    if (!topics.has(topic)) topics.set(topic, { topic, correct: 0, incorrect: 0, blank: 0 });
    const counts = topics.get(topic);
    counts[item.status] += 1;
  }
  return [...topics.values()]
    .filter(topic => topic.incorrect > 0)
    .map(topic => ({
      ...topic,
      accuracy: Math.round(topic.correct / (topic.correct + topic.incorrect) * 100),
    }))
    .sort((first, second) => second.incorrect - first.incorrect || first.accuracy - second.accuracy)
    .slice(0, 4);
}

function analysisMarkup(items, history = false) {
  const topics = weakTopics(items);
  const answered = items.some(item => item.status !== 'blank');
  const title = history ? 'Chủ đề cần ôn qua các bài gần đây' : 'Chủ đề cần ôn';
  const detail = history ? 'Tổng hợp lỗi từ các bài trong lịch sử bên dưới.' : 'Các chủ đề có nhiều câu sai nhất trong bài này.';
  const empty = answered ? 'Bạn chưa có câu sai trong những câu đã trả lời.'
    : 'Hãy trả lời một vài câu để xác định chủ đề cần ôn.';
  return `<section class="exam-analysis" aria-labelledby="exam-analysis-title">
    <div class="exam-section-head"><div><h2 id="exam-analysis-title">${title}</h2><p>${detail}</p></div></div>
    ${topics.length ? `<ol class="exam-analysis-list">${topics.map(({ topic, correct, incorrect, blank, accuracy }) =>
      `<li class="exam-analysis-item">
        <strong>${escapeHtml(topic)}</strong>
        <span>${incorrect} sai · ${correct} đúng${blank ? ` · ${blank} bỏ trống` : ''}</span>
        <progress value="${accuracy}" max="100" aria-label="Tỷ lệ đúng trong các câu đã trả lời về ${escapeHtml(topic)}"></progress>
        ${history ? '' : `<button class="exam-analysis-link" type="button" data-exam-review-topic="${escapeHtml(topic)}">Xem các câu sai ${icon('arrow', 15)}</button>`}
      </li>`).join('')}</ol>` : `<p class="exam-analysis-empty">${empty}</p>`}
  </section>`;
}

function historyMarkup() {
  const results = listResults().slice(0, maxResults);
  return `${results.length ? analysisMarkup(results.flatMap(result => result.items), true) : ''}
  <section class="exam-history" aria-labelledby="exam-history-title">
    <div class="exam-section-head"><div><h2 id="exam-history-title">Lịch sử làm bài</h2><p>Điểm lưu trên trình duyệt này.</p></div></div>
    ${results.length ? `<ul class="exam-history-list">${results.map(result => {
      const { score, right, total } = grade(result);
      return `<li class="exam-history-row"><div><strong>${groups.get(result.group).title}</strong>
        <small>${levelTitle(result.level)} · ${result.count} câu · <time datetime="${new Date(result.finishedAt).toISOString()}">${dateFormat.format(result.finishedAt)}</time></small></div>
        <span class="exam-history-score"><strong>${score}/10</strong><small>${right}/${total} câu đúng</small></span>
        <button class="exam-secondary" type="button" data-exam-result="${escapeHtml(result.id)}">Xem lại</button></li>`;
    }).join('')}</ul>` : '<p class="exam-empty">Kết quả sẽ xuất hiện ở đây sau khi bạn nộp bài.</p>'}
  </section>`;
}

const studyNotes = {
  verbs: [
    ['Ở hiện tại đơn, chủ ngữ he, she, it thường làm động từ thêm -s. Trong câu phủ định có does not, động từ chính trở về nguyên mẫu.', 'She works on Fridays. She doesn’t work on Sundays.'],
    ['Khi kể lại một sự việc, chọn thì dựa vào mốc của người kể. Quá khứ hoàn thành làm rõ hành động xảy ra trước một mốc đã qua.', 'By the time we arrived, the doors had closed.'],
  ],
  words: [
    ['Chọn mạo từ theo âm đầu và thông tin người nghe biết. Dùng a hoặc an khi giới thiệu một thứ, the khi nhắc lại đúng thứ đó.', 'She bought an umbrella. The umbrella is by the door.'],
    ['Dùng few và many với danh từ đếm được số nhiều. Dùng little và much với danh từ không đếm được. Thêm a vào few hoặc little để nhấn mạnh vẫn còn một ít.', 'We have little time, but a few people can stay and help.'],
  ],
  dialogue: [
    ['Trong câu hỏi trực tiếp, đặt trợ động từ trước chủ ngữ. Sau do, does hay did, dùng động từ chính ở dạng nguyên mẫu.', 'Where does this bus stop?'],
    ['Mệnh đề hỏi gián tiếp giữ trật tự chủ ngữ rồi động từ. Dùng if hoặc whether để dẫn câu hỏi có hoặc không.', 'Could you tell me where the bus stops?'],
  ],
  modals: [
    ['Sau can, must và should, dùng động từ nguyên mẫu. Mustn’t nói điều bị cấm, don’t have to nói điều không bắt buộc.', 'You mustn’t park here. You don’t have to pay after six.'],
    ['Để nói về khả năng hay nhận định trong quá khứ, dùng modal + have + quá khứ phân từ. Chọn modal theo mức độ chắc chắn và nghĩa muốn diễn đạt.', 'They might have missed the last train.'],
  ],
  clauses: [
    ['Because dẫn lý do. So dẫn kết quả. Although dẫn ý tương phản và có thể đứng đầu câu.', 'Although the café was busy, we found a table.'],
    ['Mệnh đề quan hệ không xác định bổ sung thông tin và được ngăn bằng dấu phẩy. Thông tin sau dấu phẩy cũng có thể nhận xét cả sự việc trước đó.', 'The last train was canceled, which left us looking for a ride.'],
  ],
};

function studyNote(group, level) {
  const notes = studyNotes[group];
  if (!notes) return '';
  const [rule, example] = notes[level === 'A1' || level === 'A2' ? 0 : 1];
  const source = grammarReferences[level] ?? { title: 'British Council · Ngữ pháp', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar' };
  return `<details class="exam-study-note"><summary>Ôn nhanh</summary>
    <p>${rule}</p><p lang="en"><strong>${example}</strong></p>
    <a class="exam-source" href="${source.url}" target="_blank" rel="noopener noreferrer">${source.title}</a>
  </details>`;
}

function homeMarkup() {
  const pool = poolFor(selectedLevel);
  return `<div class="exam-home">
    <section class="welcome"><h1 tabindex="-1">Thi ngữ pháp</h1><p>Làm đề có giới hạn thời gian và xem điểm sau khi nộp bài.</p></section>
    <section class="exam-hero" aria-labelledby="exam-hero-title">
      <div class="exam-hero-copy"><span class="exam-hero-icon">${icon('clock', 18)} Bài thi tính giờ</span>
        <h2 id="exam-hero-title">Kiểm tra<br><em>ngữ pháp tổng hợp</em></h2>
        <p>Chọn cấp độ, nhóm ngữ pháp và số câu. Mỗi đề được rút từ kho <strong>${scoreFormat.format(bank.size)} câu hỏi</strong>.</p>
      </div>
      <div class="exam-hero-art" aria-hidden="true">
        <svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="147" cy="110" rx="129" ry="76" stroke="#81a185" stroke-opacity=".38" fill="none" transform="rotate(-13 147 110)"/>
          <ellipse cx="147" cy="110" rx="105" ry="65" stroke="#81a185" stroke-opacity=".28" fill="none" transform="rotate(26 147 110)"/>
          <circle cx="145" cy="109" r="70" fill="#365b48"/><circle cx="145" cy="109" r="58" fill="#e1f891"/>
          <circle cx="145" cy="109" r="47" fill="#f7fbdd"/>
          <path d="M145 73v5m0 62v5m-36-36h5m62 0h5" stroke="#44644c" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M145 87v22l14 9" stroke="#193a2f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="145" cy="109" r="4" fill="#193a2f"/>
          <path d="M132 30h25m-12 1v8m44 17 9-9" stroke="#e1f891" stroke-width="7" stroke-linecap="round"/>
          <path d="M231 62v18m-9-9h18M56 129v16m-8-8h16" stroke="#f4e6bc" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="227" cy="147" r="4" fill="#d7ef93"/><circle cx="82" cy="52" r="3.5" fill="#e1f891"/>
        </svg>
      </div>
    </section>
    <section aria-labelledby="exam-presets-title">
      <div class="exam-section-head"><div><h2 id="exam-presets-title">Chọn đề thi</h2><p>${scoreFormat.format(pool.length)} câu theo cấp độ đang chọn. Hết giờ, bài tự nộp và chấm theo thang điểm 10.</p></div></div>
      <div class="exam-filters">
        <div><span class="exam-filter-label" id="exam-level-label">Cấp độ</span>
          <div class="segmented" role="group" aria-labelledby="exam-level-label">
            ${[...levels].map(([id, label]) => `<button type="button" data-exam-level="${id}" aria-pressed="${id === selectedLevel}">${label}</button>`).join('')}
          </div></div>
        <div><span class="exam-filter-label" id="exam-count-label">Số câu</span>
          <div class="segmented" role="group" aria-labelledby="exam-count-label">
            ${counts.map(count => `<button type="button" data-exam-length="${count}" aria-pressed="${count === selectedCount}">${count} câu</button>`).join('')}
          </div></div>
      </div>
      <div class="exam-presets">${[...groups].map(([id, group]) => {
        const direct = Math.min(selectedCount, pool.filter(question => question.group === id).length);
        const description = id === 'mixed' ? `${selectedCount} câu tổng hợp`
          : `${direct} câu trọng tâm${direct === selectedCount ? '' : ` · ${selectedCount - direct} câu ôn chung`}`;
        return `<article class="exam-preset">
          <div class="exam-card-top"><span class="exam-card-icon">${icon(group.icon, 22)}</span>
            <div class="exam-card-meta"><span>${icon('clock', 15)} ${selectedCount} phút</span></div></div>
          <h3>${group.title}</h3><p>${group.detail}</p>
          <p class="exam-card-breakdown">${description}</p>
          ${studyNote(id, selectedLevel)}
          <button class="exam-primary" type="button" data-exam-start="${id}" aria-label="Bắt đầu ${group.title.toLowerCase()}">Bắt đầu ${icon('arrow', 18)}</button>
        </article>`;
      }).join('')}</div>
    </section>
    ${historyMarkup()}
  </div>`;
}

function questionMarkup(id, index) {
  const question = bank.get(id);
  const answer = run.helpDrafts?.[id] || run.answers[id] || '';
  const number = index + 1;
  const promptId = 'exam-prompt-' + number;
  const formats = { conjugate: 'Chia động từ', edit: 'Sửa lỗi', fill: 'Điền từ', reorder: 'Sắp xếp câu', rewrite: 'Viết lại câu', passage: 'Hoàn thành đoạn', context: 'Dùng trong ngữ cảnh' };
  const format = formats[question.format] ?? (question.kind === 'choice' ? 'Trắc nghiệm' : 'Điền đáp án');
  const prompt = `<span class="exam-question-head"><span class="exam-number" aria-label="Câu ${number}">${number}</span>
    <span class="exam-topic">${format}</span></span>
    ${question.context ? `<span class="exam-context" lang="en">${escapeHtml(question.context)}</span>` : ''}
    <span class="exam-prompt" id="${promptId}">${escapeHtml(question.prompt)}</span>`;
  if (question.kind === 'choice') {
    return `<div id="exam-question-${number}" class="exam-question" role="group" aria-labelledby="${promptId}" tabindex="-1">
      ${prompt}
      <div class="exam-options">${question.options.map((option, optionIndex) => `<label class="exam-option">
        <input type="radio" name="${id}" data-exam-answer="${id}" value="${escapeHtml(option)}" ${answer === option ? 'checked' : ''}>
        <span class="exam-option-letter" aria-hidden="true">${String.fromCharCode(65 + optionIndex)}</span>
        <span class="exam-option-text" lang="en">${escapeHtml(option)}</span></label>`).join('')}</div>
    </div>`;
  }
  return `<div id="exam-question-${number}" class="exam-question" tabindex="-1">
    <label class="exam-text-label" for="exam-answer-${id}">${prompt}</label>
    <textarea id="exam-answer-${id}" class="exam-text" lang="en-US" data-exam-answer="${id}" rows="2" enterkeyhint="next"
      maxlength="160" autocomplete="off" autocorrect="off" spellcheck="true" placeholder="Nhập câu trả lời">
${escapeHtml(answer)}</textarea>
  </div>`;
}

function answeredCount() {
  return run.ids.filter(id => run.answers[id]?.trim()).length;
}

function runMarkup() {
  const count = answeredCount();
  const remaining = secondsLeft();
  return `<section class="exam-run" aria-labelledby="exam-run-title">
    <header class="exam-run-head"><div><p>${levelTitle(run.level)} · ${run.count} câu</p><h1 id="exam-run-title" tabindex="-1">${groups.get(run.group).title}</h1></div>
      <div class="exam-timer" role="timer" data-low="${remaining <= 60}">${icon('clock', 23)}
        <div><span>Thời gian còn lại</span><strong>${timeLabel(remaining)}</strong></div></div></header>
    <div class="exam-progress-bar"><label for="exam-progress"><span data-exam-count>${count}/${run.count}</span> câu đã trả lời</label>
      <progress id="exam-progress" value="${count}" max="${run.count}"></progress></div>
    <div class="exam-run-layout">
      <aside class="exam-sidebar"><h2>Danh sách câu hỏi</h2>
        <nav class="exam-map" aria-label="Đi đến câu hỏi">${run.ids.map((id, index) => `<button type="button" data-exam-goto="${index + 1}"
          data-answered="${Boolean(run.answers[id]?.trim())}" aria-label="Câu ${index + 1}, ${run.answers[id]?.trim() ? 'đã trả lời' : 'chưa trả lời'}">${index + 1}</button>`).join('')}</nav>
        <small>Nhấn Enter trong ô trả lời để sang câu tiếp theo. Bạn có thể đổi đáp án trước khi nộp.</small>
        <button class="exam-secondary" type="submit" form="exam-form">Nộp bài ${icon('check', 16)}</button>
      </aside>
      <form class="exam-questions" id="exam-form" autocomplete="off">
        ${run.ids.map(questionMarkup).join('')}
        <div class="exam-form-actions"><button class="exam-primary" type="submit">Nộp bài ${icon('check', 17)}</button>
          <small>Câu bỏ trống được tính 0 điểm.</small></div>
      </form>
    </div>
    <div class="exam-sr-only" role="status" data-exam-notice>${remaining <= 60 ? 'Còn không quá một phút.' : ''}</div>
  </section>`;
}

function resultMarkup(result) {
  const { right, wrong, blank, total, score } = grade(result);
  const labels = { correct: 'Đúng', incorrect: 'Sai', blank: 'Bỏ trống' };
  const filters = [['all', 'Tất cả', total], ['incorrect', 'Sai', wrong], ['blank', 'Bỏ trống', blank], ['correct', 'Đúng', right]];
  const topics = [...new Set(result.items.map(item => item.topic))].sort((first, second) => first.localeCompare(second, 'vi'));
  const duration = timeLabel(Math.max(0, Math.floor((result.finishedAt - result.startedAt) / 1000)));
  return `<section class="exam-results" aria-labelledby="exam-result-title">
    <div class="exam-scorecard"><div><div class="exam-score-details">${groups.get(result.group).title} · ${levelTitle(result.level)} · ${duration}</div>
      <h1 id="exam-result-title" tabindex="-1">Kết quả bài thi</h1>
      <p>${result.timedOut ? 'Đã tự nộp khi hết giờ.' : 'Đã nộp bài.'} Bạn trả lời đúng ${right}/${total} câu.</p>
      <ul class="exam-score-summary"><li>${right} đúng</li><li>${wrong} sai</li><li>${blank} bỏ trống</li></ul></div>
      <div class="exam-score-value"><strong>${score}</strong><span>/10 điểm</span></div></div>
    <div class="exam-form-actions">
      <button class="exam-primary" type="button" data-exam-retry>Rút đề mới ${icon('arrow', 17)}</button>
      <button class="exam-secondary" type="button" data-exam-home>Chọn đề khác</button>
    </div>
    ${analysisMarkup(result.items)}
    <section aria-labelledby="exam-review-title"><div class="exam-section-head"><div><h2 id="exam-review-title" tabindex="-1">Xem lại đáp án</h2>
      <p>Đọc lời giải để biết cấu trúc nào cần ôn thêm.</p></div></div>
      <div class="exam-review-filters">
        <div class="segmented" role="group" aria-label="Lọc theo kết quả">
          ${filters.map(([status, label, count]) => `<button type="button" data-exam-review-status="${status}" aria-pressed="${status === 'all'}">${label} (${count})</button>`).join('')}
        </div>
        <label class="exam-review-topic"><span>Chủ đề</span>
          <select data-exam-topic-filter><option value="">Tất cả chủ đề</option>
          ${topics.map(topic => `<option value="${escapeHtml(topic)}">${escapeHtml(topic)}</option>`).join('')}</select>
        </label>
      </div>
      <p class="exam-review-summary" data-exam-review-count role="status">Hiển thị ${total}/${total} câu.</p>
      <ol class="exam-review-list">${result.items.map((item, index) => `<li class="exam-review" data-status="${item.status}">
        <div class="exam-question-head"><span class="exam-number">${index + 1}</span><span class="exam-topic">${escapeHtml(item.topic)}</span>
          <span class="exam-review-label">${labels[item.status]}</span></div>
        ${item.context ? `<p class="exam-context" lang="en">${escapeHtml(item.context)}</p>` : ''}
        <p class="exam-prompt">${escapeHtml(item.prompt)}</p>
        <dl class="exam-solution"><div><dt>Bạn trả lời</dt><dd ${item.reply ? 'lang="en"' : ''}>${escapeHtml(item.reply || 'Bỏ trống')}</dd></div>
          <div><dt>Đáp án</dt><dd lang="en">${escapeHtml(item.expected)}</dd></div></dl>
        <p class="exam-explanation">${escapeHtml(item.explanation)}</p>
        ${item.optionNotes ? `<details class="exam-option-notes"><summary>Vì sao các lựa chọn khác sai?</summary>
          <ul>${Object.entries(item.optionNotes).map(([option, note]) => `<li><strong lang="en">${escapeHtml(option)}</strong> ${escapeHtml(note)}</li>`).join('')}</ul>
        </details>` : ''}
        ${item.source ? `<a class="exam-source" href="${escapeHtml(item.source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.source.title)}</a>` : ''}
        </li>`).join('')}</ol>
    </section></section>`;
}

export function renderGrammarExam(container, requestedLevel) {
  let tick;
  let helpScope;
  const targetLevel = typeof requestedLevel === 'string' ? requestedLevel : requestedLevel?.cefr ?? requestedLevel?.level;
  if (!run && levels.has(targetLevel)) {
    selectedLevel = targetLevel;
    review = null;
    saveSession();
  }
  const nativeTextSizing = window.CSS?.supports('field-sizing', 'content');

  function closeHelp() {
    helpScope?.controller.abort();
    helpScope = null;
  }

  function mountHelp() {
    const current = { run, controller: new AbortController(), helpers: new Map(), checking: new Set() };
    helpScope = current;
    for (const input of container.querySelectorAll('textarea[data-exam-answer]')) {
      const question = bank.get(input.dataset.examAnswer);
      current.helpers.set(input, mountExpressionHelp({
        input,
        context: () => ({ prompt: question.prompt, scenario: question.context || question.topic, level: question.cefr, graded: true }),
        signal: current.controller.signal,
        canUse: () => helpScope === current && run === current.run && secondsLeft() > 0,
      }));
    }
  }

  function isHelpDraft(field) {
    return run?.helpDrafts?.[field.dataset.examAnswer] === field.value
      || (helpScope?.helpers.get(field)?.needsHelp() ?? isExpressionHelpRequest(field.value));
  }

  function collectDrafts(timedOut) {
    if (helpScope?.run !== run) return;
    for (const field of helpScope.helpers.keys()) {
      const id = field.dataset.examAnswer;
      if (!timedOut || run.answers[id] === field.value) run.answers[id] = isHelpDraft(field) ? '' : field.value;
    }
    if (timedOut) return;
    for (const field of container.querySelectorAll('input[data-exam-answer]:checked')) {
      run.answers[field.dataset.examAnswer] = field.value;
    }
  }

  function sizeTextAnswer(field) {
    if (nativeTextSizing || !field.matches('textarea.exam-text')) return;
    field.style.height = 'auto';
    field.style.height = (field.scrollHeight + field.offsetHeight - field.clientHeight) + 'px';
  }

  function sizeTextAnswers() {
    container.querySelectorAll('textarea.exam-text').forEach(sizeTextAnswer);
  }

  function scrollToAnswer(target) {
    const header = container.querySelector('.exam-run-head');
    target.style.scrollMarginTop = (Math.ceil(header.getBoundingClientRect().height) + 10) + 'px';
    target.scrollIntoView({ block: 'start' });
  }

  function applyReviewFilters(status, topic) {
    if (!review) return;
    for (const button of container.querySelectorAll('[data-exam-review-status]')) {
      button.setAttribute('aria-pressed', String(button.dataset.examReviewStatus === status));
    }
    container.querySelector('[data-exam-topic-filter]').value = topic;
    let shown = 0;
    container.querySelectorAll('.exam-review').forEach((card, index) => {
      const item = review.items[index];
      const matches = (status === 'all' || item.status === status) && (!topic || item.topic === topic);
      card.hidden = !matches;
      if (matches) shown += 1;
    });
    container.querySelector('[data-exam-review-count]').textContent = shown
      ? `Hiển thị ${shown}/${review.items.length} câu.` : 'Không có câu nào khớp bộ lọc.';
  }

  function updateClock() {
    if (!run) return;
    const remaining = secondsLeft();
    if (remaining === 0) {
      finish();
      return;
    }
    const timer = container.querySelector('.exam-timer');
    const low = remaining <= 60;
    if (low && timer.dataset.low !== 'true') {
      container.querySelector('[data-exam-notice]').textContent = 'Còn một phút.';
    }
    timer.dataset.low = String(low);
    const time = timer.querySelector('strong');
    const display = timeLabel(remaining);
    if (time.textContent !== display) time.textContent = display;
  }

  function render(focus = false) {
    window.clearInterval(tick);
    closeHelp();
    container.innerHTML = run ? runMarkup() : review ? resultMarkup(review) : homeMarkup();
    if (run) {
      mountHelp();
      if (!nativeTextSizing) sizeTextAnswers();
      tick = window.setInterval(updateClock, 250);
    }
    if (focus) {
      container.querySelector('h1').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button) return;
    if (run && secondsLeft() === 0) {
      finish();
      return;
    }
    if (button.dataset.examLevel || button.dataset.examLength) {
      if (button.dataset.examLevel) selectedLevel = button.dataset.examLevel;
      else selectedCount = Number(button.dataset.examLength);
      const selector = button.dataset.examLevel ? '[data-exam-level="' + selectedLevel + '"]'
        : '[data-exam-length="' + selectedCount + '"]';
      saveSession();
      render();
      container.querySelector(selector).focus({ preventScroll: true });
    } else if (button.dataset.examStart) {
      start({ group: button.dataset.examStart, level: selectedLevel, count: selectedCount });
      render(true);
    } else if (button.hasAttribute('data-exam-retry')) {
      start(review);
      render(true);
    } else if (button.hasAttribute('data-exam-home')) {
      review = null;
      saveSession();
      render(true);
    } else if (button.dataset.examResult) {
      review = listResults().find(result => result.id === button.dataset.examResult);
      saveSession();
      render(true);
    } else if (button.dataset.examReviewTopic) {
      applyReviewFilters('incorrect', button.dataset.examReviewTopic);
      const title = container.querySelector('#exam-review-title');
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: 'start' });
    } else if (button.dataset.examReviewStatus) {
      applyReviewFilters(button.dataset.examReviewStatus, container.querySelector('[data-exam-topic-filter]').value);
    } else if (button.dataset.examGoto) {
      const question = container.querySelector('#exam-question-' + button.dataset.examGoto);
      question.focus({ preventScroll: true });
      scrollToAnswer(question);
    }
  }

  function onReviewTopicChange(event) {
    if (!event.target.hasAttribute('data-exam-topic-filter')) return;
    const status = container.querySelector('[data-exam-review-status][aria-pressed="true"]').dataset.examReviewStatus;
    applyReviewFilters(status, event.target.value);
  }

  function onAnswer(event, helpHandled = false) {
    const field = event.target;
    const id = field.dataset.examAnswer;
    if (!run || !id || !run.ids.includes(id)) return;
    if (secondsLeft() === 0) {
      finish();
      return;
    }
    sizeTextAnswer(field);
    const asking = field.matches('textarea') && (helpHandled || isHelpDraft(field));
    if (asking) (run.helpDrafts ??= {})[id] = field.value;
    else if (run.helpDrafts) delete run.helpDrafts[id];
    run.answers[id] = asking ? '' : field.value;
    saveSession();
    const count = answeredCount();
    container.querySelector('[data-exam-count]').textContent = count + '/' + run.ids.length;
    container.querySelector('#exam-progress').value = count;
    const number = run.ids.indexOf(id) + 1;
    const link = container.querySelector('[data-exam-goto="' + number + '"]');
    const answered = Boolean(run.answers[id].trim());
    link.dataset.answered = String(answered);
    link.setAttribute('aria-label', 'Câu ' + number + (answered ? ', đã trả lời' : ', chưa trả lời'));
  }

  async function onSubmit(event) {
    if (event.target.id !== 'exam-form') return;
    event.preventDefault();
    const current = helpScope;
    if (!current) return;
    if (secondsLeft() === 0) {
      finish();
      return;
    }
    if (current.submitting || current.checking.size) return;
    const drafts = [...current.helpers].map(([field, helper]) => ({ field, helper, value: field.value }));
    current.submitting = true;
    try {
      for (const { field, helper } of drafts) {
        if (!isHelpDraft(field) && !helper.shouldReview()) continue;
        const handled = await helper.intercept();
        if (helpScope !== current || run !== current.run || drafts.some(item => item.field.value !== item.value)) return;
        if (handled || isHelpDraft(field)) {
          onAnswer({ target: field }, true);
          field.focus();
          return;
        }
      }
      finish();
    } finally {
      current.submitting = false;
    }
  }

  async function onAnswerKey(event) {
    if (!run || !isAnswerEnter(event)) return;
    const field = event.target;
    if (event.repeat && field.matches('[type="submit"]')) {
      event.preventDefault();
      return;
    }
    if (!field.matches('textarea[data-exam-answer]')) return;
    event.preventDefault();
    const current = helpScope;
    if (event.repeat || !current || current.checking.has(field)) return;
    if (secondsLeft() === 0) {
      finish();
      return;
    }
    const draft = field.value;
    const requestingHelp = isHelpDraft(field);
    const focusedAtStart = document.activeElement;
    const helper = current.helpers.get(field);
    if (requestingHelp || helper.shouldReview()) {
      current.checking.add(field);
      try {
        const handled = await helper.intercept();
        if (helpScope !== current || run !== current.run || field.value !== draft) return;
        if (handled || requestingHelp) {
          onAnswer(event, true);
          return;
        }
      } finally {
        current.checking.delete(field);
      }
    }
    onAnswer(event);
    const next = field.closest('.exam-question').nextElementSibling;
    if (run && document.activeElement === focusedAtStart) (next?.querySelector('[data-exam-answer]:checked') ??
      next?.querySelector('[data-exam-answer], button[type="submit"]'))?.focus();
  }

  function onAnswerFocus(event) {
    if (!run || !event.target.hasAttribute('data-exam-answer')) return;
    const header = container.querySelector('.exam-run-head');
    const answer = event.target.closest('.exam-option') || event.target;
    if (answer.getBoundingClientRect().top < header.getBoundingClientRect().bottom + 8) {
      scrollToAnswer(answer);
    }
  }

  function onViewportResize() {
    const field = document.activeElement;
    const viewport = window.visualViewport;
    if (!run || !viewport || !field?.matches('textarea.exam-text') || !container.contains(field)) return;
    if (field.getBoundingClientRect().bottom > viewport.offsetTop + viewport.height - 12) scrollToAnswer(field);
  }

  scheduleDeadline();
  render();
  notify = () => render(true);
  collectAnswers = collectDrafts;
  container.addEventListener('click', onClick);
  container.addEventListener('input', onAnswer);
  container.addEventListener('change', onReviewTopicChange);
  container.addEventListener('focusin', onAnswerFocus);
  container.addEventListener('submit', onSubmit);
  container.addEventListener('keydown', onAnswerKey);
  window.visualViewport?.addEventListener('resize', onViewportResize);
  if (!nativeTextSizing) window.addEventListener('resize', sizeTextAnswers);
  return () => {
    window.clearInterval(tick);
    closeHelp();
    notify = null;
    collectAnswers = null;
    container.removeEventListener('click', onClick);
    container.removeEventListener('input', onAnswer);
    container.removeEventListener('change', onReviewTopicChange);
    container.removeEventListener('focusin', onAnswerFocus);
    container.removeEventListener('submit', onSubmit);
    container.removeEventListener('keydown', onAnswerKey);
    window.visualViewport?.removeEventListener('resize', onViewportResize);
    if (!nativeTextSizing) window.removeEventListener('resize', sizeTextAnswers);
  };
}

if (typeof window !== 'undefined') scheduleDeadline();
