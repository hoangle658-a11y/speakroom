import { listeningCourse } from './listening-course-data.js';
import { a2ListeningUnits } from './listening-course-a2.js';
import { a2PracticeListeningUnits } from './listening-course-a2-practice.js';
import { voaListeningUnits } from './listening-course-voa.js';
import { workplaceListeningUnits } from './listening-course-workplace.js';
import { extraListeningUnits } from './listening-course-extra.js';
import { advancedListeningUnits } from './listening-course-advanced.js';
import { starterListeningUnits } from './listening-course-starters.js';
import { listeningCourseMedia } from './listening-course-media.js';
import { markStudied } from './study-log.js';
import { mountExpressionHelp } from './expression-help.js';

const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
const kinds = {
  main: 'Ý chính',
  choice: 'Trắc nghiệm',
  true: 'Đúng hoặc sai',
  blank: 'Điền từ',
  short: 'Trả lời ngắn',
  dictation: 'Chép chính tả',
  detail: 'Chi tiết',
  inference: 'Suy luận',
  vocabulary: 'Từ vựng trong ngữ cảnh',
};
const genres = { dialogue: 'Hội thoại', story: 'Truyện ngắn', news: 'Bản tin', podcast: 'Podcast', interview: 'Phỏng vấn', discussion: 'Thảo luận' };
export const listeningCourseUnits = [
  ...listeningCourse, ...starterListeningUnits, ...a2ListeningUnits, ...a2PracticeListeningUnits,
  ...extraListeningUnits, ...voaListeningUnits, ...workplaceListeningUnits, ...advancedListeningUnits,
];
const verified = listeningCourseUnits
  .filter(({ id }) => Object.hasOwn(listeningCourseMedia, id))
  .sort((first, second) => levels.indexOf(first.level) - levels.indexOf(second.level));
const attemptsKey = 'speakroom-listening-course-v1';

function readAttempts() {
  try {
    const stored = JSON.parse(localStorage.getItem(attemptsKey));
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) return stored;
  } catch {}
  return {};
}

function validAttempt(unit, answers) {
  return Array.isArray(answers) && answers.length === unit.questions.length &&
    unit.questions.every((question, index) => {
      const answer = answers[index];
      if (typeof answer !== 'string' || !answer.trim() || answer.length > 400) return false;
      if (question.options) return question.options.some((_, choice) => String(choice) === answer);
      if (question.kind === 'true') return answer === 'true' || answer === 'false';
      return true;
    });
}

export function getListeningCourseProgress() {
  const attempts = readAttempts();
  return { completed: verified.filter(unit => validAttempt(unit, attempts[unit.id])).length, total: verified.length };
}

const references = [
  ['Khung CEFR và năng lực nghe', 'https://www.coe.int/en/web/education/-/common-european-framework-of-reference-for-languages-learning-teaching-assessment-14'],
  ['Mẫu cấu trúc bài nghe và từ vựng của BBC Learning English', 'https://downloads.bbc.co.uk/learningenglish/features/6min/141016_6mineng_learningenglish.pdf'],
  ['Thông tin về giọng đọc Kokoro-82M', 'https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md'],
];

