import { markStudied } from './study-log.js';
import { grammarTopics } from './grammar-data.js';
import { grammarReferences } from './grammar-application-bank.js';
import { isAnswerEnter } from './answer-keys.js';
import { mountExpressionHelp } from './expression-help.js';

const levels = [
  { id: 'A1', description: 'Đặt câu đơn, hỏi thông tin và nói về thói quen hằng ngày.' },
  { id: 'A2', description: 'Kể việc đã qua, nói kế hoạch, lựa chọn và nhờ giúp.' },
  { id: 'B1', description: 'Nói rõ hơn về trải nghiệm, điều kiện và cách kết nối hai ý.' },
  { id: 'B2', description: 'Diễn đạt các mốc thời gian, suy đoán và ý kiến một cách chính xác.' },
  { id: 'C1', description: 'Nhấn mạnh thông tin, diễn đạt sắc thái và liên kết lập luận.' },
];
const topicLevels = new Map(Object.entries({
  A1: ['pronouns-be', 'plural-possessive', 'articles-quantity', 'present-simple', 'present-continuous', 'questions-negatives', 'time-place-prepositions'],
  A2: ['past-simple', 'past-continuous', 'future-plans', 'comparisons', 'imperatives-requests'],
  B1: ['subject-verb-agreement', 'present-perfect-vs-past', 'modals-obligation-advice-possibility', 'passive-voice', 'relative-clauses', 'conditionals-zero-first-second', 'gerunds-and-infinitives'],
  B2: ['past-perfect', 'perfect-continuous', 'reported-speech', 'tags-indirect-questions', 'third-mixed-conditionals', 'modal-perfect', 'future-perfect'],
  C1: ['negative-inversion', 'emphasis-clefts', 'participle-clauses', 'subjunctive-wishes', 'advanced-connectors', 'advanced-relative-clauses'],
}).flatMap(([level, ids]) => ids.map(id => [id, level])));
const topicLevel = topic => topicLevels.get(topic.id) ?? ({ beginner: 'A2', intermediate: 'B1', advanced: 'C1' })[topic.level];
const storageKey = 'speakroom-grammar-v1';
const scores = readScores();
let activeLevel = 'A1';

function readScores() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function saveScore(topic, score) {
  markStudied();
  scores[topic.id] = Math.max(scores[topic.id] || 0, score);
  try { localStorage.setItem(storageKey, JSON.stringify(scores)); } catch {}
}

function isComplete(topic) {
  return scores[topic.id] === topic.exercises.length;
}

