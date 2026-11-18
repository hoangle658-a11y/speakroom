import { voiceClips } from './voice-clips.js';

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
    return `lang="en" data-translate data-lesson-id="${escapeHtml(lesson.id)}" data-turn-index="${turnIndex}" data-field="${field}" data-translation-key="${escapeHtml(lesson.id)}-${turnIndex}-${field}" data-translation="${escapeHtml(translation)}"`;
  }

  function feedbackFor(response, turn, turnIndex) {
    const normalized = response.normalize('NFKC').replace(/[‘’]/g, "'");
    if (/^(?:(?:pardon(?: me)?|sorry)[,. ]*)?(?:(?:could|can|would) you )?(?:say (?:that|it) again|repeat(?: that| the question)?|come again|one more time)(?:,? please)?[.!?]*$/i.test(normalized)
        || /^(?:pardon(?: me)?|what)[!?]$/i.test(normalized)) {
      return { aside: true, repeat: true, en: 'Sure, let me say that again.', vi: 'Được chứ, để mình nhắc lại nhé.' };
    }
    const variant = turn.reactions?.find(({ match }) => match.test(normalized));
    const matched = Boolean(variant) || turn.matches.some(pattern => pattern.test(normalized));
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
                <span>Bạn hội thoại · Giọng AI Anh–Mỹ</span>
              </div>
              <span class="spr-turn-count"></span>
            </header>
            <div class="spr-scroll" tabindex="0" aria-label="Nội dung hội thoại">
              <div class="spr-feed" role="log" aria-label="Lượt trao đổi">
                <p class="spr-mobile-intro">${escapeHtml(lesson.intro)}</p>
                <p class="spr-start">Bôi đen hoặc nhấn giữ từ tiếng Anh, rồi chọn Dịch.</p>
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
    const audio = new Audio();
    const reactionAudio = new WeakMap();
    const clips = voiceClips[lesson.id];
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
    let finished = false;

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

    function renderComposer(value = '') {
      footer.innerHTML = `
        <form class="spr-composer">
          ${voiceMode ? `<div class="spr-voice-panel">
            <button type="button" class="spr-voice-toggle" data-action="mic" aria-pressed="false" aria-describedby="spr-voice-status" ${SpeechRecognition ? '' : 'aria-disabled="true"'}>
              ${icon('mic', 24)}<span>Bắt đầu nói</span>
            </button>
            <p id="spr-voice-status" class="spr-live-status" role="status">${voiceReady}</p>
          </div>` : ''}
          <label for="spr-response">${voiceMode ? 'Hoặc gõ câu trả lời' : 'Đến lượt bạn trả lời'}</label>
          <div class="spr-composer-input">
            <textarea id="spr-response" lang="en" rows="1" maxlength="600" placeholder="Gõ câu trả lời bằng tiếng Anh…" required></textarea>
            <button type="submit" class="spr-send" aria-label="Gửi câu trả lời" title="Gửi câu trả lời">${icon('send', 21)}</button>
          </div>
          ${voiceMode ? '' : `<div class="spr-composer-meta">
            <span class="spr-status" role="status"></span>
            <span class="spr-shortcut">Enter để gửi</span>
          </div>`}
        </form>`;
      const input = footer.querySelector('textarea');
      input.value = value;
      return input;
    }

    function renderTurn() {
      const turn = turns[currentIndex];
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
              <button type="button" data-action="sample" class="spr-text-button" aria-expanded="false">Xem câu mẫu</button>
            </div>
            <div class="spr-sample" hidden>
              <span class="spr-mini-label">Câu trả lời mẫu</span>
              <p ${translationAttributes(lesson, currentIndex, 'answer', turn.answerVi)}>${escapeHtml(turn.answer)}</p>
              <p class="spr-sample-vi">${escapeHtml(turn.answerVi)}</p>
              <div class="spr-message-actions">
                ${action('listen-sample', 'Nghe câu mẫu', 'sound')}
                <button type="button" data-action="use-sample" class="spr-text-button spr-use-sample">Dùng câu mẫu</button>
              </div>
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
      const button = footer.querySelector('.spr-voice-toggle');
      if (button) {
        button.setAttribute('aria-pressed', 'false');
        button.querySelector('span').textContent = 'Bắt đầu nói';
      }
    }

    function stopMic() {
      if (recognition) recognition.abort();
      resetMic();
    }

    function toggleMic() {
      if (listening) {
        recognition.stop();
        return;
      }
      if (!SpeechRecognition) {
        setStatus('Trình duyệt chưa hỗ trợ nhập giọng nói. Bạn có thể gõ câu trả lời.');
        return;
      }
      stopSpeaking();
      const input = footer.querySelector('textarea');
      const button = footer.querySelector('.spr-voice-toggle');
      const prefix = input.value.trim();
      let capture;
      try {
        capture = new SpeechRecognition();
      } catch {
        setStatus('Chưa thể bật micro. Bạn có thể gõ câu trả lời.');
        return;
      }
      let heardWords = false;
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
        heardWords = Array.from(event.results).some(result => result.isFinal && result[0].transcript.trim());
        input.value = [prefix, spoken].filter(Boolean).join(' ').slice(0, input.maxLength);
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
        if (heardWords) {
          setStatus(voiceReady);
          submitReply();
          return;
        }
        setStatus('Chưa nhận được câu trả lời. Bạn có thể nói lại hoặc gõ.');
      };
      try {
        capture.start();
        listening = true;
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
      };
      const currentPlayback = { restoreStatus, cancel: () => {} };
      playback = currentPlayback;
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
          utterance.rate = lesson.level === 'beginner' ? 0.9 : 0.98;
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
      const response = document.createElement('div');
      response.className = 'spr-reply';
      if (!feedback.aside) response.dataset.reply = '';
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
              <p class="spr-prompt" ${translationAttributes(lesson, currentIndex, 'reaction', vi)}>${escapeHtml(en)}</p>
              <p class="spr-translation" hidden>${escapeHtml(vi)}</p>
            </div>
            <div class="spr-message-actions">
              ${action('listen-reaction', 'Nghe', 'sound')}
              ${action('translate', 'Dịch câu', 'globe', 'aria-expanded="false"')}
              ${feedback.repeat ? action('listen', 'Nghe lại câu hỏi', 'replay') : ''}
            </div>
          </div>
        </div>
        ${feedback.hint ? `<div class="spr-feedback" role="status">
          <div class="spr-feedback-icon">${icon('bulb', 16)}</div>
          <div><strong>Gợi ý trả lời</strong><p>${escapeHtml(feedback.hint)}</p>
            <button type="button" data-action="sample" class="spr-text-button" aria-expanded="${!turnArticle.querySelector('.spr-sample').hidden}">${turnArticle.querySelector('.spr-sample').hidden ? 'Xem câu mẫu' : 'Ẩn câu mẫu'}</button>
          </div>
        </div>` : ''}`;
      turnArticle.append(response);
      if (!feedback.aside) turnArticle.querySelector('.spr-use-sample').hidden = true;
      scroll.scrollTop = scroll.scrollHeight;
      const listen = response.querySelector('[data-action="listen-reaction"]');
      reactionAudio.set(listen, feedback.repeat ? [feedback.en, turn.prompt] : [feedback.en]);
      return listen;
    }

    function renderNext(matched) {
      const lastTurn = currentIndex + 1 === turns.length;
      footer.innerHTML = `
        <div class="spr-next-row">
          ${action('edit', matched ? 'Sửa câu trả lời' : 'Thử trả lời lại', 'edit')}
          <button type="button" class="spr-primary" data-action="next">${lastTurn ? 'Hoàn thành bài' : 'Lượt tiếp theo'}${icon(lastTurn ? 'check' : 'arrow')}</button>
        </div>`;
      footer.querySelector(matched ? '[data-action="next"]' : '[data-action="edit"]').focus({ preventScroll: true });
    }

    function submitReply() {
      const input = footer.querySelector('textarea');
      const response = input.value.trim();
      if (!response) {
        setStatus('Nhập câu trả lời để tiếp tục.');
        input.focus({ preventScroll: true });
        return;
      }
      stopMic();
      const turn = turns[currentIndex];
      const feedback = feedbackFor(response, turn, currentIndex + attempts[currentIndex]);
      const reply = { text: response, feedback };
      const listen = showFeedback(feed.lastElementChild, reply);
      if (feedback.aside) {
        input.value = '';
        if (voiceMode) speak(reactionAudio.get(listen), listen);
        else input.focus({ preventScroll: true });
        return;
      }
      attempts[currentIndex] += 1;
      records.push(reply);
      updateProgress();
      renderNext(feedback.matched);
      if (voiceMode) speak(feedback.en, listen, feedback.matched ? advance : undefined);
    }

    function advance() {
      if (!dialog.open || finished || !records[currentIndex]) return;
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
      const summary = document.createElement('section');
      summary.className = 'spr-summary';
      summary.innerHTML = `
        <div class="spr-summary-icon">${icon('check', 30)}</div>
        <h3>Hoàn thành bài luyện!</h3>
        <p>Bạn đã trả lời ${turns.length} lượt trong bài <strong>${escapeHtml(lesson.title)}</strong>.</p>
        <div class="spr-summary-actions">
          ${action('restart', 'Luyện lại', 'replay')}
          <button type="button" class="spr-primary" data-action="close">Về bài học${icon('arrow')}</button>
        </div>`;
      feed.append(summary);
      footer.hidden = true;
      scroll.scrollTop = scroll.scrollHeight;
      summary.querySelector('.spr-primary').focus({ preventScroll: true });
      onComplete?.(lesson, { mode, turns: records.length, matched: records.filter(reply => reply.feedback.matched).length });
    }

    dialog.addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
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
          speak(turn.answer, button);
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
          if (!input || index !== currentIndex) break;
          input.value = turn.answer;
          input.focus({ preventScroll: true });
          break;
        }
        case 'mic':
          toggleMic();
          break;
        case 'edit': {
          stopSpeaking();
          const reply = records.pop();
          const matched = reply.feedback.matched;
          const current = feed.lastElementChild;
          const previousReply = current.querySelector('[data-reply]');
          if (matched) previousReply.remove();
          else delete previousReply.dataset.reply;
          current.querySelector('.spr-use-sample').hidden = false;
          updateProgress();
          const input = renderComposer(matched ? reply.text : '');
          if (voiceMode && !matched) {
            footer.querySelector('.spr-voice-toggle').focus({ preventScroll: true });
            break;
          }
          input.focus({ preventScroll: true });
          input.setSelectionRange(input.value.length, input.value.length);
          break;
        }
        case 'next':
          advance();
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
    dialog.addEventListener('keydown', event => {
      if (event.target.id !== 'spr-response' || event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
      event.preventDefault();
      submitReply();
    });
    dialog.addEventListener('close', () => {
      stopMic();
      stopSpeaking();
      audio.removeAttribute('src');
      audio.load();
      dialog.remove();
      if (trigger?.isConnected && !document.querySelector('.spr-dialog[open]')) trigger.focus({ preventScroll: true });
    }, { once: true });

    document.body.append(dialog);
    dialog.showModal();
    renderTurn();
    close.focus({ preventScroll: true });
  }

  return open;
})();
