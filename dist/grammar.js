import { grammarTopics } from './grammar-data.js';

const levels = [
  { id: 'beginner', title: 'Cơ bản', description: 'Tạo câu đơn, đặt câu hỏi và dùng các thì thường gặp.' },
  { id: 'intermediate', title: 'Trung cấp', description: 'Kết nối ý và nói rõ hơn về trải nghiệm, dự định và tình huống giả định.' },
  { id: 'advanced', title: 'Nâng cao', description: 'Diễn đạt chính xác và linh hoạt hơn trong các câu phức.' },
];
const storageKey = 'speakroom-grammar-v1';
const scores = readScores();
let activeLevel = 'beginner';

function readScores() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function saveScore(topic, score) {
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
  const topics = grammarTopics.filter(topic => topic.level === level.id);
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
          ${levels.map(item => `<button type="button" data-grammar-level="${item.id}" aria-pressed="${item.id === activeLevel}">${item.title}</button>`).join('')}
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
    <textarea id="gq-${index}" name="gq-${index}" rows="3" lang="en-US" autocomplete="off"
      autocapitalize="none" autocorrect="off" spellcheck="true" placeholder="Nhập câu trả lời bằng tiếng Anh" required></textarea>
    <div class="grammar-feedback" hidden></div>
  </div>`;
}

function topicMarkup(topic) {
  const level = levels.find(item => item.id === topic.level);
  return `<div class="grammar-detail">
    <button class="grammar-back" type="button" data-grammar-back>${icon('arrow', 18)} Tất cả chủ đề</button>
    <section class="grammar-detail-header">
      <span class="grammar-detail-icon">${icon('book', 29)}</span>
      <div><div class="grammar-detail-meta">${level.title}<span aria-hidden="true">•</span>${countMarkup(topic)}</div>
      <h1 tabindex="-1">${escapeHtml(topic.title)}</h1>
      <p>${escapeHtml(topic.summary)}</p></div>
    </section>
    <div class="grammar-detail-grid">
      <section class="grammar-panel" aria-labelledby="grammar-rules">
        <h2 id="grammar-rules">Cách dùng</h2>
        <ol class="grammar-rule-list">${topic.rules.map(rule => '<li>' + escapeHtml(rule) + '</li>').join('')}</ol>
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
      <p class="grammar-exercises-intro">Trả lời ${topic.exercises.length} câu rồi kiểm tra đáp án và lời giải.</p>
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
    for (const input of field.querySelectorAll('input, textarea')) {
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
  const group = grammarTopics.filter(item => item.level === topic.level);
  const index = group.indexOf(topic);
  if (group[index + 1]) return group[index + 1];
  const nextLevel = levels[levels.findIndex(item => item.id === topic.level) + 1];
  return nextLevel ? grammarTopics.find(item => item.level === nextLevel.id) : undefined;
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

export function renderGrammar(container) {
  let topic;
  function render() {
    container.innerHTML = topic ? topicMarkup(topic) : libraryMarkup();
  }

  function openTopic(id) {
    const selected = grammarTopics.find(item => item.id === id);
    if (!selected) return;
    topic = selected;
    activeLevel = topic.level;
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
      button.closest('.grammar-form').replaceWith(replacement.querySelector('.grammar-form'));
      container.querySelector('.grammar-form input, .grammar-form textarea')?.focus();
    }
  }

  function onSubmit(event) {
    if (!topic || !event.target.matches('.grammar-form')) return;
    event.preventDefault();
    const form = event.target;
    const score = checkAnswers(form, topic);
    container.querySelector('.grammar-detail-meta').innerHTML =
      levels.find(item => item.id === topic.level).title + '<span aria-hidden="true">•</span>' + countMarkup(topic);
    showResult(form, topic, score);
  }

  container.addEventListener('click', onClick);
  container.addEventListener('submit', onSubmit);
  render();
  return () => {
    container.removeEventListener('click', onClick);
    container.removeEventListener('submit', onSubmit);
  };
}
