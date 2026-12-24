import { lessons, speakingDrills } from './dialogue-catalog.js';
import { renderListening } from './listening.js';
import { getListeningCourseProgress } from './listening-course.js';
import { escapeHtml, getGrammarProgress, renderGrammar } from './grammar.js';
import { getGrammarExamProgress, renderGrammarExam } from './grammar-exam.js';
import { openPractice } from './practice.js';
import { renderLiveTutor } from './live-tutor.js';
import { chatLessons } from './dialogue-chat-catalog.js';
import { getSpeakingCourseProgress, renderSpeakingCourse } from './speaking-course.js';
import { getVocabularyProgress, renderVocabulary } from './vocabulary-course.js';
import { cefrLevels, getLiteracyProgress, renderCourse, renderLiteracy, renderSources } from './learning-course.js';
import { getReviewProgress, renderReview } from './review.js';
import { exportProgress, importProgress, localDate } from './study-log.js';
import { enableAnswerKeys } from './answer-keys.js';

const voiceItems = [...lessons, ...speakingDrills];

const icons = {
  brand: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" fill="currentColor" stroke="none"/><path d="M8 11h.01m4 0h.01m4 0h.01" stroke="#193b2e" stroke-width="2.2"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3H4l1.6-4.1A8.2 8.2 0 0 1 4 11.5a8.5 8.5 0 0 1 17 0Z"/><path d="M8.5 11.5h7"/>',
  mic: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6"/>',
  headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14h3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2v-4Zm18 0h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1a2 2 0 0 0 2-2v-4Z"/>',
  chart: '<path d="M4 4v15a1 1 0 0 0 1 1h15M9 16v-4m5 4V9m5 7V5"/>',
  clipboard: '<path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><rect x="8" y="2" width="8" height="5" rx="1.5"/><path d="m8 14 2.5 2.5L16 11"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2.2 5.2-5.2 2.2 2.2-5.2 5.2-2.2Z"/>',
  sparkle: '<path d="M12 2.5a10 10 0 0 0 9.5 9.5 10 10 0 0 0-9.5 9.5A10 10 0 0 0 2.5 12 10 10 0 0 0 12 2.5Z"/>',
  flame: '<path d="M12 22c-4.4 0-7-2.9-7-6.3 0-3 1.7-4.9 3.2-6.7.1 2.3 1.3 3.1 1.3 3.1C12.8 8.8 13.6 5 13 2c4 3 6 7.3 6 11.2C19 18.3 16.2 22 12 22Z"/><path d="M9.3 19.4c-.2-1.8.5-2.6 2.7-4.8 1.8 1.1 2.7 3.1 2.7 4.8"/>',
  replay: '<path d="M3 12a9 9 0 1 1 3 6.7M3 5v7h7"/>',
  arrow: '<path d="M4.5 12h14m-5-5 5 5-5 5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  hand: '<path d="m7 12-2-2a1.5 1.5 0 0 0-2.2 2l4.1 6a5 5 0 0 0 4.3 2.5h1.2a6 6 0 0 0 6-6v-4a1.4 1.4 0 0 0-2.8 0V7a1.4 1.4 0 0 0-2.8 0V5a1.4 1.4 0 0 0-2.8 0v7V7.5a1.5 1.5 0 0 0-3 0V12Z"/><path d="M20 5a6 6 0 0 1 2 4M2 5l2-2"/>',
  coffee: '<path d="M4 9h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9Zm13 1h2a2.5 2.5 0 0 1 0 5h-2M3 22h16M8 5V2m5 3V2"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/>',
  bag: '<path d="M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m2 2a5 5 0 0 1 3 5v2"/>',
  plane: '<path d="M22 2 9.5 14.5M22 2l-8 20-4.5-7.5L2 10l20-8Z"/>',
  phone: '<path d="M8 4 6 2 3 5c-2 2 1 8 4.5 11.5S17 23 19 21l3-3-2-2-4-2-2 2c-3-1.5-4.5-3-6-6l2-2-2-4Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m5 6a24 24 0 0 1-18 0m9 0v3"/>',
  presentation: '<path d="M3 3h18M5 3v12h14V3m-7 12v6m-4 0 4-3 4 3M8 11l2-2 2 1 3-4"/>',
  book: '<path d="M12 6c-2-2-5-3-9-2v15c4-1 7 0 9 2 2-2 5-3 9-2V4c-4-1-7 0-9 2Zm0 0v15"/>'
};

