import { escapeHtml, normalizeAnswer } from './grammar.js';
import { isAnswerEnter } from './answer-keys.js';
import { mountExpressionHelp } from './expression-help.js';
import { addVocabulary, markStudied, speakEnglish } from './study-log.js';
import { vocabularyLessons } from './vocabulary-data.js';

export { vocabularyLessons };

const levels = [
  ['A1', 'Chào hỏi và xử lý những việc quen thuộc bằng câu ngắn.'],
  ['A2', 'Hỏi chi tiết, sửa hiểu nhầm và nói về nhu cầu cụ thể.'],
  ['B1', 'Giải thích lý do, kể sự việc và phối hợp với người khác.'],
  ['B2', 'Thương lượng, giải thích lựa chọn và trình bày dữ liệu có chừng mực.'],
  ['C1', 'Điều chỉnh sắc thái, cân nhắc chứng cứ và kể chuyện có chủ đích.'],
];

const labels = {
  word: 'Từ vựng', collocation: 'Cụm từ thường đi cùng', phrase: 'Mẫu câu',
  phrasal: 'Cụm động từ', idiom: 'Thành ngữ', contrast: 'Dễ nhầm',
};

const resources = [
  ['Cambridge Essential American English', 'Từ điển Anh–Mỹ A1–B1, có phát âm và ví dụ.', 'https://dictionary.cambridge.org/dictionary/essential-american-english/'],
  ['Cambridge Essential British English', 'Từ điển Anh–Anh A1–B1 để đối chiếu cách nói theo vùng.', 'https://dictionary.cambridge.org/dictionary/essential-british-english/'],
  ['Merriam-Webster', 'Từ điển Anh–Mỹ để tra nghĩa, cách dùng và phát âm.', 'https://www.merriam-webster.com/'],
  ['British Council LearnEnglish', 'Tài liệu và bài tập miễn phí phân theo cấp độ.', 'https://learnenglish.britishcouncil.org/free-resources/vocabulary'],
  ['COCA', 'Kho ngữ liệu để tự kiểm tra cách kết hợp từ trong tiếng Anh–Mỹ.', 'https://www.english-corpora.org/coca/'],
  ['CEFR · Council of Europe', 'Mô tả năng lực giao tiếp dùng làm khung xếp trình độ cho bài học.', 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors'],
];

const storageKey = 'speakroom-vocabulary-v1';
let activeLevel = 'A1';

function readCompleted() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

export function getVocabularyProgress() {
  const completed = readCompleted();
  return {
    completed: vocabularyLessons.filter(lesson => completed.has(lesson.id)).length,
    total: vocabularyLessons.length,
  };
}

function translateLine(en, vi) {
  return `<p lang="en" data-translate data-translation="${escapeHtml(vi)}">${escapeHtml(en)}</p>`;
}

function resourcesMarkup() {
  return `<details class="vocabulary-sources grammar-panel">
    <summary>Nguồn tra cứu và luyện thêm</summary>
    <p>Speakroom tự biên soạn tình huống, câu mẫu và bài tập. Trình độ ghi trên bài áp dụng cho nhiệm vụ giao tiếp của cả bài.</p>
    <ul>${resources.map(([name, description, url]) => `<li>${escapeHtml(description)} <a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(name)}</a></li>`).join('')}</ul>
  </details>`;
}

function libraryMarkup() {
  const completed = readCompleted();
  const items = vocabularyLessons.filter(lesson => lesson.level === activeLevel);
  const progress = getVocabularyProgress();
  const description = levels.find(([id]) => id === activeLevel)[1];
  return `<section class="welcome">
    <h1>Từ vựng &amp; giao tiếp</h1>
    <p>Học từ và cụm từ trong tình huống, phân biệt cách dùng rồi tự nói hoặc viết.</p>
  </section>
  <section class="grammar-library vocabulary-library" aria-labelledby="vocabulary-title">
    <div class="grammar-library-header">
      <div>
        <h2 id="vocabulary-title">Chủ đề A1–C1</h2>
        <p>${progress.completed} / ${progress.total} bài đã hoàn thành</p>
      </div>
      <div class="segmented grammar-levels vocabulary-levels" role="group" aria-label="Trình độ CEFR">
        ${levels.map(([id]) => `<button type="button" data-vocab-level="${id}" aria-pressed="${id === activeLevel}">${id}</button>`).join('')}
      </div>
    </div>
    <div class="grammar-level-summary" aria-live="polite">${escapeHtml(description)} <strong>${items.length} bài</strong></div>
    <div class="grammar-topic-grid">
      ${items.map(lesson => `<button class="grammar-topic" type="button" data-vocab-lesson="${lesson.id}">
        <span class="grammar-topic-icon">${window.icon?.('book', 21) ?? ''}</span>
        <span class="grammar-topic-text">
          <strong>${escapeHtml(lesson.title)}</strong>
          <span>${escapeHtml(lesson.summary)}</span>
          <span class="grammar-topic-meta">${completed.has(lesson.id) ? 'Đã hoàn thành' : `${lesson.entries.length} mục từ và ${lesson.exercises.length} câu luyện`}</span>
        </span>
        <span class="grammar-topic-arrow">${window.icon?.('arrow', 18) ?? ''}</span>
      </button>`).join('')}
    </div>
  </section>
  ${resourcesMarkup()}`;
}

