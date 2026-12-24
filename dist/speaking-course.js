import { escapeHtml as text } from './grammar.js';
import { markStudied } from './study-log.js';
import { openPractice } from './practice.js';
import { speakingCourse, speakingFormats, speakingLevels, speakingSources } from './speaking-course-data.js';
import { speakingClips } from './speaking-course-media.js';

const progressKey = 'speakroom-speaking-course';
const levels = Object.keys(speakingLevels);
const accentLabels = ['Anh–Mỹ', 'Anh–Anh', 'Anh–Mỹ', 'Anh–Anh'];

function savedLessons() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey) || '[]');
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

export function getSpeakingCourseProgress() {
  const learned = savedLessons();
  return { completed: speakingCourse.filter(lesson => learned.has(lesson.id)).length, total: speakingCourse.length };
}

function audioMarkup(lesson, index = 0) {
  const file = lesson.id + '-' + (index || 'prompt');
  if (!speakingClips.has(file)) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return '';
    return '<button type="button" class="spc-secondary" data-spc-speech="' + index + '" aria-pressed="false">Nghe bằng giọng thiết bị</button>';
  }
  const accent = lesson.format === 'pronunciation' ? accentLabels[0] : accentLabels[index];
  const label = index ? 'Mẫu ' + index + ' · ' + accent : 'Bài mẫu · ' + accent;
  return '<div class="spc-audio"><span>' + label + '</span><audio controls preload="none" aria-label="' + label +
    '" src="./voice/speaking-course/' + text(file) + '.mp3"></audio></div>';
}

