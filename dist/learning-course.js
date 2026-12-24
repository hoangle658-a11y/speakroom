import { escapeHtml as html } from './grammar.js';
import { courseMethods, courseSources } from './course-sources.js';
import { literacyUnits } from './literacy-course-data.js';
import { mountExpressionHelp } from './expression-help.js';
import { learningAIErrorHint, learningAISignInUrl, reviewWriting } from './learning-ai.js';
import { logMistake, markStudied } from './study-log.js';

export const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];

const bands = {
  A1: {
    name: 'Bắt đầu từ tình huống quen thuộc',
    goal: 'Hiểu thông tin ngắn, đặt câu hỏi đơn giản và trả lời bằng câu hoàn chỉnh.',
    routine: 'Nghe hoặc đọc để tìm tên, giờ và địa điểm. Sau đó tự đổi một chi tiết và nói hoặc viết lại câu.',
    theme: 'Làm quen, hỏi đường, mua đồ, nhận phòng',
  },
  A2: {
    name: 'Xử lý việc thường ngày',
    goal: 'Hẹn lại giờ, yêu cầu hỗ trợ, giải thích nhu cầu và kể một sự việc ngắn.',
    routine: 'Thử trả lời bằng hai câu: nêu việc cần làm, rồi cho một lý do hoặc phương án khác.',
    theme: 'Bạn bè, ca làm, đi lại, phục vụ khách',
  },
  B1: {
    name: 'Giữ nhịp hội thoại',
    goal: 'Kể diễn biến, trình bày vấn đề và phản hồi bằng lý do, ví dụ hoặc một câu hỏi tiếp nối.',
    routine: 'Sau khi nghe hoặc đọc, tóm tắt bằng lời của bạn. Tập xử lý một thay đổi bất ngờ trong tình huống.',
    theme: 'Công việc, cộng đồng, du lịch, giải quyết phàn nàn',
  },
  B2: {
    name: 'Giải thích và thương lượng',
    goal: 'Đọc lập luận, cân nhắc phương án và điều chỉnh cách nói theo người đối thoại.',
    routine: 'Tách quan sát khỏi kết luận. Khi nêu quan điểm, thừa nhận một giới hạn và đề xuất bước tiếp theo.',
    theme: 'Phỏng vấn, họp nhóm, phản hồi, bản tin',
  },
  C1: {
    name: 'Tổng hợp và lập luận',
    goal: 'Đọc hàm ý, đối chiếu nhiều quan điểm và điều chỉnh giọng điệu theo mục đích.',
    routine: 'Tóm tắt điểm chung của hai nguồn trước khi phân tích khác biệt. Kiểm tra câu nào cần thêm bằng chứng.',
    theme: 'Thuyết trình, tranh luận, tổng hợp học thuật',
  },
};

function levelButtons(active) {
  return '<div class="course-levels" role="group" aria-label="Trình độ CEFR">' + cefrLevels.map(level =>
    '<button type="button" data-band="' + level + '" aria-pressed="' + (level === active) + '">' + level + '</button>'
  ).join('') + '</div>';
}

function validLevel(level) {
  return cefrLevels.includes(level) ? level : 'A1';
}

function sourceLinks(sources) {
  return sources.map(([title, url]) => '<li><a href="' + html(url) + '" target="_blank" rel="noopener noreferrer">' + html(title) + '</a></li>').join('');
}

const activities = [
  ['Luyện chat 1:1', 'Tập ứng đáp trong một tình huống và thử cách diễn đạt khác.', 'chat', 'chat'],
  ['Luyện nghe', 'Nghe hết bài rồi kiểm tra ý chính, chi tiết và từ trong ngữ cảnh.', 'listen', 'headphones'],
  ['Luyện đọc', 'Đọc thông báo, tin tức, truyện và văn bản học thuật.', 'read', 'book'],
  ['Luyện nói', 'Tập nhắc lại, kể lại, nhập vai và trình bày.', 'voice', 'mic'],
  ['Luyện viết', 'Viết cho một người đọc cụ thể, nhận góp ý AI rồi sửa bản nháp.', 'write', 'clipboard'],
  ['Từ vựng', 'Dùng cụm từ theo ngữ cảnh và sắc thái.', 'vocabulary', 'book'],
  ['Ngữ pháp', 'Ôn theo chủ điểm rồi làm bài áp dụng.', 'grammar', 'book'],
  ['Thi ngữ pháp', 'Làm đề tính giờ và xem lại các chủ điểm dễ sai.', 'exam', 'clock'],
];