function entryMarkup(entry) {
  return `<article class="vocabulary-entry grammar-example">
    <span class="vocabulary-kind">${escapeHtml(labels[entry.kind])}</span>
    <h3 lang="en" data-translate data-translation="${escapeHtml(entry.vi)}">${escapeHtml(entry.en)}</h3>
    <button class="course-back" type="button" data-vocab-speak="${escapeHtml(entry.en)}">Nghe</button>
    <p class="vocabulary-meaning">${escapeHtml(entry.vi)}</p>
    <p class="vocabulary-use">${escapeHtml(entry.use)}</p>
    <div class="vocabulary-example">${translateLine(entry.example, entry.exampleVi)}<p>${escapeHtml(entry.exampleVi)}</p></div>
    ${entry.alternative ? `<p class="vocabulary-alternative"><strong>Cách nói khác</strong> ${escapeHtml(entry.alternative)}</p>` : ''}
  </article>`;
}

// Vary where the right answer sits without changing it between visits.
function rotate(items, by) {
  const offset = by % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

function exerciseMarkup(exercise, index) {
  const questionId = `vocab-q-${index}`;
  return `<fieldset class="grammar-question" data-vocab-question="${index}">
    <legend class="grammar-question-label" id="${questionId}-label"><span class="grammar-question-number">${index + 1}</span>${escapeHtml(exercise.prompt)}</legend>
    ${exercise.kind === 'choice' ? `<div class="grammar-options">${rotate(exercise.options, index + exercise.prompt.length).map((option, optionIndex) => `<label class="grammar-option">
      <input type="radio" name="${questionId}" value="${escapeHtml(option)}" required>
      <span class="grammar-option-letter" aria-hidden="true">${String.fromCharCode(65 + optionIndex)}</span>
      <span lang="en">${escapeHtml(option)}</span>
    </label>`).join('')}</div>` : `<input class="vocabulary-input" name="${questionId}" type="text" required lang="en" autocomplete="off" data-enter-submit enterkeyhint="done"
      aria-labelledby="${questionId}-label" placeholder="Điền bằng tiếng Anh">`}
    <div class="grammar-feedback vocabulary-feedback" aria-live="polite" hidden></div>
  </fieldset>`;
}

function lessonMarkup(lesson) {
  const task = lesson.task;
  return `<div class="grammar-detail vocabulary-detail">
    <button class="grammar-back" type="button" data-vocab-back>${window.icon?.('arrow', 18) ?? ''} Tất cả chủ đề</button>
    <section class="grammar-detail-header">
      <span class="grammar-detail-icon">${window.icon?.('book', 29) ?? ''}</span>
      <div><div class="grammar-detail-meta">${lesson.level}</div>
      <h1 tabindex="-1">${escapeHtml(lesson.title)}</h1><p>${escapeHtml(lesson.goal)}</p></div>
    </section>
    <section class="grammar-panel vocabulary-context" aria-labelledby="vocabulary-context">
      <h2 id="vocabulary-context">Tình huống</h2>
      <div class="vocabulary-example">${translateLine(lesson.scenarioEn, lesson.scenarioVi)}<p>${escapeHtml(lesson.scenarioVi)}</p></div>
    </section>
    <section class="grammar-panel" aria-labelledby="vocabulary-entries">
      <h2 id="vocabulary-entries">Từ, cụm từ và cách dùng</h2>
      <div class="vocabulary-entries">${lesson.entries.map(entryMarkup).join('')}</div>
      <div class="course-actions"><button class="course-button course-light" type="button" data-vocab-review>Thêm cả bài vào Ôn tập</button><span role="status" data-vocab-review-status></span></div>
      ${lesson.references?.length ? `<p class="vocabulary-references">Tra cứu thêm ${lesson.references.map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`).join(' · ')}</p>` : ''}
    </section>
    <section class="grammar-panel" aria-labelledby="vocabulary-practice">
      <h2 id="vocabulary-practice">Luyện dùng đúng</h2>
      <form data-vocab-form>
        ${lesson.exercises.map(exerciseMarkup).join('')}
        <div class="grammar-exercise-actions vocabulary-actions">
          <button class="grammar-primary" type="submit">Kiểm tra đáp án ${window.icon?.('check', 16) ?? ''}</button>
          <p role="status" data-vocab-score></p>
        </div>
      </form>
    </section>
    <section class="grammar-panel vocabulary-task" aria-labelledby="vocabulary-production">
      <h2 id="vocabulary-production">Tự nói hoặc viết</h2>
      <form data-vocab-production>
        <label for="vocab-output">${escapeHtml(task.prompt)}</label>
        <textarea class="vocabulary-input" id="vocab-output" lang="en" rows="4" placeholder="Thử viết vài câu bằng tiếng Anh hoặc nói thành tiếng" data-enter-submit enterkeyhint="done" aria-describedby="vocab-output-keys" required></textarea>
        <p id="vocab-output-keys">Enter để xem bài mẫu · Shift+Enter để xuống dòng</p>
        <div role="status" data-vocab-output-status></div>
      </form>
      <p class="vocabulary-check-title">Tự kiểm tra khi làm xong</p>
      <ul>${task.checklist.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      <details class="vocabulary-model">
        <summary>Xem một cách diễn đạt</summary>
        <div class="vocabulary-example">${translateLine(task.example, task.exampleVi)}<p>${escapeHtml(task.exampleVi)}</p></div>
      </details>
    </section>
  </div>`;
}

function checkExercises(form, lesson) {
  const supplied = new FormData(form);
  let correct = 0;
  lesson.exercises.forEach((exercise, index) => {
    const input = supplied.get(`vocab-q-${index}`);
    const matches = exercise.answers.some(answer => normalizeAnswer(answer) === normalizeAnswer(input));
    if (matches) correct++;
    const feedback = form.querySelector(`[data-vocab-question="${index}"] .vocabulary-feedback`);
    feedback.hidden = false;
    feedback.classList.toggle('vocabulary-correct', matches);
    feedback.textContent = `${matches ? 'Đúng.' : `Đáp án gợi ý là ${exercise.answers[0]}.`} ${exercise.explanation}`;
  });
  form.querySelector('[data-vocab-score]').textContent = `Đúng ${correct} / ${lesson.exercises.length} câu.`;
  markStudied();
  if (correct === lesson.exercises.length) {
    addVocabulary(lesson);
    const completed = readCompleted();
    completed.add(lesson.id);
    try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch {}
  }
}

function hideExpectedWords(text, answers) {
  const patterns = answers.map(answer => answer.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).filter(Boolean);
  if (!patterns.length) return text;
  const expected = new RegExp(`(?<![\\p{L}\\p{N}])(?:${patterns.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  return text.replace(expected, '…');
}

export function renderVocabulary(container, requestedLevel) {
  if (levels.some(([level]) => level === requestedLevel)) activeLevel = requestedLevel;
  let active = null;
  function closeLesson() {
    active?.lifetime.abort();
    active = null;
  }
  function showLibrary(focus) {
    closeLesson();
    container.innerHTML = `<div class="vocabulary-course">${libraryMarkup()}</div>`;
    if (focus) container.querySelector(`[data-vocab-level="${activeLevel}"]`)?.focus();
  }
  function showLesson(lesson) {
    closeLesson();
    const lifetime = new AbortController();
    const forms = new Map();
    active = { lesson, lifetime, forms, pending: new Set() };
    container.innerHTML = `<div class="vocabulary-course">${lessonMarkup(lesson)}</div>`;

    function attach(input, context) {
      const helper = mountExpressionHelp({ input, context, signal: lifetime.signal,
        canUse: () => !lifetime.signal.aborted && container.contains(input) });
      return { input, helper };
    }

    const exerciseForm = container.querySelector('[data-vocab-form]');
    const fillHelpers = lesson.exercises.flatMap((exercise, index) => {
      if (exercise.kind === 'choice') return [];
      const input = exerciseForm.elements.namedItem(`vocab-q-${index}`);
      return [attach(input, () => ({
        prompt: hideExpectedWords(exercise.prompt, exercise.answers),
        scenario: hideExpectedWords(lesson.scenarioEn, exercise.answers),
        level: lesson.level,
        graded: true,
      }))];
    });
    forms.set(exerciseForm, fillHelpers);

    const productionForm = container.querySelector('[data-vocab-production]');
    forms.set(productionForm, [attach(productionForm.querySelector('textarea'), () => ({
      prompt: lesson.task.prompt,
      scenario: lesson.scenarioEn,
      level: lesson.level,
      examples: lesson.entries.slice(0, 3).map(entry => ({
        english: entry.example, vietnamese: entry.exampleVi, usageVi: entry.use,
      })),
    }))]);
    container.querySelector('h1')?.focus();
  }
  function onClick(event) {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.vocabSpeak) {
      if (!speakEnglish(button.dataset.vocabSpeak)) button.textContent = 'Thiết bị chưa có giọng đọc';
    } else if (button.hasAttribute('data-vocab-review')) {
      const added = active ? addVocabulary(active.lesson) : 0;
      container.querySelector('[data-vocab-review-status]').textContent = added > 0 ? `Đã thêm ${added} thẻ. Mở Ôn tập để luyện.`
        : added === 0 ? 'Các mục này đã có trong Ôn tập.' : 'Trình duyệt chưa lưu được thẻ.';
    } else if (button.hasAttribute('data-vocab-back')) {
      showLibrary(true);
    } else if (button.dataset.vocabLevel && levels.some(([level]) => level === button.dataset.vocabLevel)) {
      activeLevel = button.dataset.vocabLevel;
      showLibrary(true);
    } else if (button.dataset.vocabLesson) {
      const lesson = vocabularyLessons.find(item => item.id === button.dataset.vocabLesson);
      if (lesson) showLesson(lesson);
    }
  }
  async function submit(scope, form, helpers, helpOnly = false) {
    if (scope.pending.has(form)) return;
    scope.pending.add(form);
    const drafts = helpers.map(({ input }) => input.value);
    const graded = form.hasAttribute('data-vocab-form');
    try {
      try {
        for (const { helper } of helpers) {
          if (!helpOnly && !helper.shouldReview()) continue;
          if (scope.lifetime.signal.aborted || await helper.intercept()) return;
        }
      } catch {
        const status = form.querySelector('[role="status"]');
        if (active === scope && status) status.textContent = 'Chưa mở được trợ giúp diễn đạt. Bạn thử lại nhé.';
        return;
      }
      if (helpOnly || active !== scope || !container.contains(form) || helpers.some(({ input }, index) => input.value !== drafts[index])) return;
      if (graded) {
        checkExercises(form, scope.lesson);
      } else if (drafts[0].trim()) {
        const example = container.querySelector('.vocabulary-model');
        example.open = true;
        example.querySelector('summary').focus();
      }
    } finally {
      scope.pending.delete(form);
    }
  }
  function onSubmit(event) {
    const form = event.target;
    const helpers = active?.forms.get(form);
    if (!helpers) return;
    event.preventDefault();
    void submit(active, form, helpers);
  }
  function onHelpEnter(event) {
    if (!isAnswerEnter(event)) return;
    const input = event.target;
    const form = input.form;
    const field = active?.forms.get(form)?.find(candidate => candidate.input === input);
    if (!field || !(form.hasAttribute('data-vocab-form') ? field.helper.shouldReview() : field.helper.needsHelp())) return;
    event.preventDefault();
    if (!event.repeat) void submit(active, form, [field], true);
  }
  showLibrary(false);
  container.addEventListener('click', onClick);
  container.addEventListener('submit', onSubmit);
  container.addEventListener('keydown', onHelpEnter);
  return () => {
    closeLesson();
    container.removeEventListener('click', onClick);
    container.removeEventListener('submit', onSubmit);
    container.removeEventListener('keydown', onHelpEnter);
  };
}