function icon(name, size = 20) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">' + (icons[name] || icons.chat) + '</svg>';
}
window.icon = icon;
for (const element of document.querySelectorAll('[data-icon]')) {
  element.innerHTML = icon(element.dataset.icon, element.dataset.icon === 'brand' ? 26 : 19);
}

const main = document.getElementById('main');
const storageKey = 'speakroom-progress-v1';
const views = ['course', 'chat', 'voice', 'tutor', 'listen', 'read', 'write', 'vocabulary', 'grammar', 'exam', 'review', 'progress', 'sources'];
const levels = {chat: 'A1', voice: 'beginner'};
const tracks = {chat: 'everyday', voice: 'everyday'};
let speakingView = 'dialogue';
let visibleDrills = 12;
const swatches = ['peach', 'yellow', 'blue', 'green', 'violet', 'pink'];
let cleanupView;
let progress = { completed: {}, days: [], history: [] };

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.completed && Array.isArray(saved.days)) progress = saved;
} catch {
  // Practice remains available when browser storage is disabled.
}
if (!Array.isArray(progress.history)) progress.history = [];

function streak() {
  const days = new Set(progress.days);
  const day = new Date();
  if (!days.has(localDate(day))) day.setDate(day.getDate() - 1);
  let count = 0;
  while (days.has(localDate(day))) {
    count += 1;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

function updateStreak() {
  document.getElementById('streak-label').textContent = streak() + ' ngày liên tiếp';
}

function updateReviewBadge() {
  const { due } = getReviewProgress();
  const badge = document.querySelector('[data-review-badge]');
  badge.hidden = !due;
  badge.textContent = due > 99 ? '99+' : due;
  badge.setAttribute('aria-label', due + ' thẻ đến hạn');
}

function recordStudyDay() {
  if (!progress.days.includes(localDate())) {
    progress.days.push(localDate());
    try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch {}
  }
  updateStreak();
  updateReviewBadge();
}

function complete(lesson, mode, result) {
  progress.completed[mode + ':' + lesson.id] = localDate();
  if (!progress.days.includes(localDate())) progress.days.push(localDate());
  progress.history.unshift({ id: lesson.id, mode, date: localDate(), firstPass: result.firstPass, turns: result.turns, rate: result.rate, score: result.score });
  progress.history = progress.history.slice(0, 60);
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch {}
  updateStreak();
  const shortcut = main.querySelector('.hero-button');
  if (shortcut) shortcut.dataset.lesson = nextPracticeLesson(mode).id;
  const card = document.querySelector('.lesson-card[data-lesson="' + lesson.id + '"]');
  if (card && !card.querySelector('.card-complete')) {
    card.querySelector('.card-meta').insertAdjacentHTML('beforeend', '<span class="card-complete">' + icon('check', 14) + ' Đã học</span>');
  }
}

function nextPracticeLesson(mode) {
  const items = mode === 'chat' ? chatLessons : speakingView === 'drills' ? speakingDrills : lessons;
  const starters = items.filter(lesson => (mode === 'chat' ? lesson.cefr === levels.chat : lesson.level === 'beginner') && belongsToTrack(lesson, mode));
  if (!starters.length) return items.find(lesson => belongsToTrack(lesson, mode)) || items[0];
  return starters.find(lesson => !progress.completed[mode + ':' + lesson.id]) || starters[0];
}

function belongsToTrack(lesson, mode) {
  return (lesson.track || 'everyday') === tracks[mode];
}

function cardMarkup(lesson, index, mode) {
  const done = progress.completed[mode + ':' + lesson.id];
  return '<button class="lesson-card" type="button" data-lesson="' + lesson.id + '">' +
    '<span class="tile-icon ' + swatches[index % swatches.length] + '">' + icon(lesson.icon, 25) + '</span>' +
    '<span class="card-action">' + icon('arrow', 20) + '</span>' +
    '<span class="card-title">' + escapeHtml(lesson.label || lesson.title) + '</span>' +
    '<span class="card-subtitle"' + (lesson.sourceLessonId ? ' lang="en"' : '') + '>' + escapeHtml(lesson.subtitle) + '</span>' +
    '<span class="card-meta">' + icon('clock', 15) + ' ' + lesson.minutes + ' phút' +
    (done ? '<span class="card-complete">' + icon('check', 14) + ' Đã học</span>' : '') + '</span></button>';
}

function updateTopics(mode) {
  for (const button of main.querySelectorAll('[data-level]')) {
    button.setAttribute('aria-pressed', String(button.dataset.level === levels[mode]));
  }
  for (const button of main.querySelectorAll('[data-track]')) {
    button.setAttribute('aria-pressed', String(button.dataset.track === tracks[mode]));
  }
  const drilling = mode === 'voice' && speakingView === 'drills';
  for (const button of main.querySelectorAll('[data-speaking-view]')) {
    button.setAttribute('aria-pressed', String(button.dataset.speakingView === speakingView));
  }
  const pool = mode === 'chat' ? chatLessons : drilling ? speakingDrills : lessons;
  const options = pool.filter(lesson => (mode === 'chat' ? lesson.cefr : lesson.level) === levels[mode] && belongsToTrack(lesson, mode));
  main.querySelector('.lesson-count').textContent = options.length + (drilling ? ' bài luyện ngắn' : ' tình huống');
  main.querySelector('#topics-title').textContent = drilling ? 'Chọn câu để luyện' : 'Chọn tình huống';
  main.querySelector('.topic-description').textContent = drilling
    ? 'Nghe một câu trong tình huống thực tế rồi đáp lại bằng tiếng Anh.' : tracks[mode] === 'hospitality'
    ? 'Nhập vai nhân viên để đón khách mới, phục vụ tại bàn và hỗ trợ khách lưu trú dài ngày.'
    : 'Chọn một chủ đề gần gũi và thử nhập vai.';
  main.querySelector('.hero-button').dataset.lesson = nextPracticeLesson(mode).id;
  const shown = drilling ? options.slice(0, visibleDrills) : options;
  main.querySelector('.lesson-grid').innerHTML = shown.length ? shown.map((lesson, index) => cardMarkup(lesson, index, mode)).join('') :
    '<p class="topic-description">Chọn nhóm tình huống khác hoặc một trình độ gần với ' + levels[mode] + '.</p>';
  const more = main.querySelector('[data-drills-more]');
  more.hidden = !drilling || shown.length >= options.length;
}

function start(id, mode) {
  const lesson = (mode === 'chat' ? chatLessons : voiceItems).find(item => item.id === id);
  if (!lesson) return;
  const pool = mode === 'chat' ? chatLessons : lesson.sourceLessonId ? speakingDrills : lessons;
  const next = pool.find(item => item !== lesson && (mode === 'chat' ? item.cefr === lesson.cefr : item.level === lesson.level) &&
    (item.track || 'everyday') === (lesson.track || 'everyday') && !progress.completed[mode + ':' + item.id]);
  openPractice(lesson, (_item, result) => complete(lesson, mode, result), { mode, nextTitle: next?.title });
}

function renderPractice(mode, requestedLevel) {
  const voice = mode === 'voice';
  if (!voice && cefrLevels.includes(requestedLevel)) {
    levels.chat = requestedLevel;
    tracks.chat = 'everyday';
  }
  const next = nextPracticeLesson(mode);
  main.innerHTML = '<section class="welcome"><h1>' + (voice ? 'Luyện nói tiếng Anh' : 'Hôm nay nói gì?') + '</h1><p>' +
    (voice ? 'Nghe bạn đối thoại và trả lời bằng giọng của bạn.' : 'Luyện giao tiếp tiếng Anh qua những tình huống bạn gặp mỗi ngày.') + '</p></section>' +
    '<section class="hero" aria-labelledby="hero-title">' +
    '<div class="hero-art" aria-hidden="true"><img src="./conversation.webp" alt="" fetchpriority="high"></div>' +
    '<div class="hero-content"><span class="hero-label">' + icon(voice ? 'mic' : 'chat', 15) + ' ' + (voice ? 'ĐỐI ĐÁP BẰNG GIỌNG NÓI' : 'HỘI THOẠI 1:1') + '</span>' +
    '<h2 id="hero-title">' + (voice ? 'Tới lượt bạn <em>lên tiếng.</em>' : 'Luyện nói từ<br><em>câu đầu tiên.</em>') + '</h2>' +
    '<p>' + (voice ? 'Nghe một câu, đáp một câu. Bạn có thể nghe lại bất cứ lúc nào.' : 'Bắt nhịp với những câu đơn giản, rồi thử trả lời theo cách của bạn.') + '</p>' +
    '<button type="button" class="hero-button" data-lesson="' + next.id + '">' +
    (voice ? 'Bắt đầu luyện nói' : 'Bắt đầu luyện chat') + icon('arrow', 19) + '</button></div></section>' +
    (voice ? '<div data-speaking-course></div>' : '') +
    '<section class="topics" aria-labelledby="topics-title"><div class="topics-header"><div><div class="section-title"><h2 id="topics-title">Chọn tình huống</h2><span class="lesson-count"></span></div>' +
    '<p class="topic-description"></p></div>' +
    '<div class="segmented practice-levels" role="group" aria-label="Trình độ">' + (voice ?
      '<button type="button" data-level="beginner">Cơ bản</button><button type="button" data-level="advanced">Nâng cao</button>' :
      cefrLevels.map(level => '<button type="button" data-level="' + level + '">' + level + '</button>').join('')) + '</div></div>' +
    (voice ? '<div class="speaking-tools"><div class="segmented" role="group" aria-label="Dạng bài nói"><button type="button" data-speaking-view="dialogue">Hội thoại 1:1</button><button type="button" data-speaking-view="drills">Luyện từng câu</button></div><span>' + speakingDrills.length + ' bài luyện nói ngắn</span></div>' : '') +
    '<div class="track-selector" role="group" aria-label="Nhóm tình huống">' +
    '<button type="button" data-track="everyday">' + icon('chat', 16) + ' Giao tiếp hằng ngày</button>' +
    '<button type="button" data-track="hospitality">' + icon('briefcase', 16) + ' Nhà hàng &amp; khách sạn</button></div>' +
    '<div class="lesson-grid"></div><button class="drill-more" type="button" data-drills-more hidden>Xem thêm bài luyện</button></section>';
  updateTopics(mode);
  main.onclick = event => {
    const levelButton = event.target.closest('[data-level]');
    const trackButton = event.target.closest('[data-track]');
    const speakingButton = event.target.closest('[data-speaking-view]');
    const lessonButton = event.target.closest('[data-lesson]');
    if (levelButton) levels[mode] = levelButton.dataset.level;
    if (trackButton) tracks[mode] = trackButton.dataset.track;
    if (speakingButton) speakingView = speakingButton.dataset.speakingView;
    if (levelButton || trackButton || speakingButton) {
      visibleDrills = 12;
      updateTopics(mode);
    }
    if (event.target.closest('[data-drills-more]')) {
      const previous = visibleDrills;
      visibleDrills += 12;
      updateTopics(mode);
      main.querySelectorAll('.lesson-card')[previous]?.focus({ preventScroll: true });
    }
    if (lessonButton) start(lessonButton.dataset.lesson, mode);
  };
  if (voice) return renderSpeakingCourse(main.querySelector('[data-speaking-course]'), requestedLevel);
}

function renderProgress() {
  const modes = [{id: 'chat', label: 'Luyện chat', icon: 'chat'}, {id: 'voice', label: 'Luyện nói', icon: 'mic'}];
  const completedKeys = Object.keys(progress.completed);
  const total = completedKeys.filter(key => !key.startsWith('voice:drill-')).length;
  const practicedDrills = completedKeys.length - total;
  const speaking = getSpeakingCourseProgress();
  const { reading, writing } = getLiteracyProgress();
  const completed = ({ completed, total }, label) => completed + '/' + total + ' ' + label;
  const review = getReviewProgress();
  const courses = [
    ['review', 'Ôn tập', 'replay', review.due + ' thẻ đến hạn, ' + review.mastered + '/' + review.total + ' thẻ đã thuộc'],
    ['listen', 'Luyện nghe', 'headphones', completed(getListeningCourseProgress(), 'bài đã nộp')],
    ['read', 'Luyện đọc', 'book', completed(reading, 'bài đọc hiểu đã nộp')],
    ['write', 'Luyện viết', 'clipboard', completed(writing, 'bài đã đối chiếu bài mẫu')],
    ['vocabulary', 'Từ vựng', 'book', completed(getVocabularyProgress(), 'chủ đề đã luyện')],
    ['grammar', 'Ngữ pháp', 'book', completed(getGrammarProgress(), 'chủ điểm đã hoàn thành')],
    ['exam', 'Thi ngữ pháp', 'clipboard', getGrammarExamProgress() + ' kết quả gần đây đã lưu'],
  ];
  main.innerHTML = '<section class="welcome"><h1>Tiến độ của bạn</h1><p>Xem lại các bài đã luyện trên trình duyệt này.</p></section>' +
    '<div class="progress-grid">' +
    '<div class="progress-stat"><span class="tile-icon yellow">' + icon('flame', 25) + '</span><strong>' + streak() + '</strong><span>Ngày học liên tiếp</span></div>' +
    '<div class="progress-stat"><span class="tile-icon green">' + icon('check', 25) + '</span><strong>' + total + '</strong><span>Bài hội thoại hoàn thành</span></div>' +
    '</div>' +
    '<div class="progress-lists">' + modes.map(mode => {
      const done = (mode.id === 'chat' ? chatLessons : lessons).filter(lesson => progress.completed[mode.id + ':' + lesson.id]);
      return '<section class="progress-list"><h2>' + icon(mode.icon, 22) + ' ' + mode.label + '</h2>' +
        (done.length ? '<ul>' + done.map(lesson => '<li>' + icon('check', 16) + ' ' + escapeHtml(lesson.title) + '</li>').join('') + '</ul>' : '<p>Bạn chưa hoàn thành bài hội thoại nào.</p>') +
        (mode.id === 'voice' ? '<p>' + practicedDrills + ' bài nói ngắn đã hoàn thành.</p><p>' +
          completed(speaking, 'bài nói theo lộ trình đã luyện') + '</p>' : '') +
        '<a href="#' + mode.id + '">Mở khu luyện tập ' + icon('arrow', 17) + '</a></section>';
    }).join('') + courses.map(([id, label, glyph, summary]) =>
      '<section class="progress-list"><h2>' + icon(glyph, 22) + ' ' + label + '</h2><p>' + summary + '</p>' +
      '<a href="#' + id + '">Mở ' + label.toLowerCase() + ' ' + icon('arrow', 17) + '</a></section>'
    ).join('') + '</div>' +
    '<section class="progress-list progress-history"><h2>Lịch sử luyện tập</h2>' +
    (progress.history.length ? '<ul>' + progress.history.slice(0, 8).map(item => {
      const lesson = (item.mode === 'chat' ? chatLessons : voiceItems).find(entry => entry.id === item.id);
      const mode = item.mode === 'voice' ? 'Luyện nói' : 'Luyện chat';
      return '<li><strong>' + escapeHtml(lesson?.title || mode) + '</strong><span>' + mode + ' · ' + escapeHtml(item.date) + '</span>' +
        '<span>Khớp ý lần đầu ' + escapeHtml(item.firstPass) + '/' + escapeHtml(item.turns) + ' (' + escapeHtml(item.rate) + '%)' +
        (item.mode === 'voice' && Number.isInteger(item.score) ? ' · AI ' + item.score + '/100' : '') + '</span></li>';
    }).join('') + '</ul>' : '<p>Kết quả sẽ xuất hiện sau khi bạn hoàn thành bài luyện.</p>') + '</section>' +
    '<section class="progress-list"><h2>Sao lưu tiến độ</h2><p>Tiến độ nằm trong trình duyệt này. Tải tệp về để giữ lại hoặc chuyển sang máy khác. Khi khôi phục, dữ liệu trong tệp thay cho dữ liệu cùng loại đang có.</p>' +
    '<div class="backup-actions"><button type="button" class="course-button" data-backup-save>Tải bản sao lưu</button>' +
    '<label class="course-button course-light">Khôi phục từ tệp<input type="file" accept="application/json,.json" data-backup-file></label></div>' +
    '<p role="status" data-backup-status></p></section>';
  main.onclick = event => {
    if (!event.target.closest('[data-backup-save]')) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }));
    link.download = 'speakroom-progress-' + localDate() + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    main.querySelector('[data-backup-status]').textContent = 'Đã tạo tệp sao lưu.';
  };
  main.querySelector('[data-backup-file]').onchange = async event => {
    const file = event.target.files[0];
    if (!file) return;
    const status = main.querySelector('[data-backup-status]');
    if (!confirm('Khôi phục sẽ thay tiến độ hiện tại bằng dữ liệu trong tệp. Tiếp tục?')) {
      event.target.value = '';
      return;
    }
    try {
      importProgress(await file.text());
      location.reload();
    } catch {
      status.textContent = 'Tệp này không phải bản sao lưu Speakroom hợp lệ.';
    }
  };
}

