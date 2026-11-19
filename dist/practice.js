import { voiceClips } from './voice-clips.js';
import { gradeOpenAnswer, learningAIStatus } from './learning-ai.js';

export const openPractice = (() => {
  const icons = {
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    send: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
    sound: '<path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
    bulb: '<path d="M9 18h6m-5 4h4m-5-7v-1a5 5 0 1 1 6 0v1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4a8.5 8.5 0 1 1 15.5-4.5Z"/><path d="M9 10h7m-7 4h4"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    edit: '<path d="M12 20h9m-16 0 1-5L17 4a2 2 0 0 1 3 3L9 18l-4 2Zm10-14 3 3"/>',
    mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    replay: '<path d="M3 12a9 9 0 1 1 3 6.7M3 5v7h7"/>',
  };

  function icon(name, size = 18) {
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  function action(name, label, glyph, attributes = '') {
    return `<button type="button" class="spr-action" data-action="${name}" ${attributes}>${icon(glyph)}<span>${label}</span></button>`;
  }

  function translationAttributes(lesson, turnIndex, field, translation) {
    const source = lesson.sourceLessonId || lesson.id;
    const index = lesson.sourceTurnIndex ?? turnIndex;
    return `lang="en" data-translate data-lesson-id="${escapeHtml(source)}" data-turn-index="${index}" data-field="${field}" data-translation="${escapeHtml(translation)}"`;
  }

  function examples(turn) {
    return [{ en: turn.answer, vi: turn.answerVi }, ...(turn.alternatives || [])];
  }

  function normalizeReply(text) {
    return text.normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim();
  }

  function feedbackFor(response, turn, turnIndex) {
    const normalized = response.normalize('NFKC').replace(/[‘’]/g, "'");
    if (/^(?:(?:pardon(?: me)?|sorry)[,. ]*)?(?:(?:could|can|would) you )?(?:say (?:that|it) again|repeat(?: that| the question)?|come again|one more time)(?:,? please)?[.!?]*$/i.test(normalized)
        || /^(?:pardon(?: me)?|what)[!?]$/i.test(normalized)) {
      return { aside: true, repeat: true, en: 'Sure, let me say that again.', vi: 'Được chứ, để mình nhắc lại nhé.' };
    }
    const variant = turn.reactions?.find(({ match }) => match.test(normalized));
    const matched = Boolean(variant) || turn.matches.some(pattern => pattern.test(normalized)) ||
      examples(turn).some(example => normalizeReply(example.en) === normalizeReply(normalized));
    if (matched) {
      return {
        matched,
        en: variant?.en || turn.react || 'Got it! Thanks for telling me.',
        vi: variant?.vi || turn.reactVi || 'Mình hiểu rồi! Cảm ơn bạn đã chia sẻ.',
      };
    }
    if (/^(?:thanks(?: a lot| so much)?|thank you(?:(?: so| very) much)?)\b[.! ]*$/i.test(normalized)) {
      return { aside: true, en: 'Anytime! Shall we give that question a go?', vi: 'Có gì đâu! Mình thử trả lời câu hỏi đó nhé?' };
    }
    if (/^(?:hi|hello|hey)(?: there)?[.! ]*$/i.test(normalized)) {
      return { aside: true, en: 'Hey there! Want to try that question?', vi: 'Chào bạn! Mình thử trả lời câu hỏi đó nhé?' };
    }
    const reactions = [
      ['Well, that was a plot twist! Want to try that question again?', 'Ồ, bất ngờ ghê! Bạn thử trả lời câu hỏi đó lần nữa nhé?'],
      ["I might've missed what you meant. Can you put it another way?", 'Có lẽ mình chưa hiểu ý bạn. Bạn thử nói theo cách khác nhé?'],
      ["Hang on, I think we took a little detour! Let's try that one again.", 'Khoan, hình như mình đi chệch đề một chút rồi! Thử lại câu đó nhé.'],
    ];
    const [en, vi] = reactions[turnIndex % reactions.length];
    return {
      matched,
      en,
      vi,
      hint: turn.hint,
    };
  }

  function open(lesson, onComplete, options = {}) {
    const previousDialog = document.querySelector('.spr-dialog[open]');
    if (previousDialog) previousDialog.close();

    const voiceMode = options.mode === 'voice';
    const mode = voiceMode ? 'voice' : 'chat';
    const trigger = document.activeElement;
    const turns = lesson.turns;
    const partnerName = lesson.partner.split('·')[0].trim();
    const partnerInitial = escapeHtml(partnerName.charAt(0).toUpperCase());
    const lessonIcon = window.icon?.(lesson.icon, 26) || icon('chat', 26);
    const dialog = document.createElement('dialog');
    dialog.className = voiceMode ? 'spr-dialog spr-voice-mode' : 'spr-dialog';
    dialog.setAttribute('aria-labelledby', 'spr-title');
    dialog.innerHTML = `
      <div class="spr-shell">
        <header class="spr-header">
          <div class="spr-header-icon">${icon(voiceMode ? 'mic' : 'chat', 20)}</div>
          <div class="spr-header-text">
            <span>${voiceMode ? 'Luyện nói 1:1' : 'Nhắn tin 1:1'}</span>
            <h2 id="spr-title">${escapeHtml(lesson.title)}</h2>
          </div>
          <button type="button" class="spr-icon-button spr-close" data-action="close" aria-label="Đóng bài luyện" title="Đóng bài luyện">${icon('close', 21)}</button>
        </header>
        <div class="spr-layout">
          <aside class="spr-sidebar" aria-label="Thông tin bài luyện">
            <div class="spr-lesson-icon">${lessonIcon}</div>
            <span class="spr-level">${lesson.level === 'advanced' ? 'Nâng cao' : 'Cơ bản'}</span>
            <p class="spr-intro">${escapeHtml(lesson.intro)}</p>
            <div class="spr-roles">
              <div>${icon('user', 16)}<span>Bạn là <strong>${escapeHtml(lesson.role)}</strong></span></div>
              <div>${icon('clock', 16)}<span>${escapeHtml(lesson.minutes)} phút luyện tập</span></div>
            </div>
            <div class="spr-sidebar-progress">
              <div><span>Tiến độ bài luyện</span><strong data-count>0/${turns.length}</strong></div>
              <progress max="${turns.length}" value="0" aria-label="Tiến độ bài luyện"></progress>
            </div>
          </aside>
          <section class="spr-conversation" aria-label="Hội thoại">
            <header class="spr-conversation-header">
              <div class="spr-avatar" aria-hidden="true">${partnerInitial}</div>
              <div class="spr-partner">
                <strong>${escapeHtml(lesson.partner)}</strong>
                <span>Bạn hội thoại · Giọng Anh–Mỹ</span>
              </div>
              <label class="spr-speed"><span>Tốc độ</span><select aria-label="Tốc độ đọc"><option value="0.75">0,75×</option><option value="0.9">0,9×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option></select></label>
              <span class="spr-turn-count"></span>
            </header>
            <div class="spr-scroll" tabindex="0" aria-label="Nội dung hội thoại">
              <div class="spr-feed" role="log" aria-label="Lượt trao đổi">
                <p class="spr-mobile-intro">${escapeHtml(lesson.intro)}</p>
                <p class="spr-start">Bôi đen hoặc nhấn giữ từ tiếng Anh, rồi chọn Dịch.</p>
                <p class="spr-start spr-scoring-mode">Phản hồi theo ý chính của bài mẫu.</p>
              </div>
            </div>
            <footer class="spr-footer"></footer>
          </section>
        </div>
      </div>`;

    const feed = dialog.querySelector('.spr-feed');
    const scroll = dialog.querySelector('.spr-scroll');
    const footer = dialog.querySelector('.spr-footer');
    const progress = dialog.querySelector('progress');
    const count = dialog.querySelector('[data-count]');
    const turnCount = dialog.querySelector('.spr-turn-count');
    const close = dialog.querySelector('.spr-close');
    const controller = new AbortController();
    const aiStatus = learningAIStatus();
    aiStatus.then(status => {
      if (status.evaluation && !controller.signal.aborted) dialog.querySelector('.spr-scoring-mode').textContent = 'Phản hồi từng lượt bằng AI.';
    });
    const audio = new Audio();
    const reactionAudio = new WeakMap();
    const clips = voiceClips[lesson.sourceLessonId || lesson.id];
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const voiceReady = SpeechRecognition
      ? 'Đến lượt bạn. Nhấn micro và trả lời bằng tiếng Anh.'
      : 'Trình duyệt chưa hỗ trợ nhận dạng giọng nói. Bạn có thể gõ câu trả lời.';
    let currentIndex = 0;
    let records = [];
    let attempts = Array(turns.length).fill(0);
    let recognition = null;
    let listening = false;
    let playback = null;
    let advancing = false;
    let evaluating = false;
    let advanceTimer;
    let finished = false;
    const speed = dialog.querySelector('.spr-speed select');
    speed.addEventListener('change', () => { audio.playbackRate = Number(speed.value); });

    function updateProgress() {
      progress.value = records.length;
      count.textContent = `${records.length}/${turns.length}`;
      turnCount.textContent = finished ? 'Hoàn thành' : `Lượt ${currentIndex + 1}/${turns.length}`;
    }

    function scrollIntoView(element) {
      // Scroll just the conversation area, leaving the page beneath the dialog in place.
      const top = element.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
      scroll.scrollTop += top - 12;
    }

    function fitDraft(input = footer.querySelector('textarea')) {
      if (!input) return;
      const previousScroll = input.scrollTop;
      input.style.height = 'auto';
      input.style.height = `${input.scrollHeight}px`;
      input.scrollTop = previousScroll;
    }

    function setDraft(input, value) {
      input.value = value;
      fitDraft(input);
    }

    function syncViewport() {
      const viewport = window.visualViewport;
      const height = viewport?.height ?? window.innerHeight;
      dialog.style.setProperty('--spr-visible-height', `${Math.round(height)}px`);
      dialog.style.setProperty('--spr-visible-top', `${Math.round(viewport?.offsetTop ?? 0)}px`);
      dialog.classList.toggle('spr-dialog-compact', height < 450);
      fitDraft();
    }

    function renderComposer(value = '') {
      footer.innerHTML = `
        <form class="spr-composer">
          ${voiceMode ? `<div class="spr-voice-panel">
            <button type="button" class="spr-voice-toggle" data-action="mic" aria-pressed="false" aria-describedby="spr-voice-status" ${SpeechRecognition && !playback ? '' : 'disabled'}>
              ${icon('mic', 24)}<span>Bắt đầu nói</span>
            </button>
            <p id="spr-voice-status" class="spr-live-status" role="status">${voiceReady}</p>
          </div>` : ''}
          <label for="spr-response">Câu trả lời của bạn</label>
          <div class="spr-composer-input">
            <textarea id="spr-response" lang="en-US" rows="3" maxlength="600" spellcheck="true" autocorrect="off" autocapitalize="sentences" enterkeyhint="enter" placeholder="Gõ câu trả lời bằng tiếng Anh…" required></textarea>
            <button type="submit" class="spr-send" aria-label="Gửi câu trả lời" title="Gửi câu trả lời"><span>Gửi</span>${icon('send', 19)}</button>
          </div>
          ${voiceMode ? '' : `<div class="spr-composer-meta">
            <span class="spr-status" role="status"></span>
            <span class="spr-shortcut">Ctrl+Enter hoặc ⌘+Enter để gửi</span>
          </div>`}
        </form>`;
      const input = footer.querySelector('textarea');
      setDraft(input, value);
      return input;
    }

    function renderTurn() {
      const turn = turns[currentIndex];
      const words = Object.entries(turn.glossary?.prompt || {}).slice(0, 3);
      const article = document.createElement('article');
      article.className = 'spr-turn';
      article.dataset.turn = currentIndex;
      article.innerHTML = `
        <div class="spr-partner-message">
          <div class="spr-avatar spr-avatar-small" aria-hidden="true">${partnerInitial}</div>
          <div class="spr-prompt-content">
            <span class="spr-speaker">${escapeHtml(partnerName)}</span>
            <div class="spr-bubble">
              <p class="spr-prompt" ${translationAttributes(lesson, currentIndex, 'prompt', turn.promptVi)}>${escapeHtml(turn.prompt)}</p>
              <p class="spr-translation" hidden>${escapeHtml(turn.promptVi)}</p>
            </div>
            <div class="spr-message-actions">
              ${action('listen', 'Nghe', 'sound')}
              ${action('translate', 'Dịch câu', 'globe', 'aria-expanded="false"')}
              ${action('hint', 'Gợi ý', 'bulb', 'aria-expanded="false"')}
            </div>
            <div class="spr-hint" hidden>
              <p>${escapeHtml(turn.hint)}</p>
              ${words.length ? `<dl class="spr-vocabulary">${words.map(([term, [meaning]]) => `<div><dt lang="en">${escapeHtml(term)}</dt><dd>${escapeHtml(meaning)}</dd></div>`).join('')}</dl>` : ''}
              <button type="button" data-action="sample" class="spr-text-button" aria-expanded="false">Xem câu mẫu</button>
            </div>
            <div class="spr-sample" hidden>
              <span class="spr-mini-label">Các cách trả lời</span>
              ${examples(turn).map((item, index) => `<div class="spr-sample-option">
                <p ${translationAttributes(lesson, currentIndex, index ? 'alternative' : 'answer', item.vi)}>${escapeHtml(item.en)}</p>
                <p class="spr-sample-vi">${escapeHtml(item.vi)}</p>
                <div class="spr-message-actions">
                  ${(!index || clips?.[item.en]) ? action('listen-sample', 'Nghe câu mẫu', 'sound', `data-example="${index}"`) : ''}
                  <button type="button" data-action="use-sample" data-example="${index}" class="spr-text-button spr-use-sample">Thử câu này</button>
                </div>
              </div>`).join('')}
            </div>
          </div>
        </div>`;
      feed.append(article);
      updateProgress();
      const input = renderComposer();
      if (currentIndex) scrollIntoView(article);
      if (voiceMode) speak(turn.prompt, article.querySelector('[data-action="listen"]'));
      return voiceMode ? footer.querySelector('.spr-voice-toggle') : input;
    }

    function setStatus(message) {
      const status = footer.querySelector('.spr-live-status, .spr-status');
      if (status) status.textContent = message;
    }

    function resetMic() {
      listening = false;
      recognition = null;
      const input = footer.querySelector('textarea');
      const send = footer.querySelector('.spr-send');
      if (input) input.readOnly = evaluating;
      if (send) send.disabled = evaluating;
      const button = footer.querySelector('.spr-voice-toggle');
      if (button) {
        button.setAttribute('aria-pressed', 'false');
        button.querySelector('span').textContent = 'Bắt đầu nói';
      }
    }

    function stopMic() {
      const capture = recognition;
      resetMic();
      if (capture) {
        capture.abort();
        setStatus(footer.querySelector('textarea')?.value.trim()
          ? 'Bạn có thể sửa bản chép lời rồi bấm Gửi.'
          : voiceReady);
      }
    }

    function toggleMic() {
      if (playback || advancing || evaluating || finished) return;
      if (listening) {
        setStatus('Đang hoàn tất bản chép lời…');
        recognition.stop();
        return;
      }
      if (!SpeechRecognition) {
        setStatus('Trình duyệt chưa hỗ trợ nhập giọng nói. Bạn có thể gõ câu trả lời.');
        return;
      }
      const input = footer.querySelector('textarea');
      if (!input) return;
      const button = footer.querySelector('.spr-voice-toggle');
      const prefix = input.value;
      let capture;
      try {
        capture = new SpeechRecognition();
      } catch {
        setStatus('Chưa thể bật micro. Bạn có thể gõ câu trả lời.');
        return;
      }
      const send = footer.querySelector('.spr-send');
      recognition = capture;
      capture.lang = 'en-US';
      capture.interimResults = true;
      capture.onstart = () => {
        if (recognition !== capture) return;
        button.setAttribute('aria-pressed', 'true');
        button.querySelector('span').textContent = 'Dừng nói';
        setStatus('Đang nghe. Hãy nói bằng tiếng Anh.');
      };
      capture.onresult = event => {
        if (recognition !== capture) return;
        const spoken = Array.from(event.results).map(result => result[0].transcript.trim()).join(' ');
        const separator = spoken && /\S$/.test(prefix) ? ' ' : '';
        setDraft(input, (prefix + separator + spoken).slice(0, input.maxLength));
      };
      capture.onerror = event => {
        if (recognition !== capture) return;
        const messages = {
          'not-allowed': 'Cho phép trình duyệt dùng micro hoặc gõ câu trả lời.',
          'service-not-allowed': 'Dịch vụ nhập giọng nói chưa khả dụng. Bạn có thể gõ câu trả lời.',
          'no-speech': 'Chưa nghe thấy giọng nói. Bạn có thể thử lại hoặc gõ câu trả lời.',
          'audio-capture': 'Không tìm thấy micro. Bạn có thể gõ câu trả lời.',
        };
        resetMic();
        if (event.error !== 'aborted') setStatus(messages[event.error] || 'Chưa thể nhận giọng nói. Bạn có thể gõ câu trả lời.');
      };
      capture.onend = () => {
        if (recognition !== capture) return;
        resetMic();
        setStatus(input.value !== prefix
          ? 'Bạn có thể sửa bản chép lời rồi bấm Gửi.'
          : 'Chưa nhận được câu trả lời. Bạn có thể nói lại hoặc gõ.');
      };
      try {
        listening = true;
        input.readOnly = true;
        send.disabled = true;
        capture.start();
      } catch {
        resetMic();
        setStatus('Chưa thể bật micro. Bạn có thể gõ câu trả lời.');
      }
    }

    function stopSpeaking() {
      if (!playback) return;
      const current = playback;
      playback = null;
      current.cancel();
      current.restoreStatus();
    }

    function updateMicAvailability() {
      const button = footer.querySelector('.spr-voice-toggle');
      if (button) button.disabled = Boolean(playback) || evaluating || !SpeechRecognition;
    }

    function audioNotice(button, message) {
      const holder = button.parentElement;
      if (holder.nextElementSibling?.classList.contains('spr-audio-status')) holder.nextElementSibling.remove();
      const notice = document.createElement('span');
      notice.className = 'spr-audio-status';
      notice.setAttribute('role', 'status');
      notice.textContent = message;
      holder.after(notice);
    }

    function speak(line, button, afterSpeech) {
      if (listening) stopMic();
      stopSpeaking();
      const sentences = Array.isArray(line) ? line : [line];
      const speakingStatus = footer.querySelector('.spr-live-status');
      const originalStatus = speakingStatus?.textContent;
      if (speakingStatus) speakingStatus.textContent = `${partnerName} đang nói…`;
      const restoreStatus = () => {
        button.classList.remove('spr-playing');
        if (speakingStatus) speakingStatus.textContent = originalStatus;
        updateMicAvailability();
      };
      const currentPlayback = { restoreStatus, cancel: () => {} };
      playback = currentPlayback;
      updateMicAvailability();
      button.classList.add('spr-playing');

      function finish(error) {
        if (playback !== currentPlayback) return;
        playback = null;
        restoreStatus();
        if (error) audioNotice(button, 'Chưa phát được âm thanh. Bạn có thể đọc câu trên.');
        afterSpeech?.();
      }

      function playNext(index) {
        if (playback !== currentPlayback) return;
        if (index === sentences.length) {
          finish(false);
          return;
        }
        const sentence = sentences[index];
        const next = () => playNext(index + 1);
        const browserSpeech = () => {
          if (playback !== currentPlayback) return;
          const synth = window.speechSynthesis;
          if (!synth || !window.SpeechSynthesisUtterance) {
            finish(true);
            return;
          }
          const utterance = new SpeechSynthesisUtterance(sentence);
          utterance.lang = 'en-US';
          utterance.rate = Number(speed.value) * (lesson.level === 'beginner' ? 0.9 : 0.98);
          currentPlayback.cancel = () => synth.cancel();
          utterance.onend = next;
          utterance.onerror = () => finish(true);
          try { synth.speak(utterance); } catch { finish(true); }
        };
        const clip = clips?.[sentence];
        if (!clip) {
          browserSpeech();
          return;
        }
        const clearMediaEvents = () => {
          audio.onended = null;
          audio.onerror = null;
        };
        currentPlayback.cancel = () => {
          clearMediaEvents();
          audio.pause();
        };
        audio.onended = () => {
          clearMediaEvents();
          next();
        };
        const recover = () => {
          if (playback !== currentPlayback || audio.onerror !== recover) return;
          currentPlayback.cancel();
          browserSpeech();
        };
        audio.onerror = recover;
        audio.src = new URL('./voice/' + clip, import.meta.url).href;
        audio.playbackRate = Number(speed.value);
        audio.play().catch(recover);
      }
      playNext(0);
    }

    function toggle(button, panel) {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    }

    function showFeedback(turnArticle, reply) {
      const { feedback } = reply;
      const turn = turns[currentIndex];
      const en = feedback.repeat ? `${feedback.en} ${turn.prompt}` : feedback.en;
      const vi = feedback.repeat ? `${feedback.vi} ${turn.promptVi}` : feedback.vi;
      const grade = feedback.ai;
      const response = document.createElement('div');
      response.className = 'spr-reply';
      response.innerHTML = `
        <div class="spr-user-message">
          <span class="spr-speaker">Bạn</span>
          <p lang="en" class="spr-user-bubble">${escapeHtml(reply.text)}</p>
        </div>
        <div class="spr-partner-message spr-reaction">
          <div class="spr-avatar spr-avatar-small" aria-hidden="true">${partnerInitial}</div>
          <div class="spr-prompt-content">
            <span class="spr-speaker">${escapeHtml(partnerName)}</span>
            <div class="spr-bubble">
              <p class="spr-prompt" ${vi ? translationAttributes(lesson, currentIndex, 'reaction', vi) : 'lang="en"'}>${escapeHtml(en)}</p>
              ${vi ? `<p class="spr-translation" hidden>${escapeHtml(vi)}</p>` : ''}
            </div>
            <div class="spr-message-actions">
              ${action('listen-reaction', 'Nghe', 'sound')}
              ${vi ? action('translate', 'Dịch câu', 'globe', 'aria-expanded="false"') : ''}
              ${feedback.repeat ? action('listen', 'Nghe lại câu hỏi', 'replay') : ''}
            </div>
          </div>
        </div>
        ${grade ? `<details class="spr-ai-result" ${grade.severity === 'major' ? 'open' : ''}>
          <summary>Phản hồi AI · ${grade.total}/100</summary>
          <p>Ý và ngữ cảnh ${grade.scores.context}/40 · Ngữ pháp ${grade.scores.grammar}/25 · Từ vựng ${grade.scores.vocabulary}/20 · Tự nhiên ${grade.scores.natural}/15</p>
          <dl><dt>Bạn nói</dt><dd lang="en">${escapeHtml(grade.original)}</dd>
            <dt>Câu đã sửa</dt><dd lang="en">${escapeHtml(grade.corrected)}</dd>
            <dt>Cách nói tự nhiên hơn</dt><dd lang="en">${escapeHtml(grade.natural)}</dd></dl>
          <p>${escapeHtml(grade.explanationVi)}</p></details>` : ''}
        ${feedback.hint ? `<div class="spr-feedback" role="status">
          <div class="spr-feedback-icon">${icon('bulb', 16)}</div>
          <div><strong>Thử bám sát ý của câu hỏi</strong><p>${escapeHtml(feedback.hint)}</p>
            <button type="button" data-action="sample" class="spr-text-button" aria-expanded="${!turnArticle.querySelector('.spr-sample').hidden}">${turnArticle.querySelector('.spr-sample').hidden ? 'Xem câu mẫu' : 'Ẩn câu mẫu'}</button>
          </div>
        </div>` : ''}`;
      turnArticle.append(response);
      scroll.scrollTop = scroll.scrollHeight;
      const listen = response.querySelector('[data-action="listen-reaction"]');
      reactionAudio.set(listen, feedback.repeat ? [feedback.en, turn.prompt] : [feedback.en]);
      return listen;
    }

    async function submitReply() {
      if (listening || advancing || evaluating || finished) return;
      const input = footer.querySelector('textarea');
      if (!input) return;
      const response = input.value.trim();
      if (!response) {
        setStatus('Nhập câu trả lời để tiếp tục.');
        input.focus({ preventScroll: true });
        return;
      }
      stopMic();
      stopSpeaking();
      const turn = turns[currentIndex];
      let feedback = feedbackFor(response, turn, currentIndex + attempts[currentIndex]);
      if (!feedback.aside) {
        evaluating = true;
        const send = footer.querySelector('.spr-send');
        send.disabled = true;
        input.readOnly = true;
        updateMicAvailability();
        setStatus('Đang chuẩn bị phản hồi…');
        try {
          if ((await aiStatus).evaluation) {
            setStatus('Đang nhận phản hồi AI…');
            const ai = await gradeOpenAnswer({ prompt: turn.prompt, answer: response, level: lesson.level,
              scenario: lesson.intro, reference: turn.answer, signal: controller.signal });
            feedback = { ai, matched: ai.accepted, en: ai.reaction, hint: ai.accepted ? '' : turn.hint };
          }
        } catch {
          if (!controller.signal.aborted) setStatus('AI tạm thời chưa phản hồi. Câu trả lời vẫn ở đây để bạn gửi lại.');
          return;
        } finally {
          evaluating = false;
          send.disabled = false;
          input.readOnly = false;
          updateMicAvailability();
        }
      }
      if (controller.signal.aborted || !dialog.open) return;
      const reply = { text: response, feedback };
      const listen = showFeedback(feed.lastElementChild, reply);
      if (feedback.aside) {
        setDraft(input, '');
        if (voiceMode) speak(reactionAudio.get(listen), listen);
        else input.focus({ preventScroll: true });
        return;
      }
      attempts[currentIndex] += 1;
      if (!feedback.matched) {
        const retry = renderComposer(response);
        if (voiceMode) speak(feedback.en, listen);
        else retry.focus({ preventScroll: true });
        return;
      }
      records.push(reply);
      updateProgress();
      advancing = true;
      footer.innerHTML = `<p class="spr-transition" role="status">${currentIndex + 1 === turns.length ? 'Đang tổng kết bài luyện…' : 'Đang chuyển sang lượt tiếp theo…'}</p>`;
      if (voiceMode) speak(feedback.en, listen, advance);
      else advanceTimer = setTimeout(advance, 620);
    }

    function advance() {
      if (!advancing || !dialog.open || finished || !records[currentIndex]) return;
      advancing = false;
      stopSpeaking();
      if (currentIndex + 1 === turns.length) {
        showCompletion();
      } else {
        currentIndex += 1;
        renderTurn().focus({ preventScroll: true });
      }
    }

    function showCompletion() {
      finished = true;
      updateProgress();
      const firstPass = attempts.filter(total => total === 1).length;
      const retryTurns = attempts.flatMap((total, index) => total > 1 ? [turns[index]] : []);
      const rate = Math.round(firstPass * 100 / turns.length);
      const evaluated = records.map(reply => reply.feedback.ai).filter(Boolean);
      const score = evaluated.length === turns.length
        ? Math.round(evaluated.reduce((sum, grade) => sum + grade.total, 0) / turns.length) : null;
      const summary = document.createElement('section');
      summary.className = 'spr-summary';
      summary.innerHTML = `
        <div class="spr-summary-icon">${icon('check', 30)}</div>
        <h3>Hoàn thành bài luyện!</h3>
        <p>Đã hoàn thành ${turns.length}/${turns.length} lượt. Khớp ý ở lần đầu ${firstPass}/${turns.length} lượt (${rate}%).</p>
        ${score === null ? '' : `<p>Điểm AI trung bình của các lượt hoàn thành <strong>${score}/100</strong></p>`}
        <p>${firstPass === turns.length ? 'Bạn bắt đúng ý của tất cả câu hỏi ngay lần đầu.' : 'Bạn đã thử lại các câu khó cho đến khi hoàn thành.'}</p>
        ${retryTurns.length ? `<details class="spr-review"><summary>Cấu trúc cần ôn (${retryTurns.length})</summary><ul>${retryTurns.map(turn => `<li><strong lang="en">${escapeHtml(turn.answer)}</strong><span>${escapeHtml(turn.hint)}</span></li>`).join('')}</ul></details>` : ''}
        ${options.nextTitle ? `<p>Bài tiếp theo gợi ý <strong>${escapeHtml(options.nextTitle)}</strong></p>` : ''}
        <div class="spr-summary-actions">
          ${action('restart', 'Luyện lại', 'replay')}
          <button type="button" class="spr-primary" data-action="close">Về bài học${icon('arrow')}</button>
        </div>`;
      feed.append(summary);
      footer.hidden = true;
      scroll.scrollTop = scroll.scrollHeight;
      summary.querySelector('.spr-primary').focus({ preventScroll: true });
      onComplete?.(lesson, { mode, turns: records.length, matched: records.length, firstPass, rate, score });
    }

    dialog.addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button || (advancing && button.dataset.action !== 'close')) return;
      const article = button.closest('.spr-turn');
      const index = article ? Number(article.dataset.turn) : currentIndex;
      const turn = turns[index];
      switch (button.dataset.action) {
        case 'close':
          dialog.close();
          break;
        case 'listen':
          speak(turn.prompt, button);
          break;
        case 'listen-sample':
          speak(examples(turn)[Number(button.dataset.example)].en, button);
          break;
        case 'listen-reaction':
          speak(reactionAudio.get(button), button);
          break;
        case 'translate': {
          const message = button.closest('.spr-prompt-content');
          if (window.DialogueTranslate) {
            window.DialogueTranslate.open(message.querySelector('.spr-prompt'));
          } else {
            toggle(button, message.querySelector('.spr-translation'));
          }
          break;
        }
        case 'hint':
          toggle(button, article.querySelector('.spr-hint'));
          break;
        case 'sample': {
          const sample = article.querySelector('.spr-sample');
          toggle(button, sample);
          for (const control of article.querySelectorAll('[data-action="sample"]')) {
            control.setAttribute('aria-expanded', String(!sample.hidden));
            control.textContent = sample.hidden ? 'Xem câu mẫu' : 'Ẩn câu mẫu';
          }
          if (!sample.hidden) scrollIntoView(sample);
          break;
        }
        case 'use-sample': {
          const input = footer.querySelector('textarea');
          if (!input || index !== currentIndex || evaluating) break;
          if (listening) {
            stopMic();
            setStatus(voiceReady);
          }
          setDraft(input, examples(turn)[Number(button.dataset.example)].en);
          input.focus({ preventScroll: true });
          break;
        }
        case 'mic':
          toggleMic();
          break;
        case 'restart':
          currentIndex = 0;
          records = [];
          attempts = Array(turns.length).fill(0);
          finished = false;
          feed.querySelectorAll('.spr-turn, .spr-summary').forEach(element => element.remove());
          scroll.scrollTop = 0;
          footer.hidden = false;
          renderTurn().focus({ preventScroll: true });
          break;
        default:
          break;
      }
    });

    dialog.addEventListener('submit', event => {
      if (!event.target.matches('.spr-composer')) return;
      event.preventDefault();
      submitReply();
    });
    dialog.addEventListener('input', event => {
      if (event.target.id === 'spr-response') fitDraft(event.target);
    });
    dialog.addEventListener('keydown', event => {
      if (event.target.id !== 'spr-response' || event.key !== 'Enter' ||
          !(event.ctrlKey || event.metaKey) || event.isComposing) return;
      event.preventDefault();
      event.target.form.requestSubmit();
    });
    dialog.addEventListener('close', () => {
      clearTimeout(advanceTimer);
      controller.abort();
      stopMic();
      stopSpeaking();
      audio.removeAttribute('src');
      audio.load();
      dialog.remove();
      if (trigger?.isConnected && !document.querySelector('.spr-dialog[open]')) trigger.focus({ preventScroll: true });
    }, { once: true });

    document.body.append(dialog);
    const viewportOptions = { signal: controller.signal };
    window.addEventListener('resize', syncViewport, viewportOptions);
    window.visualViewport?.addEventListener('resize', syncViewport, viewportOptions);
    window.visualViewport?.addEventListener('scroll', syncViewport, viewportOptions);
    syncViewport();
    dialog.showModal();
    renderTurn();
    close.focus({ preventScroll: true });
  }

  return open;
})();