function text(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function audioTime(seconds) {
  const rounded = Math.floor(seconds);
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, '0')}`;
}

function normalize(value) {
  return value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[’‘]/g, "'")
    .replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not')
    .replace(/\b(is|are|do|does|did|was|were|has|have|could|should|would|had)n't\b/g, '$1 not')
    .replace(/\b(i)'m\b/g, '$1 am').replace(/\b(you|we|they)'re\b/g, '$1 are')
    .replace(/\b(i|you|he|she|it|we|they)'ll\b/g, '$1 will')
    .replace(/\b(it|that|here|there|she|he)'s\b/g, '$1 is')
    .replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function solution(question, unit) {
  if (question.kind === 'true') return question.correct ? 'True' : 'False';
  if (question.options) return question.options[question.correct];
  if (question.kind === 'dictation') return unit.transcript[question.line][1];
  return question.answers[0];
}

function accepts(question, unit, value) {
  if (question.kind === 'true') return value === String(question.correct);
  if (question.options) return value === String(question.correct);
  const answer = normalize(value);
  if (question.kind === 'dictation') return answer === normalize(solution(question, unit));
  return question.answers.some((key) => normalize(key) === answer);
}

function questionMarkup(question, index) {
  const name = `listen-course-q-${index}`;
  const prompt = `<span class="listen-course-kind">${kinds[question.kind]}</span><strong lang="en">${text(question.prompt)}</strong>`;
  const options = question.kind === 'true' ? [[true, 'True'], [false, 'False']] : question.options?.map((label, i) => [i, label]);
  const fields = options ? `<div class="listen-course-choices">${options.map(([value, label]) =>
    `<label lang="en"><input name="${name}" type="radio" value="${value}" required> ${text(label)}</label>`).join('')}</div>` :
    `<label class="listen-course-input-label" for="${name}">Câu trả lời của bạn</label>
      <textarea id="${name}" name="${name}" rows="2" maxlength="400" lang="en" spellcheck="true" wrap="soft" autocorrect="off" data-enter-submit enterkeyhint="done" required></textarea>
    <details class="listen-course-draft"><summary>Đọc lại câu đã viết</summary><p lang="en"></p></details>`;
  return `<fieldset class="listen-course-question" data-course-question="${index}">
    <legend>${index + 1}. ${prompt}</legend>
    ${question.kind === 'dictation' ? `<button class="listen-course-button" type="button" data-course-cue="${question.line}">Nghe câu chép chính tả</button>` : ''}
    ${fields}
    <div class="listen-course-correction" hidden></div>
  </fieldset>`;
}

function reviewMarkup(unit) {
  const transcript = unit.transcript.map(([speaker, english, vietnamese]) =>
    `<li><strong>${text(speaker)}</strong><div><p lang="en" data-translate data-translation="${text(vietnamese)}">${text(english)}</p><p>${text(vietnamese)}</p></div></li>`).join('');
  const glossary = unit.glossary.map(([term, meaning, example, vietnamese]) =>
    `<dt lang="en">${text(term)}</dt><dd><p>${text(meaning)}</p><p lang="en" data-translate data-translation="${text(vietnamese)}">${text(example)}</p><p>${text(vietnamese)}</p></dd>`).join('');
  const source = unit.source ? `<details class="listen-transcript" open><summary>Tóm tắt tiếng Việt và transcript chính thức</summary>
    ${unit.source.summary.map((paragraph) => `<p>${text(paragraph)}</p>`).join('')}
    <a href="${text(unit.source.url)}" target="_blank" rel="noopener noreferrer">Đọc transcript đầy đủ tại nguồn</a>
    <a href="${text(unit.source.terms)}" target="_blank" rel="noopener noreferrer">Điều khoản sử dụng của nguồn</a></details>` : '';
  const related = unit.references?.length ? `<details class="listen-transcript"><summary>Tài liệu tham chiếu</summary>
    ${unit.references.map(([label, url]) => `<a href="${text(url)}" target="_blank" rel="noopener noreferrer">${text(label)}</a>`).join('')}</details>` : '';
  return `${source}<details class="listen-transcript" ${unit.source ? '' : 'open'}><summary>${unit.source ? 'Đoạn chép chính tả và bản dịch' : 'Transcript và bản dịch'}</summary><ol>${transcript}</ol></details>
    <details class="listen-transcript"><summary>Từ vựng trong ngữ cảnh</summary><dl class="listen-course-glossary">${glossary}</dl></details>${related}`;
}

function openCourseLesson(unit, fitViewport) {
  const media = listeningCourseMedia[unit.id];
  const modal = document.createElement('dialog');
  modal.className = 'listen-dialog listen-course-dialog';
  modal.setAttribute('aria-labelledby', 'listen-course-title');
  modal.innerHTML = `<article class="listen-dialog-inner">
    <header class="listen-dialog-top">
      <div><span class="listen-dialog-kicker">${unit.level} · ${genres[unit.category]} · ${unit.accent === 'en-GB' ? 'Anh–Anh' : 'Anh–Mỹ'}</span>
        <h2 id="listen-course-title">${text(unit.title)}</h2><p lang="en">${text(unit.english)}</p></div>
      <div class="listen-dialog-actions">
        <button type="button" class="listen-go-answer" data-course-jump>Trả lời</button>
        <button type="button" class="listen-close" aria-label="Đóng" autofocus>×</button>
      </div>
    </header>
    <div class="listen-dialog-body">
      <p class="listen-dialog-description">${text(unit.description)}</p>
      <audio controls preload="metadata" src="./audio/${unit.id}.mp3" aria-label="Nghe toàn bài"></audio>
      <div class="listen-player-tools">
        <button type="button" data-course-full>Nghe toàn bài từ đầu</button>
        <label>Tốc độ <select aria-label="Tốc độ phát"><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option></select></label>
      </div>
      <p class="listen-error" role="status" hidden></p>
      <form class="listen-course-questions" aria-labelledby="listen-course-questions-title" novalidate>
        <h3 id="listen-course-questions-title" tabindex="-1">${unit.questions.length} câu nghe hiểu</h3>
        <p>Bạn có thể gõ tiếng Việt để tìm cách diễn đạt. Nộp bài để xem đáp án, bản dịch và từ vựng.</p>
        ${unit.questions.map(questionMarkup).join('')}
        <button type="submit" class="listen-quiz-submit">Nộp bài nghe</button>
        <button type="button" class="listen-course-button" data-course-reset hidden>Làm lại</button>
        <p role="status" class="listen-course-result"></p>
      </form>
      <section class="listen-course-review" hidden></section>
      <footer class="listen-credit">${unit.source ? text(unit.source.label) : 'Bài nghe biên soạn riêng cho Speakroom · Giọng đọc AI Kokoro'}</footer>
    </div>
  </article>`;
  document.body.append(modal);
  const audio = modal.querySelector('audio');
  const form = modal.querySelector('form');
  const result = form.querySelector('.listen-course-result');
  const review = modal.querySelector('.listen-course-review');
  const reset = modal.querySelector('[data-course-reset]');
  const submission = form.querySelector('[type="submit"]');
  const fields = [...form.querySelectorAll('fieldset')];
  const error = modal.querySelector('.listen-error');
  const controller = new AbortController();
  const helpers = [];
  let stopAt = null;
  let finished = false;
  let pending = false;
  function playbackError() {
    error.hidden = false;
    error.textContent = 'Chưa phát được bài nghe. Bạn có thể tải lại bài và thử lại.';
  }
  function play(from, to = null) {
    stopAt = to;
    audio.currentTime = from;
    audio.play().catch(playbackError);
  }
  audio.addEventListener('error', playbackError);
  audio.addEventListener('timeupdate', () => {
    if (stopAt === null || audio.currentTime < stopAt) return;
    audio.pause();
    stopAt = null;
  });
  modal.querySelector('select').addEventListener('change', (event) => { audio.playbackRate = Number(event.target.value); });
  modal.querySelector('[data-course-full]').addEventListener('click', () => play(0));
  modal.querySelector('.listen-close').addEventListener('click', () => modal.close());
  modal.querySelector('[data-course-jump]').addEventListener('click', () => {
    const heading = form.querySelector('h3');
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  });
  modal.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });
  modal.addEventListener('close', () => {
    controller.abort();
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    modal.remove();
  }, { once: true });
  for (const [index, field] of fields.entries()) {
    const editor = field.querySelector('textarea');
    if (editor) {
      const draft = field.querySelector('.listen-course-draft p');
      editor.addEventListener('input', () => { draft.textContent = editor.value; });
      const question = unit.questions[index];
      const helper = mountExpressionHelp({
        input: editor,
        context: () => ({
          prompt: question.prompt,
          scenario: `Luyện nghe ${unit.level} · ${kinds[question.kind]}`,
          level: unit.level,
          graded: true,
        }),
        canUse: () => !finished,
        signal: controller.signal,
      });
      helpers.push({ index, helper });
    }
    const listen = field.querySelector('[data-course-cue]');
    listen?.addEventListener('click', () => play(...media.cues[Number(listen.dataset.courseCue)]));
  }

  function currentAnswers() {
    const formData = new FormData(form);
    return unit.questions.map((_, index) => String(formData.get(`listen-course-q-${index}`) ?? ''));
  }

  function showResult(answers) {
    finished = true;
    let score = 0;
    unit.questions.forEach((question, index) => {
      const response = answers[index];
      const correct = accepts(question, unit, response);
      score += Number(correct);
      const correction = fields[index].querySelector('.listen-course-correction');
      const answerText = question.options ? question.options[Number(response)]
        : question.kind === 'true' ? (response === 'true' ? 'True' : 'False') : response;
      correction.dataset.correct = String(correct);
      correction.innerHTML = `<p><strong>${correct ? 'Đúng' : 'Xem lại'}</strong></p>
        <p>Bạn chọn hoặc viết <span lang="en">${text(answerText)}</span></p>
        <p>Đáp án <strong lang="en">${text(solution(question, unit))}</strong></p>
        <p>${text(question.explanation)}</p>`;
      correction.hidden = false;
      for (const control of fields[index].querySelectorAll('input, textarea')) {
        if (control.type === 'radio') control.checked = control.value === response;
        else {
          control.value = response;
          fields[index].querySelector('.listen-course-draft p').textContent = response;
        }
        control.disabled = true;
      }
    });
    result.textContent = `Kết quả ${score}/${unit.questions.length}. Xem giải thích dưới từng câu và transcript bên dưới.`;
    review.innerHTML = reviewMarkup(unit);
    review.hidden = false;
    reset.hidden = false;
    submission.hidden = true;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (finished || pending || controller.signal.aborted) return;
    const answers = currentAnswers();
    const stale = () => controller.signal.aborted || currentAnswers().some((value, index) => value !== answers[index]);
    pending = true;
    submission.disabled = true;
    try {
      for (const { index, helper } of helpers) {
        if (!answers[index].trim() || !helper.shouldReview()) continue;
        if (await helper.intercept() || stale()) return;
      }
    } catch {
      if (!stale()) result.textContent = 'Chưa mở được trợ giúp diễn đạt. Bạn thử nộp lại nhé.';
      return;
    } finally {
      pending = false;
      submission.disabled = false;
    }
    const missing = answers.findIndex((answer) => !answer.trim());
    if (missing >= 0) {
      result.textContent = `Hãy trả lời câu ${missing + 1} trước khi nộp.`;
      fields[missing].querySelector('input, textarea').focus();
      return;
    }
    if (stale()) return;
    showResult(answers);
    markStudied();
    try {
      localStorage.setItem(attemptsKey, JSON.stringify({ ...readAttempts(), [unit.id]: answers }));
    } catch {}
  });
  reset.addEventListener('click', () => {
    finished = false;
    form.reset();
    for (const field of fields) {
      for (const control of field.querySelectorAll('input, textarea')) control.disabled = false;
      field.querySelector('textarea')?.dispatchEvent(new Event('input', { bubbles: true }));
      const correction = field.querySelector('.listen-course-correction');
      correction.hidden = true;
      correction.textContent = '';
    }
    review.hidden = true;
    review.textContent = '';
    result.textContent = '';
    reset.hidden = true;
    submission.hidden = false;
    form.querySelector('h3').focus();
  });
  const previous = readAttempts()[unit.id];
  if (validAttempt(unit, previous)) showResult(previous);
  modal.showModal();
  fitViewport(modal);
}

export function renderListeningCourse(container, openQuick, fitViewport, requestedLevel) {
  container.innerHTML = `<section class="listen-zone" aria-labelledby="listen-heading">
    <header class="listen-heading">
      <h1 id="listen-heading">Luyện nghe</h1>
      <p>Nghe trọn bài, làm câu hỏi rồi xem transcript và từ vựng theo trình độ CEFR.</p>
    </header>
    <div class="listen-library-header">
      <div><h2>Lộ trình A1–C1</h2><p class="listen-count" role="status"></p></div>
      <button type="button" class="listen-course-button" data-listen-quick>Bài nghe ngắn và phim</button>
    </div>
    <div class="listen-filters listen-course-filters" role="group" aria-label="Trình độ CEFR">
      <button type="button" data-course-level="all" aria-pressed="true">Tất cả</button>
      ${levels.map((level) => `<button type="button" data-course-level="${level}" aria-pressed="false">${level}</button>`).join('')}
    </div>
    <div class="listen-grid" data-course-grid></div>
    <details class="listen-course-references"><summary>Tham chiếu giáo trình</summary>
      <ul>${references.map(([label, href]) => `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a></li>`).join('')}</ul>
    </details>
  </section>`;
  const grid = container.querySelector('[data-course-grid]');
  const filters = [...container.querySelectorAll('[data-course-level]')];
  const count = container.querySelector('.listen-count');
  let activeLevel;
  function draw(level) {
    activeLevel = level;
    const units = verified.filter((unit) => level === 'all' || unit.level === level);
    count.textContent = `${units.length} bài · ${units.reduce((sum, unit) => sum + unit.questions.length, 0)} câu nghe hiểu`;
    grid.innerHTML = units.length ? units.map((unit) => `<button type="button" class="listen-card listen-course-card" data-course-unit="${unit.id}">
      <span class="listen-card-content"><span class="listen-card-meta">${unit.level} · ${genres[unit.category]} · ${audioTime(listeningCourseMedia[unit.id].seconds)}</span>
      <strong>${text(unit.title)}</strong>
      <span class="listen-card-english" lang="en">${text(unit.english)}</span>
      <span class="listen-card-description">${text(unit.description)}</span>
      </span></button>`).join('') : '<p class="listen-empty">Chưa có bài nghe hoàn chỉnh ở trình độ này.</p>';
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter.dataset.courseLevel === level)));
  }
  for (const filter of filters) filter.addEventListener('click', () => draw(filter.dataset.courseLevel));
  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-course-unit]');
    if (button) openCourseLesson(verified.find(({ id }) => id === button.dataset.courseUnit), fitViewport);
  });
  container.querySelector('[data-listen-quick]').addEventListener('click', () => openQuick(activeLevel));
  draw(levels.includes(requestedLevel) ? requestedLevel : 'all');
}

export { accepts, questionMarkup, reviewMarkup };