export function getGrammarProgress() {
  return {
    completed: grammarTopics.filter(isComplete).length,
    total: grammarTopics.length,
  };
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function icon(name, size) {
  return window.icon?.(name, size) || '';
}

function countMarkup(topic) {
  if (isComplete(topic)) return '<span class="grammar-done">' + icon('check', 15) + ' Đã hoàn thành</span>';
  return '<span>' + topic.exercises.length + ' câu luyện tập</span>';
}

function topicCard(topic) {
  return `<button class="grammar-topic" type="button" data-topic="${escapeHtml(topic.id)}">
    <span class="grammar-topic-icon">${icon('book', 21)}</span>
    <span class="grammar-topic-text"><strong>${escapeHtml(topic.title)}</strong>
      <span>${escapeHtml(topic.summary)}</span>
      <span class="grammar-topic-meta">${countMarkup(topic)}</span>
    </span>
    <span class="grammar-topic-arrow">${icon('arrow', 18)}</span>
  </button>`;
}

function libraryMarkup() {
  const level = levels.find(item => item.id === activeLevel);
  const topics = grammarTopics.filter(topic => topicLevel(topic) === level.id);
  const next = topics.find(topic => !isComplete(topic)) ?? topics[0];
  const { completed, total } = getGrammarProgress();
  return `<section class="welcome">
      <h1>Ngữ pháp tiếng Anh</h1>
      <p>Học cách đặt câu, xem ví dụ trong đời thường rồi tự viết câu của bạn.</p>
    </section>
    <section class="grammar-banner" aria-labelledby="grammar-banner-title">
      <div class="grammar-banner-copy">
        <span class="grammar-banner-tag">${icon('book', 16)} Lộ trình ngữ pháp</span>
        <h2 id="grammar-banner-title">Hiểu cấu trúc.<br><em>Dùng được ngay.</em></h2>
        <p>${total} bài học từ cơ bản đến nâng cao. Mỗi bài có ví dụ song ngữ và bài tập tự kiểm tra.</p>
        ${next ? `<button class="grammar-primary" type="button" data-topic="${escapeHtml(next.id)}">${completed ? 'Tiếp tục học' : 'Bắt đầu học'} ${icon('arrow', 18)}</button>` : ''}
      </div>
      <div class="grammar-banner-visual" aria-hidden="true">
        <div class="grammar-orbit grammar-orbit-outer"></div>
        <div class="grammar-orbit"></div>
        <div class="grammar-paper grammar-paper-back"><i></i><i></i><i></i></div>
        <div class="grammar-paper grammar-paper-front"><b>Aa</b><i></i><i></i><i></i></div>
        <span class="grammar-paper-check">${icon('check', 28)}</span>
        <span class="grammar-illustration-dot"></span>
      </div>
    </section>
    <section class="grammar-library" aria-labelledby="grammar-library-title">
      <div class="grammar-library-header">
        <div>
          <h2 id="grammar-library-title">Chủ đề ngữ pháp</h2>
          <p>${completed} / ${total} bài đã hoàn thành</p>
        </div>
        <div class="segmented grammar-levels" role="group" aria-label="Trình độ ngữ pháp">
          ${levels.map(item => `<button type="button" data-grammar-level="${item.id}" aria-pressed="${item.id === activeLevel}">${item.id}</button>`).join('')}
        </div>
      </div>
      <div class="grammar-level-summary" aria-live="polite">${level.description} <strong>${topics.length} chủ đề</strong></div>
      <div class="grammar-topic-grid">${topics.map(topicCard).join('')}</div>
    </section>`;
}

function fieldMarkup(exercise, index) {
  const language = /[^\x00-\x7F]/u.test(exercise.prompt.replace(/[‘’“”—–]/g, '')) ? 'vi' : 'en';
  const prompt = `<span class="grammar-question-number">${index + 1}</span><span lang="${language}">${escapeHtml(exercise.prompt)}</span>`;
  if (exercise.kind === 'choice') {
    return `<div class="grammar-question" data-question="${index}">
      <p class="grammar-question-label" id="gq-prompt-${index}">${prompt}</p>
      <div class="grammar-options" role="radiogroup" aria-labelledby="gq-prompt-${index}">
        ${exercise.options.map((option, optionIndex) => `<label class="grammar-option">
          <input type="radio" name="gq-${index}" value="${escapeHtml(option)}" required>
          <span class="grammar-option-letter" aria-hidden="true">${String.fromCharCode(65 + optionIndex)}</span>
          <span lang="en">${escapeHtml(option)}</span>
        </label>`).join('')}
      </div>
      <div class="grammar-feedback" hidden></div>
    </div>`;
  }

  return `<div class="grammar-question" data-question="${index}">
    <label class="grammar-question-label" for="gq-${index}">${prompt}</label>
    <textarea id="gq-${index}" name="gq-${index}" rows="3" lang="en-US" autocomplete="off" data-enter-submit enterkeyhint="done"
      autocapitalize="none" autocorrect="off" spellcheck="true" placeholder="Nhập câu trả lời bằng tiếng Anh" required></textarea>
    <div class="grammar-feedback" hidden></div>
  </div>`;
}

function topicMarkup(topic) {
  const level = topicLevel(topic);
  const source = grammarReferences[level];
  return `<div class="grammar-detail">
    <button class="grammar-back" type="button" data-grammar-back>${icon('arrow', 18)} Tất cả chủ đề</button>
    <section class="grammar-detail-header">
      <span class="grammar-detail-icon">${icon('book', 29)}</span>
      <div><div class="grammar-detail-meta">${level}<span aria-hidden="true">•</span>${countMarkup(topic)}</div>
      <h1 tabindex="-1">${escapeHtml(topic.title)}</h1>
      <p>${escapeHtml(topic.summary)}</p></div>
    </section>
    <div class="grammar-detail-grid">
      <section class="grammar-panel" aria-labelledby="grammar-rules">
        <h2 id="grammar-rules">Cách dùng</h2>
        <ol class="grammar-rule-list">${topic.rules.map(rule => '<li>' + escapeHtml(rule) + '</li>').join('')}</ol>
        <a class="grammar-source" href="${source.url}" target="_blank" rel="noopener noreferrer">${source.title}</a>
      </section>
      <section class="grammar-panel" aria-labelledby="grammar-examples">
        <h2 id="grammar-examples">Ví dụ song ngữ</h2>
        <div class="grammar-example-list">
          ${topic.examples.map(example => `<div class="grammar-example">
            <p lang="en" data-translate data-translation="${escapeHtml(example.vi)}">${escapeHtml(example.en)}</p>
            <p>${escapeHtml(example.vi)}</p>
          </div>`).join('')}
        </div>
      </section>
    </div>
    <section class="grammar-panel grammar-exercises" aria-labelledby="grammar-exercises">
      <h2 id="grammar-exercises">Bài tập</h2>
      <p class="grammar-exercises-intro">Trả lời ${topic.exercises.length} câu rồi nhấn Enter để kiểm tra đáp án và lời giải.</p>
      <form class="grammar-form">
        <div class="grammar-question-list">${topic.exercises.map(fieldMarkup).join('')}</div>
        <div class="grammar-result" role="status" tabindex="-1" hidden></div>
        <div class="grammar-exercise-actions">
          <button type="submit" class="grammar-primary">Kiểm tra đáp án ${icon('check', 18)}</button>
        </div>
      </form>
    </section>
  </div>`;
}

export function normalizeAnswer(value) {
  return String(value ?? '').normalize('NFKC').replace(/[‘’]/g, "'").trim()
    .replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trimEnd().toLowerCase();
}

function checkAnswers(form, topic) {
  const responses = new FormData(form);
  let score = 0;
  topic.exercises.forEach((exercise, index) => {
    const supplied = responses.get('gq-' + index);
    const accepted = exercise.answers.map(normalizeAnswer);
    const correct = accepted.includes(normalizeAnswer(supplied));
    if (correct) score += 1;

    const field = form.querySelector('[data-question="' + index + '"]');
    for (const input of field.querySelectorAll('.grammar-option input, textarea[name^="gq-"]')) {
      if (input.type === 'radio') {
        input.disabled = true;
        input.closest('label').classList.toggle('is-correct', accepted.includes(normalizeAnswer(input.value)));
        input.closest('label').classList.toggle('is-incorrect', input.checked && !correct);
      } else {
        input.readOnly = true;
        input.setAttribute('aria-invalid', String(!correct));
      }
    }

    const feedback = field.querySelector('.grammar-feedback');
    feedback.hidden = false;
    feedback.classList.add(correct ? 'is-correct' : 'is-incorrect');
    feedback.innerHTML = `<strong>${correct ? 'Chính xác!' : 'Đáp án gợi ý'}</strong>
      ${correct ? '' : `<p lang="en">${escapeHtml(exercise.answers[0])}</p>`}
      <p>${escapeHtml(exercise.explanation)}</p>`;
  });
  saveScore(topic, score);
  return score;
}

function nextTopic(topic) {
  const level = topicLevel(topic);
  const group = grammarTopics.filter(item => topicLevel(item) === level);
  const index = group.indexOf(topic);
  if (group[index + 1]) return group[index + 1];
  const nextLevel = levels[levels.findIndex(item => item.id === level) + 1];
  return nextLevel ? grammarTopics.find(item => topicLevel(item) === nextLevel.id) : undefined;
}

function showResult(form, topic, score) {
  const result = form.querySelector('.grammar-result');
  const total = topic.exercises.length;
  const next = nextTopic(topic);
  result.hidden = false;
  result.innerHTML = `<strong>${score}/${total} câu đúng</strong><span>${score === total
    ? 'Bạn đã hoàn thành bài này.'
    : 'Đọc lời giải rồi thử lại để nhớ cấu trúc.'}</span>`;
  form.querySelector('.grammar-exercise-actions').innerHTML =
    '<button type="button" class="grammar-retry" data-grammar-retry>Làm lại</button>' +
    (next ? `<button type="button" class="grammar-primary" data-topic="${escapeHtml(next.id)}">Bài tiếp theo ${icon('arrow', 18)}</button>` : '');
  result.focus();
}

export function renderGrammar(container, requestedLevel) {
  let topic;
  let practice;
  const targetLevel = typeof requestedLevel === 'string' ? requestedLevel : requestedLevel?.cefr ?? requestedLevel?.level;
  if (levels.some(level => level.id === targetLevel)) activeLevel = targetLevel;

  function closePractice() {
    practice?.controller.abort();
    practice = null;
  }

  function mountPractice() {
    const form = container.querySelector('.grammar-form');
    if (!form) return;
    const current = { form, controller: new AbortController(), helpers: new Map(), busy: false };
    const selected = topic;
    practice = current;
    for (const input of form.querySelectorAll('textarea[name^="gq-"]')) {
      const index = Number(input.closest('[data-question]').dataset.question);
      const helper = mountExpressionHelp({
        input,
        context: () => ({ prompt: selected.exercises[index].prompt, scenario: selected.title,
          level: topicLevel(selected), graded: true }),
        signal: current.controller.signal,
        canUse: () => practice === current && !input.readOnly,
      });
      current.helpers.set(input, helper);
    }
  }

  function render() {
    closePractice();
    container.innerHTML = topic ? topicMarkup(topic) : libraryMarkup();
    if (topic) mountPractice();
  }

  function openTopic(id) {
    const selected = grammarTopics.find(item => item.id === id);
    if (!selected) return;
    topic = selected;
    activeLevel = topicLevel(topic);
    render();
    container.querySelector('.grammar-detail h1').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.grammarLevel) {
      activeLevel = button.dataset.grammarLevel;
      const library = document.createElement('div');
      library.innerHTML = libraryMarkup();
      container.querySelector('.grammar-banner').replaceWith(library.querySelector('.grammar-banner'));
      for (const levelButton of container.querySelectorAll('[data-grammar-level]')) {
        levelButton.setAttribute('aria-pressed', String(levelButton.dataset.grammarLevel === activeLevel));
      }
      container.querySelector('.grammar-level-summary').innerHTML = library.querySelector('.grammar-level-summary').innerHTML;
      container.querySelector('.grammar-topic-grid').replaceWith(library.querySelector('.grammar-topic-grid'));
    } else if (button.dataset.topic) {
      openTopic(button.dataset.topic);
    } else if (button.hasAttribute('data-grammar-back')) {
      const previous = topic;
      topic = undefined;
      render();
      const card = [...container.querySelectorAll('.grammar-topic')].find(item => item.dataset.topic === previous.id);
      card?.focus();
    } else if (button.hasAttribute('data-grammar-retry')) {
      const replacement = document.createElement('div');
      replacement.innerHTML = topicMarkup(topic);
      closePractice();
      button.closest('.grammar-form').replaceWith(replacement.querySelector('.grammar-form'));
      mountPractice();
      container.querySelector('.grammar-form input, .grammar-form textarea')?.focus();
    }
  }

  async function onSubmit(event) {
    const current = practice;
    if (!current || event.target !== current.form) return;
    event.preventDefault();
    if (current.busy) return;
    const { form, helpers } = current;
    const drafts = [...helpers.keys()].map(input => [input, input.value]);
    current.busy = true;
    try {
      for (const [input, helper] of helpers) {
        if (!helper.shouldReview()) continue;
        if (await helper.intercept() || practice !== current || drafts.some(([field, draft]) => field.value !== draft)) return;
      }
      if (practice !== current) return;
      const score = checkAnswers(form, topic);
      container.querySelector('.grammar-detail-meta').innerHTML =
        topicLevel(topic) + '<span aria-hidden="true">•</span>' + countMarkup(topic);
      showResult(form, topic, score);
      closePractice();
    } finally {
      current.busy = false;
    }
  }

  async function onHelpEnter(event) {
    const current = practice;
    const helper = current?.helpers.get(event.target);
    if (!helper || !isAnswerEnter(event) || !helper.needsHelp()) return;
    event.preventDefault();
    if (event.repeat || current.busy) return;
    current.busy = true;
    try { await helper.intercept(); } finally { current.busy = false; }
  }

  container.addEventListener('click', onClick);
  container.addEventListener('submit', onSubmit);
  container.addEventListener('keydown', onHelpEnter);
  render();
  return () => {
    closePractice();
    container.removeEventListener('click', onClick);
    container.removeEventListener('submit', onSubmit);
    container.removeEventListener('keydown', onHelpEnter);
  };
}