export function renderCourse(container, requestedLevel) {
  let active = validLevel(requestedLevel);
  function render() {
    const band = bands[active];
    container.innerHTML = '<section class="welcome"><h1>Giáo trình tiếng Anh</h1>' +
      '<p>Luyện giao tiếp, bốn kỹ năng và nền tảng tiếng Anh theo lộ trình A1–C1.</p></section>' +
      '<section class="course-band" aria-labelledby="course-band-title">' + levelButtons(active) +
      '<h2 id="course-band-title">' + band.name + '</h2><p>' + band.goal + '</p>' +
      '<p class="course-band-theme">' + band.theme + '</p></section>' +
      '<section class="course-learning" aria-labelledby="course-learning-title"><h2 id="course-learning-title">Bài học ' + active + '</h2><p>' + band.routine + '</p>' +
      '<div class="course-grid">' + activities.map(([title, text, route, icon]) =>
        '<a class="course-link-card" href="#' + route + '?level=' + active + '">' +
        (window.icon?.(icon, 21) || '') + '<span><strong>' + title + '</strong><small>' + text + '</small></span></a>'
      ).join('') + '</div></section>' +
      '<section class="course-reference-callout"><div><h2>Thư viện nguồn học</h2><p>Đọc, nghe và xem miễn phí từ các nguồn gốc có ghi rõ cách sử dụng.</p></div>' +
      '<a class="course-button course-light" href="#sources?level=' + active + '">Mở thư viện</a></section>';
  }
  render();
  container.onclick = event => {
    const button = event.target.closest('[data-band]');
    if (!button) return;
    active = validLevel(button.dataset.band);
    render();
    container.querySelector('[data-band="' + active + '"]').focus({ preventScroll: true });
  };
}

export function renderSources(container, requestedLevel) {
  let level = cefrLevels.includes(requestedLevel) ? requestedLevel : 'all';
  function render() {
    const shown = courseSources.filter(source => level === 'all' || source.levels.includes(level));
    container.innerHTML = '<section class="welcome"><p><a class="course-back" href="#course">Về giáo trình</a></p>' +
      '<h1>Thư viện nguồn học</h1><p>Chọn nội dung miễn phí theo trình độ gợi ý của Speakroom. Quyền sử dụng được ghi ở từng nguồn.</p></section>' +
      '<div class="course-levels" role="group" aria-label="Lọc trình độ">' + ['all', ...cefrLevels].map(value =>
        '<button type="button" data-source-level="' + value + '" aria-pressed="' + (value === level) + '">' + (value === 'all' ? 'Tất cả' : value) + '</button>'
      ).join('') + '</div>' + (['all', 'A2', 'B1'].includes(level) ? videoPractice : '') + '<div class="course-grid course-sources">' + shown.map(source =>
        '<article class="course-paper"><p class="course-kicker">' + html(source.name) + ' · ' + html(source.levels.join(' / ')) + '</p>' +
        '<h2>' + html(source.label) + '</h2><p>' + html(source.description) + '</p>' +
        '<p class="course-skills">' + html(source.skills.join(' · ')) + '</p>' +
        '<p class="course-source-usage">' + html(source.usage) + '</p>' +
        '<div class="course-actions"><a class="course-button course-light" href="' + html(source.url) + '" target="_blank" rel="noopener noreferrer">Mở nguồn</a>' +
        (source.licenseUrl ? '<a class="course-back" href="' + html(source.licenseUrl) + '" target="_blank" rel="noopener noreferrer">Quyền sử dụng</a>' : '') +
        (source.alternate ? '<a class="course-back" href="' + html(source.alternate[1]) + '" target="_blank" rel="noopener noreferrer">' + html(source.alternate[0]) + '</a>' : '') +
        '</div></article>'
      ).join('') + '</div><details class="course-paper course-methods"><summary>Cách Speakroom xây lộ trình và bài tập</summary><ul>' +
      courseMethods.map(method => '<li><a href="' + html(method.url) + '" target="_blank" rel="noopener noreferrer">' + html(method.name + ' · ' + method.label) +
        '</a><p>' + html(method.description) + '</p></li>').join('') + '</ul></details>';
  }
  render();
  container.onclick = event => {
    const button = event.target.closest('[data-source-level]');
    if (!button) return;
    level = button.dataset.sourceLevel;
    render();
    container.querySelector('[data-source-level="' + level + '"]').focus({ preventScroll: true });
  };
}