function photoMarkup(photo) {
  if (!photo) return '';
  return '<figure class="spc-photo"><img src="./media/speaking/' + text(photo.file) + '" alt="' + text(photo.alt) +
    '"><figcaption><a href="' + text(photo.source) + '" target="_blank" rel="noopener noreferrer">' + text(photo.author) +
    '</a> · <a href="' + text(photo.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + text(photo.license) +
    '</a> · Ảnh thu nhỏ</figcaption></figure>';
}

function sourceMarkup(lesson) {
  const hasAudio = [0, 1, 2, 3].some(index => speakingClips.has(lesson.id + '-' + (index || 'prompt')));
  return '<details class="spc-section spc-sources"><summary>Nguồn tham khảo</summary><ul>' +
    [...lesson.sources, ...(hasAudio ? ['kokoro'] : [])].map(id => {
      const [name, url] = speakingSources[id];
      return '<li><a href="' + text(url) + '" target="_blank" rel="noopener noreferrer">' + text(name) + '</a></li>';
    }).join('') + '</ul></details>';
}

function modalMarkup(lesson, learned) {
  const format = speakingFormats[lesson.format];
  const heading = lesson.format === 'retell' ? 'Câu chuyện' : 'Đề bài';
  return '<header class="spc-dialog-header"><div><p>' + lesson.level + ' · ' + format + '</p>' +
    '<h2 id="spc-lesson-title">' + text(lesson.title) + '</h2></div>' +
    '<button type="button" data-spc-close aria-label="Đóng bài luyện">×</button></header>' +
    '<div class="spc-dialog-content"><p class="spc-goal">' + text(lesson.goal) + '</p>' +
    photoMarkup(lesson.photo) +
    '<section class="spc-section"><h3>' + heading + '</h3><p lang="en" data-translate data-translation="' + text(lesson.materialVi) +
    '">' + text(lesson.material) + '</p>' + audioMarkup(lesson) +
    '<label class="spc-speed">Tốc độ phát <select data-spc-speed><option value="0.75">0,75×</option><option value="0.9">0,9×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option></select></label>' +
    '<details><summary>Bản dịch tiếng Việt</summary><p>' + text(lesson.materialVi) + '</p></details></section>' +
    '<section class="spc-section"><h3>Lượt luyện của bạn</h3><ol>' +
    lesson.exercise.map(step => '<li>' + text(step) + '</li>').join('') +
    '</ol><button type="button" class="spc-secondary" data-spc-mic>Dùng mic để thu âm</button></section>' +
    '<details class="spc-section"><summary>Từ vựng và cấu trúc cần luyện</summary><dl>' +
    lesson.words.map(([word, meaning, example]) =>
      '<dt lang="en">' + text(word) + '</dt><dd>' + text(meaning) + '<p lang="en" data-translate>' + text(example) + '</p></dd>'
    ).join('') + '</dl><dl>' +
    lesson.structures.map(([pattern, meaning]) =>
      '<dt lang="en">' + text(pattern) + '</dt><dd>' + text(meaning) + '</dd>'
    ).join('') + '</dl></details>' +
    '<details class="spc-section"><summary>Ba cách diễn đạt tham khảo</summary><ol class="spc-models">' +
    lesson.models.map(([model, translation], index) =>
      '<li><p lang="en" data-translate data-translation="' + text(translation) + '">' + text(model) + '</p><p>' +
      text(translation) + '</p>' + audioMarkup(lesson, index + 1) + '</li>'
    ).join('') + '</ol></details>' +
    '<section class="spc-section"><h3>Tự kiểm tra sau khi nói</h3>' +
    lesson.checks.map(item => '<label class="spc-check"><input type="checkbox"> <span>' + text(item) + '</span></label>').join('') +
    '<button type="button" class="spc-primary" data-spc-done>' + (learned ? 'Xong' : 'Đánh dấu đã luyện') + '</button></section>' +
    sourceMarkup(lesson) + '</div>';
}

function microphoneLesson(lesson) {
  const [first, ...other] = lesson.models;
  return {
    id: 'speaking-course-' + lesson.id,
    title: lesson.title,
    icon: 'mic',
    level: ['A1', 'A2'].includes(lesson.level) ? 'beginner' : 'advanced',
    intro: 'Dùng Bắt đầu thu âm hoặc chọn Chỉ thu âm để nghe lại bài nói. ' + lesson.goal,
    role: 'người luyện nói',
    partner: 'Speakroom',
    minutes: lesson.level === 'A1' ? 3 : 5,
    turns: [{
      prompt: lesson.material,
      promptVi: lesson.materialVi,
      answer: first[0],
      answerVi: first[1],
      alternatives: other.map(([en, vi]) => ({ en, vi })),
      matches: [/\b[a-z]+(?:\W+[a-z]+){2}\b/i],
      react: 'Now listen for one thing you want to improve and give it another go.',
      reactVi: 'Nghe lại để chọn một điểm muốn cải thiện rồi thử nói thêm một lần.',
      hint: lesson.exercise[1],
    }],
  };
}

export function renderSpeakingCourse(container, requestedLevel) {
  if (!container) return () => {};
  const state = {
    level: levels.includes(requestedLevel) ? requestedLevel : 'A1',
    format: '',
  };
  const learned = savedLessons();
  let dialog;
  let microphoneDialog;
  let activeButton;

  const draw = () => {
    const currentLessons = speakingCourse.filter(lesson => lesson.level === state.level);
    const formats = new Set(currentLessons.map(lesson => lesson.format));
    const shown = currentLessons.filter(lesson => !state.format || state.format === lesson.format);
    container.innerHTML = '<section class="spc" aria-labelledby="spc-title"><header><h2 id="spc-title">Giáo trình luyện nói</h2>' +
      '<p>Nghe mẫu, nói theo nhiệm vụ và tự kiểm tra theo trình độ của bạn.</p></header>' +
      '<div class="spc-filters"><div class="spc-levels" role="group" aria-label="Trình độ luyện nói">' +
      levels.map(level => '<button type="button" data-spc-level="' + level + '" aria-pressed="' +
        (state.level === level) + '">' + level + '</button>').join('') +
      '</div><label>Dạng bài <select data-spc-format><option value="">Tất cả</option>' +
      Object.entries(speakingFormats).filter(([key]) => formats.has(key)).map(([key, label]) =>
        '<option value="' + key + '"' + (state.format === key ? ' selected' : '') + '>' + label + '</option>'
      ).join('') + '</select></label></div><p class="spc-level-note">' + speakingLevels[state.level] + '</p>' +
      '<div class="spc-grid">' + shown.map(lesson =>
        '<button type="button" class="spc-card" data-spc-id="' + lesson.id +
        '"><span>' + speakingFormats[lesson.format] + '</span><strong>' + text(lesson.title) + '</strong><small>' +
        text(lesson.goal) + '</small>' + (learned.has(lesson.id) ? '<em>Đã luyện</em>' : '') + '</button>'
      ).join('') + '</div></section>';
  };

  function openLesson(lesson, button) {
    activeButton = button;
    dialog = document.createElement('dialog');
    dialog.className = 'spc-dialog';
    dialog.setAttribute('aria-labelledby', 'spc-lesson-title');
    dialog.innerHTML = modalMarkup(lesson, learned.has(lesson.id));
    const focusClose = dialog.querySelector('[data-spc-close]');
    const players = Array.from(dialog.querySelectorAll('audio'));
    const keepOnePlayer = active => players.forEach(player => { if (player !== active) player.pause(); });
    let activeSpeech;
    function stopSpeech() {
      if (!activeSpeech) return;
      activeSpeech.button.setAttribute('aria-pressed', 'false');
      activeSpeech.button.textContent = 'Nghe bằng giọng thiết bị';
      activeSpeech = null;
      window.speechSynthesis.cancel();
    }
    dialog.addEventListener('play', event => {
      stopSpeech();
      keepOnePlayer(event.target);
    }, true);
    dialog.addEventListener('error', event => {
      if (event.target.tagName !== 'AUDIO') return;
      const holder = event.target.parentElement;
      if (holder.querySelector('[role="status"]')) return;
      const status = document.createElement('p');
      status.setAttribute('role', 'status');
      status.textContent = 'Chưa phát được mẫu âm thanh. Bạn có thể thử lại sau.';
      holder.append(status);
    }, true);
    const speed = dialog.querySelector('[data-spc-speed]');
    speed.parentElement.hidden = players.length === 0 && !dialog.querySelector('[data-spc-speech]');
    speed.addEventListener('change', event => {
      players.forEach(player => { player.playbackRate = Number(event.target.value); });
    });
    dialog.addEventListener('click', event => {
      const speechButton = event.target.closest('[data-spc-speech]');
      if (speechButton) {
        const toggleOff = activeSpeech?.button === speechButton;
        stopSpeech();
        if (toggleOff) return;
        keepOnePlayer();
        const index = Number(speechButton.dataset.spcSpeech);
        const utterance = new window.SpeechSynthesisUtterance(index ? lesson.models[index - 1][0] : lesson.material);
        utterance.lang = lesson.format === 'pronunciation' || index % 2 === 0 ? 'en-US' : 'en-GB';
        utterance.rate = Number(speed.value) * (lesson.level === 'A1' ? 0.9 : 1);
        const speech = { button: speechButton };
        activeSpeech = speech;
        speechButton.setAttribute('aria-pressed', 'true');
        speechButton.textContent = 'Dừng phát';
        utterance.onend = () => {
          if (activeSpeech === speech) stopSpeech();
        };
        utterance.onerror = () => {
          if (activeSpeech !== speech) return;
          stopSpeech();
          const status = document.createElement('p');
          status.setAttribute('role', 'status');
          status.textContent = 'Giọng đọc của thiết bị chưa phát được.';
          speechButton.after(status);
        };
        if (speechButton.nextElementSibling?.getAttribute('role') === 'status') speechButton.nextElementSibling.remove();
        try { window.speechSynthesis.speak(utterance); } catch { utterance.onerror(); }
        return;
      }
      if (event.target.closest('[data-spc-close]')) dialog.close();
      if (event.target.closest('[data-spc-mic]')) {
        stopSpeech();
        keepOnePlayer();
        openPractice(microphoneLesson(lesson), undefined, { mode: 'voice' });
        microphoneDialog = document.querySelector('.spr-dialog[open]');
      }
      if (event.target.closest('[data-spc-done]')) {
        learned.add(lesson.id);
        markStudied();
        try { localStorage.setItem(progressKey, JSON.stringify([...learned])); } catch {}
        dialog.close();
        draw();
        container.querySelector('[data-spc-id="' + lesson.id + '"]')?.focus();
      }
    });
    dialog.addEventListener('close', event => {
      stopSpeech();
      keepOnePlayer();
      event.currentTarget.remove();
      if (dialog === event.currentTarget) dialog = null;
      activeButton?.focus({ preventScroll: true });
    }, { once: true });
    document.body.append(dialog);
    dialog.showModal();
    focusClose.focus({ preventScroll: true });
  }

  draw();
  container.onclick = event => {
    const level = event.target.closest('[data-spc-level]');
    const button = event.target.closest('[data-spc-id]');
    if (level) {
      state.level = level.dataset.spcLevel;
      state.format = '';
      draw();
      container.querySelector('[data-spc-level="' + state.level + '"]')?.focus({ preventScroll: true });
    } else if (button) {
      const lesson = speakingCourse.find(item => item.id === button.dataset.spcId);
      if (lesson) openLesson(lesson, button);
    }
  };
  container.onchange = event => {
    if (!event.target.matches('[data-spc-format]')) return;
    state.format = event.target.value;
    draw();
    container.querySelector('[data-spc-format]')?.focus({ preventScroll: true });
  };
  return () => {
    if (microphoneDialog?.open) microphoneDialog.close();
    if (dialog?.open) dialog.close();
    container.onclick = null;
    container.onchange = null;
  };
}