function route(scroll = false) {
  const [requested, query] = location.hash.slice(1).split('?');
  const requestedLevel = new URLSearchParams(query).get('level');
  if (requested === 'main') return;
  const view = views.includes(requested) ? requested : 'chat';
  if (typeof cleanupView === 'function') cleanupView();
  cleanupView = null;
  for (const link of document.querySelectorAll('[data-view]')) {
    if (link.dataset.view === view || (link.dataset.view === 'course' && ['read', 'write', 'sources'].includes(view))) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  main.onclick = null;
  if (view === 'course') cleanupView = renderCourse(main, requestedLevel);
  else if (view === 'listen') cleanupView = renderListening(main, requestedLevel);
  else if (view === 'tutor') cleanupView = renderLiveTutor(main);
  else if (view === 'grammar') cleanupView = renderGrammar(main, requestedLevel);
  else if (view === 'exam') cleanupView = renderGrammarExam(main, requestedLevel);
  else if (view === 'read' || view === 'write') cleanupView = renderLiteracy(main, view, requestedLevel);
  else if (view === 'vocabulary') cleanupView = renderVocabulary(main, requestedLevel);
  else if (view === 'sources') cleanupView = renderSources(main, requestedLevel);
  else if (view === 'review') cleanupView = renderReview(main);
  else if (view === 'progress') renderProgress();
  else cleanupView = renderPractice(view, requestedLevel);
  updateReviewBadge();
  if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
}

enableAnswerKeys();
window.addEventListener('speakroom:studied', recordStudyDay);
updateStreak();
updateReviewBadge();
route();
window.addEventListener('hashchange', () => route(true));

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