const videoPractice = `<section class="course-paper course-video">
  <div>
    <p class="course-kicker">VOA Learning English · Anh–Mỹ · 5:00 · A2–B1</p>
    <h2>Have You Ever…?</h2>
    <p>Anna chỉ đường cho một du khách ở Washington. Xem cả cảnh để tìm lúc hai người đổi vai.</p>
    <video controls playsinline preload="none" src="./media/voa-have-you-ever.mp4" aria-label="VOA Learning English – Have You Ever…?"></video>
  </div>
  <div>
    <h3>Sau khi xem</h3>
    <ol lang="en">
      <li>What kind of museum is Jean looking for?</li>
      <li>Why is the zoo a surprise for Anna?</li>
      <li>How do the two characters help each other?</li>
    </ol>
    <details><summary>Đối chiếu ý chính và làm bài nói</summary>
      <p lang="en">Jean wants to visit an unusual museum. Anna has lived in the city for some time but has never visited its zoo. Anna suggests places to visit, and Jean helps her discover a place in her own city.</p>
      <p lang="en">Tell a visitor about one place you know well. Ask if they have ever been there, then follow up with a question about a place they know.</p>
    </details>
    <p class="course-source-usage">Video gốc của VOA Learning English. Câu hỏi và bài nói do Speakroom biên soạn.</p>
    <div class="course-actions"><a class="course-back" href="https://learningenglish.voanews.com/a/lets-learn-english-lesson-48-have-you-ever/3753664.html" target="_blank" rel="noopener noreferrer">Bài gốc và transcript</a>
    <a class="course-back" href="https://learningenglish.voanews.com/p/6861.html" target="_blank" rel="noopener noreferrer">Quyền sử dụng</a></div>
  </div>
</section>`;

const literacyKey = 'speakroom-literacy-v1';

