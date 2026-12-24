import { escapeHtml } from './grammar.js';
import { dueReviews, gradeReview, markStudied, masteredBox, readReview, removeReview, sameAnswer, speakEnglish } from './study-log.js';

const sessionSize = 20;

export function getReviewProgress() {
  const items = readReview();
  return { due: dueReviews().length, total: items.length, mastered: items.filter(item => item.box >= masteredBox).length };
}

export function renderReview(container) {
  let queue = [];
  let current = null;
  let answer = null;
  let done = 0;

  function overview(focus) {
    current = null;
    const { due, total, mastered } = getReviewProgress();
    const mistakes = readReview().filter(item => item.kind === 'mistake');
    container.innerHTML = `<section class="welcome"><h1>Ôn tập</h1>
      <p>Gặp lại đúng lỗi bạn đã mắc và từ bạn đã học, vào lúc sắp quên.</p></section>
      <div class="review-stats">
        <p><strong>${due}</strong> thẻ đến hạn</p><p><strong>${total}</strong> thẻ đang học</p><p><strong>${mastered}</strong> thẻ đã thuộc</p>
      </div>
      <section class="course-paper review-start">
        ${due ? `<h2>${done ? 'Còn thẻ đến hạn' : 'Sẵn sàng ôn'}</h2><p>Mỗi lượt tối đa ${sessionSize} thẻ. Thẻ nhớ được sẽ quay lại sau 1, 3, 7, 16, 35 rồi 70 ngày.</p>
          <button type="button" class="course-button" data-review-start>Ôn ${Math.min(due, sessionSize)} thẻ</button>`
        : total ? `<h2>Hôm nay xong rồi</h2><p>${done ? 'Bạn vừa ôn ' + done + ' thẻ. ' : ''}Thẻ tiếp theo sẽ xuất hiện khi đến hạn.</p><a class="course-button" href="#tutor">Trò chuyện với Gia sư AI</a>`
        : `<h2>Chưa có thẻ nào</h2><p>Lỗi AI sửa cho bạn trong Luyện chat, Luyện nói, Gia sư và Luyện viết sẽ tự vào đây. Bạn cũng có thể thêm từ trong mỗi bài Từ vựng.</p>
          <div class="course-actions"><a class="course-button" href="#chat">Luyện chat</a><a class="course-button course-light" href="#vocabulary">Mở từ vựng</a></div>`}
      </section>
      ${mistakes.length ? `<section class="course-paper review-notebook"><h2>Sổ lỗi của bạn (${mistakes.length})</h2><ul>${mistakes.slice(0, 60).map(item => `<li>
        <p lang="en"><del>${escapeHtml(item.front)}</del></p><p lang="en"><strong>${escapeHtml(item.back)}</strong></p>
        ${item.note ? `<p>${escapeHtml(item.note)}</p>` : ''}
        <p class="review-meta">${item.times > 1 ? 'Đã gặp ' + item.times + ' lần · ' : ''}Ôn lại ${escapeHtml(item.due)}
          <button type="button" class="course-back" data-review-remove="${escapeHtml(item.id)}">Bỏ khỏi sổ</button></p></li>`).join('')}</ul></section>` : ''}`;
    if (focus) {
      const heading = container.querySelector('.review-start h2, .review-notebook h2');
      heading.tabIndex = -1;
      heading.focus();
    }
  }

  function card() {
    current = queue[0];
    if (!current) {
      overview(true);
      return;
    }
    const mistake = current.kind === 'mistake';
    const shown = answer !== null;
    const matched = shown && sameAnswer(answer, current.back);
    container.innerHTML = `<section class="welcome"><p><button type="button" class="course-back" data-review-stop>Dừng ôn</button></p><h1>Ôn tập</h1><p>Còn ${queue.length} thẻ trong lượt này</p></section>
      <form class="course-paper course-exercise review-card" data-review-form>
        <p class="course-kicker">${mistake ? 'Sửa lại câu này cho đúng' : 'Nói ý này bằng tiếng Anh'}</p>
        <p class="review-front" ${mistake ? 'lang="en"' : ''}>${escapeHtml(current.front)}</p>
        ${shown ? `<div class="review-answer" role="status">
            ${answer.trim() ? `<p>${matched ? 'Khớp với đáp án.' : 'Bạn viết: <span lang="en">' + escapeHtml(answer) + '</span>'}</p>` : ''}
            <p class="review-back" lang="en">${escapeHtml(current.back)}</p>
            <p>${escapeHtml(current.note || '')}</p>
            ${current.example ? `<p lang="en">${escapeHtml(current.example)}</p><p class="review-meta">${escapeHtml(current.exampleVi)}</p>` : ''}
            <button type="button" class="course-button course-light" data-review-speak>Nghe</button>
          </div>
          <div class="course-actions"><button type="button" class="course-button course-light" data-review-grade="no">Chưa nhớ</button>
            <button type="button" class="course-button" data-review-grade="yes">Đã nhớ</button></div>`
        : `<label class="course-writing-label" for="review-input">Câu trả lời của bạn</label>
          <textarea id="review-input" rows="2" lang="en" autocomplete="off" data-enter-submit enterkeyhint="done"></textarea>
          <button type="submit" class="course-button">Xem đáp án</button>`}
      </form>`;
    (shown ? container.querySelector(`[data-review-grade="${matched || !answer.trim() ? 'yes' : 'no'}"]`) : container.querySelector('textarea')).focus();
  }

  container.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-review-start')) {
      queue = dueReviews().slice(0, sessionSize);
      answer = null;
      done = 0;
      card();
    } else if (button.hasAttribute('data-review-stop')) {
      overview(true);
    } else if (button.hasAttribute('data-review-speak')) {
      if (!speakEnglish(current.back)) button.textContent = 'Thiết bị chưa có giọng đọc';
    } else if (button.dataset.reviewGrade) {
      const remembered = button.dataset.reviewGrade === 'yes';
      gradeReview(current.id, remembered);
      queue.shift();
      // A forgotten card comes back at the end of this session.
      if (remembered) done += 1;
      else queue.push(current);
      answer = null;
      markStudied();
      card();
    } else if (button.dataset.reviewRemove) {
      removeReview(button.dataset.reviewRemove);
      overview(true);
    }
  };
  container.onsubmit = event => {
    if (!event.target.matches('[data-review-form]')) return;
    event.preventDefault();
    if (answer !== null) return;
    answer = event.target.querySelector('textarea').value;
    card();
  };
  overview(false);
  return () => {
    globalThis.speechSynthesis?.cancel();
    container.onsubmit = null;
  };
}