function readRecord() {
  try {
    const value = JSON.parse(localStorage.getItem(literacyKey));
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch {}
  return {};
}

export function getLiteracyProgress() {
  const record = readRecord();
  return {
    reading: { completed: literacyUnits.filter(unit => Number.isInteger(record[unit.id]?.score)).length, total: literacyUnits.length },
    writing: { completed: literacyUnits.filter(unit => record[unit.id]?.reviewed === true).length, total: literacyUnits.length },
  };
}

function recordAttempt(record, id, changes) {
  record[id] = { ...record[id], ...changes };
  try {
    localStorage.setItem(literacyKey, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}

function rotateOptions(options, offset) {
  return [...options.slice(offset), ...options.slice(0, offset)];
}

export function renderLiteracy(container, skill, requestedLevel) {
  let level = validLevel(requestedLevel);
  let active;
  let result;
  let writingReviewed = false;
  let draft = '';
  let writingHelp;
  let aiReview = null;
  const isReading = skill === 'read';
  const record = readRecord();
  const title = isReading ? 'Luyện đọc' : 'Luyện viết';

  function closeWritingHelp() {
    writingHelp?.controller.abort();
    writingHelp = null;
  }

  function renderList(focusLevel = false) {
    closeWritingHelp();
    active = undefined;
    const filtered = literacyUnits.filter(unit => unit.level === level);
    container.innerHTML = '<section class="welcome"><p><a class="course-back" href="#course?level=' + level + '">Về giáo trình</a></p>' +
      '<h1>' + title + '</h1><p>' + (isReading ? 'Đọc văn bản trong ngữ cảnh và tìm bằng chứng cho câu trả lời.' : 'Viết cho tình huống thật, tự sửa bài và so với một cách viết tham khảo.') +
      '</p></section>' + levelButtons(level) + '<div class="course-grid course-unit-grid">' +
      filtered.map(unit => {
        const saved = record[unit.id];
        const note = isReading && Number.isInteger(saved?.score) ? ' · ' + saved.score + '/' + unit.questions.length + ' câu đúng' :
          !isReading && saved?.reviewed ? ' · Đã đối chiếu bài mẫu' : '';
        return '<button class="course-link-card" type="button" data-unit="' + unit.id + '"><span><strong>' + html(unit.title) +
          '</strong><small>' + html(unit.genre + note) + '</small></span></button>';
      }).join('') + '</div>';
    if (focusLevel) container.querySelector('[data-band="' + level + '"]').focus({ preventScroll: true });
  }

  function readingExercise(unit) {
    return '<form class="course-paper course-exercise" data-reading><h2>Câu hỏi đọc hiểu</h2>' +
      unit.questions.map(([question, options, explanation], index) => {
        const selected = result?.[index];
        const answered = selected !== undefined;
        return '<fieldset lang="en"><legend>' + (index + 1) + '. ' + html(question) + '</legend>' +
          rotateOptions(options, (index + unit.id.length) % options.length).map(option => {
            const css = answered && option === options[0] ? ' class="course-correct"' :
              answered && option === selected ? ' class="course-incorrect"' : '';
            return '<label' + css + '><input type="radio" name="q-' + index + '" value="' + html(option) + '" required' +
              (option === selected ? ' checked' : '') + (answered ? ' disabled' : '') + '> ' + html(option) + '</label>';
          }).join('') +
          (answered ? '<p lang="vi"><strong>' + (selected === options[0] ? 'Đúng.' : 'Cần xem lại.') + '</strong> ' + html(explanation) + '</p>' : '') +
          '</fieldset>';
      }).join('') +
      (result ? '<p class="course-result" role="status">' + unit.questions.filter((question, index) => result[index] === question[1][0]).length +
        '/' + unit.questions.length + ' câu đúng.</p><button class="course-button course-light" type="button" data-retry>Thử lại</button> ' +
        '<button class="course-button" type="button" data-transfer>Luyện viết theo bài này</button>' :
        '<button class="course-button" type="submit">Nộp câu trả lời</button>') + '</form>';
  }

  function aiReviewMarkup(review) {
    const parts = [['Đúng yêu cầu', 'task'], ['Bố cục', 'organization'], ['Từ ngữ', 'language'], ['Chính xác', 'accuracy']];
    return '<section class="course-writing-review" tabindex="-1" data-ai-result><h3>Góp ý AI · ' + review.total + '/100</h3>' +
      '<p>' + parts.map(([label, key]) => label + ' ' + review.scores[key] + '/25').join(' · ') + '</p><p>' + html(review.summaryVi) + '</p>' +
      (review.strengths.length ? '<h3>Điểm tốt</h3><ul>' + review.strengths.map(item => '<li>' + html(item) + '</li>').join('') + '</ul>' : '') +
      (review.fixes.length ? '<h3>Cần sửa</h3><ul class="writing-fixes">' + review.fixes.map(item => '<li><p lang="en"><del>' + html(item.wrong) +
        '</del> → <strong>' + html(item.right) + '</strong></p><p>' + html(item.whyVi) + '</p></li>').join('') + '</ul>' : '<p>Chưa thấy lỗi cần sửa.</p>') +
      (review.nextStepVi ? '<h3>Bước tiếp theo</h3><p>' + html(review.nextStepVi) + '</p>' : '') +
      '<details><summary>Xem bản nháp của bạn sau khi chỉnh</summary><p lang="en" class="course-preserve-lines">' + html(review.improved) + '</p></details></section>';
  }

  async function requestAIReview() {
    const current = writingHelp;
    const unit = active;
    if (!current || current.busy) return;
    const text = current.input.value.trim();
    const status = container.querySelector('[data-ai-status]');
    if (!text) {
      status.textContent = 'Bạn viết bản nháp trước nhé.';
      current.input.focus();
      return;
    }
    if (text.length > 4000) {
      status.textContent = 'AI đọc tối đa 4.000 ký tự. Bạn rút gọn bài rồi thử lại.';
      return;
    }
    const button = container.querySelector('[data-ai-review]');
    current.busy = button.disabled = current.input.readOnly = true;
    status.textContent = 'AI đang đọc bài của bạn…';
    try {
      const review = await reviewWriting({ level: unit.level, task: unit.task, context: unit.text.join('\n\n').slice(0, 5000),
        model: unit.model.slice(0, 3000), draft: text }, current.controller.signal);
      if (writingHelp !== current) return;
      aiReview = review;
      draft = text;
      recordAttempt(record, unit.id, { draft, aiScore: review.total });
      for (const fix of review.fixes.slice(0, 5).reverse()) logMistake({ wrong: fix.wrong, right: fix.right, why: fix.whyVi });
      markStudied();
      renderUnit(false);
      container.querySelector('[data-ai-result]').focus();
    } catch (error) {
      if (writingHelp !== current) return;
      status.textContent = learningAIErrorHint(error);
      if (error?.code === 'access_sign_in_required') {
        const link = document.createElement('a');
        Object.assign(link, { href: learningAISignInUrl, target: '_blank', rel: 'noopener', textContent: 'Đăng nhập trong tab mới', className: 'course-back' });
        status.append(' ', link);
      }
    } finally {
      current.busy = button.disabled = current.input.readOnly = false;
    }
  }

  function writingExercise(unit) {
    return '<form class="course-paper course-exercise" data-writing><h2>Nhiệm vụ viết</h2><p lang="en">' + html(unit.task) + '</p>' +
      '<label class="course-writing-label" for="literacy-draft">Bản nháp tiếng Anh</label>' +
      '<textarea id="literacy-draft" name="draft" lang="en" spellcheck="true" required rows="8" placeholder="Viết câu trả lời của bạn…" data-enter-submit enterkeyhint="done" aria-describedby="literacy-draft-keys">' + html(draft) + '</textarea>' +
      '<p class="course-draft-status" id="literacy-draft-keys">Enter để đối chiếu bài mẫu · Shift+Enter để xuống dòng</p>' +
      '<p class="course-draft-status" data-draft-status role="status"></p>' +
      '<div class="course-actions"><button type="button" class="course-button" data-ai-review>Nhận góp ý AI</button><span data-ai-status role="status"></span></div>' +
      (aiReview ? aiReviewMarkup(aiReview) : '') +
      (writingReviewed ? '<section class="course-writing-review" tabindex="-1" data-review><h3>Một cách viết tham khảo</h3><p lang="en" class="course-preserve-lines">' + html(unit.model) + '</p>' +
        '<h3>Tự kiểm tra bản nháp</h3><ul>' + unit.plan.map(step => '<li>' + html(step) + '</li>').join('') +
        '</ul><p>' + html(unit.review) + '</p></section>' :
        '<details><summary>Gợi ý lập dàn ý</summary><ul>' + unit.plan.map(step => '<li>' + html(step) + '</li>').join('') + '</ul></details>' +
        '<button type="submit" class="course-button course-light">Lưu và đối chiếu bài mẫu</button>') + '</form>';
  }

  function renderUnit(focus = true) {
    closeWritingHelp();
    const unit = active;
    container.innerHTML = '<section class="welcome"><p><button type="button" class="course-back" data-literacy-list>Về danh sách ' + title.toLowerCase() + '</button></p>' +
      '<h1 tabindex="-1" data-literacy-heading>' + html(unit.title) + '</h1><p>' + unit.level + ' · ' + html(unit.genre) + '</p></section>' +
      '<div class="course-study"><section class="course-paper"><h2>' + (isReading ? 'Văn bản' : 'Ngữ cảnh') + '</h2>' +
      (isReading ? '<p class="course-strategy">' + html(unit.strategy) + '</p>' : '') +
      unit.text.map(paragraph => '<p class="course-preserve-lines" lang="en">' + html(paragraph) + '</p>').join('') +
      (unit.credit ? '<p class="course-source-usage">' + html(unit.credit) + '</p>' : '') +
      '<details class="course-unit-sources"><summary>Nguồn tham khảo</summary><ul>' + sourceLinks(unit.sources) + '</ul></details></section>' +
      (isReading ? readingExercise(unit) : writingExercise(unit)) + '</div>';
    if (!isReading) {
      const input = container.querySelector('#literacy-draft');
      const current = { input, controller: new AbortController(), busy: false };
      writingHelp = current;
      current.helper = mountExpressionHelp({
        input,
        context: () => ({ prompt: unit.task, scenario: unit.text.join('\n\n'), level: unit.level }),
        signal: current.controller.signal,
        canUse: () => writingHelp === current && active === unit,
      });
    }
    if (focus) container.querySelector('[data-literacy-heading]').focus();
  }

  renderList();
  container.onclick = event => {
    const band = event.target.closest('[data-band]');
    const tile = event.target.closest('[data-unit]');
    if (band) {
      level = validLevel(band.dataset.band);
      renderList(true);
    } else if (tile) {
      active = literacyUnits.find(unit => unit.id === tile.dataset.unit);
      result = undefined;
      aiReview = null;
      draft = record[active.id]?.draft || '';
      writingReviewed = Boolean(record[active.id]?.reviewed);
      renderUnit();
    } else if (event.target.closest('[data-literacy-list]')) {
      renderList(true);
    } else if (event.target.closest('[data-ai-review]')) {
      void requestAIReview();
    } else if (event.target.closest('[data-retry]')) {
      result = undefined;
      renderUnit();
    } else if (event.target.closest('[data-transfer]')) {
      const id = active.id;
      const nextURL = '#write?level=' + active.level + '&unit=' + id;
      window.location.hash = nextURL;
    }
  };
  container.onsubmit = async event => {
    const form = event.target;
    if (!active || !form.matches('[data-reading], [data-writing]')) return;
    event.preventDefault();
    const formData = new FormData(form);
    if (isReading) {
      result = active.questions.map((_, index) => formData.get('q-' + index));
      if (result.some(answer => !answer)) { result = undefined; return; }
      const score = active.questions.filter((question, index) => result[index] === question[1][0]).length;
      recordAttempt(record, active.id, { score });
      markStudied();
      renderUnit(false);
      const scoreNote = container.querySelector('.course-result');
      scoreNote.tabIndex = -1;
      scoreNote.focus();
      return;
    }
    const current = writingHelp;
    if (!current || current.busy) return;
    const text = current.input.value;
    if (!text.trim()) return;
    const requestingHelp = current.helper.needsHelp();
    current.busy = true;
    try {
      if (requestingHelp || current.helper.shouldReview()) {
        if (await current.helper.intercept() || requestingHelp || writingHelp !== current || current.input.value !== text) return;
      }
      draft = text.trim();
      writingReviewed = true;
      recordAttempt(record, active.id, { draft, reviewed: true });
      markStudied();
      renderUnit(false);
      container.querySelector('[data-review]').focus();
    } finally {
      current.busy = false;
    }
  };
  container.oninput = event => {
    if (!active || event.target !== writingHelp?.input) return;
    const text = event.target.value;
    if (writingHelp.helper.needsHelp()) {
      container.querySelector('[data-draft-status]').textContent = 'Đang soạn yêu cầu trợ giúp.';
      return;
    }
    draft = text;
    const saved = recordAttempt(record, active.id, { draft });
    container.querySelector('[data-draft-status]').textContent = saved ?
      'Đã lưu bản nháp trên trình duyệt này.' : 'Trình duyệt chưa lưu được bản nháp.';
  };
  const linkedUnit = new URLSearchParams(location.hash.split('?')[1]).get('unit');
  if (linkedUnit) {
    const tile = [...container.querySelectorAll('[data-unit]')].find(button => button.dataset.unit === linkedUnit);
    tile?.click();
  }

  return () => {
    closeWritingHelp();
    container.onsubmit = null;
    container.oninput = null;
  };
}
