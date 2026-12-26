const LIVE_SOCKET = 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained';
const PCM_RATE = 16000;
const CAPTURE_PROCESSOR = 'speakroom-microphone';
const FRAME_SAMPLES = 800;
const TRANSCRIPT_FLUSH_MS = 2_000;

// The browser and the AudioWorklet load this module in separate contexts.
if (typeof AudioWorkletProcessor !== 'undefined') {
  class MicrophoneProcessor extends AudioWorkletProcessor {
    constructor() {
      super();
      this.ratio = sampleRate / PCM_RATE;
      this.frame = new Int16Array(FRAME_SAMPLES);
      this.reset();
      this.port.onmessage = () => this.reset();
    }

    reset() {
      this.remaining = this.ratio;
      this.sum = 0;
      this.offset = 0;
    }

    process(inputs) {
      const samples = inputs[0]?.[0];
      if (!samples) return true;
      for (const sample of samples) {
        let portion = 1;
        while (portion > 1e-8) {
          const weight = Math.min(portion, this.remaining);
          this.sum += sample * weight;
          this.remaining -= weight;
          portion -= weight;
          if (this.remaining > 1e-8) continue;

          const average = Math.max(-1, Math.min(1, this.sum / this.ratio));
          this.frame[this.offset++] = Math.round(average * (average < 0 ? 32768 : 32767));
          this.remaining = this.ratio;
          this.sum = 0;
          if (this.offset !== this.frame.length) continue;

          this.port.postMessage(this.frame.buffer, [this.frame.buffer]);
          this.frame = new Int16Array(FRAME_SAMPLES);
          this.offset = 0;
        }
      }
      return true;
    }
  }

  registerProcessor(CAPTURE_PROCESSOR, MicrophoneProcessor);
}

// The AudioWorklet scope evaluates this module too, so the page-only helpers load separately.
let logMistake = () => {}, markStudied = () => {}, recentMistakes = () => [], speakBilingual = () => false, isVietnamese = () => false;
if (typeof document !== 'undefined') import('./study-log.js').then(log => {
  ({ logMistake, markStudied, recentMistakes, speakBilingual, isVietnamese } = log);
}).catch(() => {});

const scenarioOptions = [
  ['', 'Trò chuyện tự do'],
  ['You are a new classmate. Ask the learner to invent a nickname and a hometown for their character, then talk about interests and an imaginary daily routine.', 'Làm quen và giới thiệu'],
  ['Role-play as a barista helping the learner order a drink, ask about options and pay.', 'Gọi món ở quán cà phê'],
  ['Role-play as a traveler who needs help finding the train station.', 'Hỏi và chỉ đường'],
  ['Role-play as a newly arriving or long-stay hotel guest. The learner works at reception.', 'Nhà hàng & khách sạn'],
  ['Role-play as an interviewer for a project coordinator job.', 'Phỏng vấn xin việc'],
  ['Role-play as a doctor at a walk-in clinic. The learner invents mild symptoms. Ask when they started and explain simple next steps.', 'Đi khám bệnh'],
  ['Role-play as a landlord showing a small apartment. The learner asks about rent, deposit, noise and repairs.', 'Thuê nhà'],
  ['Role-play as a store clerk. The learner wants to return a faulty item but has lost the receipt.', 'Đổi trả hàng'],
  ['Role-play as a coworker in a project meeting. The deadline has moved up and you must agree on what to cut.', 'Họp và thương lượng công việc'],
  ['Role-play as an airline agent. The learner missed a connection and needs a new flight and a place to stay.', 'Sự cố ở sân bay'],
  ['Have a friendly debate about everyday technology, cities or work. Take the opposite side politely and ask for reasons and examples.', 'Tranh luận thân thiện'],
  ['Help the learner tell one story from their life or imagination. Ask about what happened, how it felt and what changed.', 'Kể một câu chuyện'],
  ['custom', 'Chủ đề của bạn…']
];

const api = name => new URL(`./api/speakroom-ai/${name}`, import.meta.url);

function encodePcm(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function playPcm(session, { data, mimeType }) {
  if (!data || !/^audio\/pcm(?:;|$)/i.test(mimeType || '')) return;
  const rate = Number(mimeType.match(/(?:^|;)\s*rate=(\d+)/i)?.[1]) || 24000;
  const binary = atob(data);
  const frames = Math.floor(binary.length / 2);
  if (!frames || rate < 8000 || rate > 96000) return;

  const buffer = session.context.createBuffer(1, frames, rate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < frames; index++) {
    const sample = binary.charCodeAt(index * 2) | (binary.charCodeAt(index * 2 + 1) << 8);
    samples[index] = ((sample << 16) >> 16) / 32768;
  }

  const speaker = session.context.createBufferSource();
  speaker.buffer = buffer;
  speaker.connect(session.context.destination);
  speaker.onended = () => {
    session.speakers.delete(speaker);
    speaker.disconnect();
    session.update();
  };
  session.nextPlayback = Math.max(session.nextPlayback, session.context.currentTime + 0.025);
  speaker.start(session.nextPlayback);
  session.nextPlayback += buffer.duration;
  session.speakers.add(speaker);
}

function stopPlayback(session) {
  for (const speaker of session.speakers) {
    speaker.onended = null;
    speaker.stop();
    speaker.disconnect();
  }
  session.speakers.clear();
  session.nextPlayback = 0;
}

function sendMessage(session, message) {
  if (session.socket?.readyState !== WebSocket.OPEN) return false;
  try {
    session.socket.send(JSON.stringify(message));
    return true;
  } catch {
    return false;
  }
}

function audioOffset(value) {
  if (typeof value !== 'string' || !/^\d+(?:\.\d+)?s$/.test(value)) return null;
  return Number.parseFloat(value);
}

function appendTranscript(previous, next) {
  if (next.startsWith(previous)) return next;
  if (previous.startsWith(next)) return previous;
  return previous + next;
}

function releaseSession(session) {
  session.request.abort();
  clearTimeout(session.connectionTimeout);
  clearTimeout(session.expiryTimeout);
  clearTimeout(session.transcriptTimeout);
  if (session.socket) {
    session.socket.onopen = session.socket.onmessage = session.socket.onclose = session.socket.onerror = null;
    session.socket.close();
  }
  session.stream?.getTracks().forEach(track => track.stop());
  session.source?.disconnect();
  session.silentOutput?.disconnect();
  if (session.capture) {
    session.capture.onprocessorerror = null;
    session.capture.port.onmessage = null;
    session.capture.port.close();
    session.capture.disconnect();
  }
  stopPlayback(session);
  if (session.context?.state !== 'closed') session.context?.close().catch(() => {});
}

function microphoneError(error) {
  if (error?.name === 'NotAllowedError' || error?.name === 'SecurityError') {
    return 'Trình duyệt chưa cấp quyền micrô. Hãy cho phép micrô rồi thử lại.';
  }
  if (error?.name === 'NotFoundError' || error?.name === 'NotReadableError') {
    return 'Không mở được micrô. Hãy kiểm tra thiết bị đầu vào rồi thử lại.';
  }
  return 'Không bắt đầu được phiên. Bạn có thể thử lại hoặc mở bài luyện nói theo tình huống.';
}

export function renderLiveTutor(container, { openGuided } = {}) {
  container.innerHTML = `
    <section class="live-tutor" aria-labelledby="live-tutor-title">
      <header class="welcome">
        <h1 id="live-tutor-title">Gia sư AI</h1>
        <p>Trò chuyện tiếng Anh bằng giọng nói hoặc tin nhắn và nhận góp ý trong lúc luyện. Bí chỗ nào, bạn cứ dùng tiếng Việt.</p>
      </header>
      <div class="live-tutor-grid">
        <section class="live-session" aria-labelledby="live-setup-title">
          <div class="live-session-top">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"/></svg>
            <p data-live-status role="status">Đang kiểm tra kết nối…</p>
          </div>
          <h2 id="live-setup-title">Phiên của bạn</h2>
          <div class="live-fields">
            <label>Trình độ
              <select data-live-level>
                <option value="A1">A1 · Mới bắt đầu</option><option value="A2">A2 · Cơ bản</option><option value="B1">B1 · Trung cấp</option><option value="B2">B2 · Khá</option><option value="C1">C1 · Nâng cao</option>
              </select>
            </label>
            <label>Tình huống<select data-live-scenario></select></label>
            <label data-live-topic-field hidden>Bạn muốn nói về gì?<input data-live-topic maxlength="200" placeholder="Ví dụ: giới thiệu món phở cho khách nước ngoài"></label>
          </div>
          <p class="live-notice">Gemini xử lý âm thanh và tin nhắn bạn gửi. Hãy dùng tên và thông tin giả khi nhập vai.</p>
          <div class="live-actions">
            <button type="button" data-live-start disabled>Bắt đầu nói</button>
            <button type="button" data-live-retry hidden>Kiểm tra lại</button>
            <button type="button" data-live-mute hidden aria-pressed="false">Tắt micrô</button>
            <button type="button" data-live-end hidden>Kết thúc</button>
          </div>
          <a data-live-sign-in class="live-guided" hidden>Đăng nhập bằng Cloudflare Access →</a>
          <a data-live-guided href="#voice" class="live-guided">Luyện nói theo tình huống →</a>
        </section>
        <section class="live-transcript" aria-labelledby="live-transcript-title">
          <h2 id="live-transcript-title">Nội dung hội thoại</h2>
          <div data-live-lines class="live-lines" role="log" aria-label="Nội dung hội thoại" aria-live="polite"></div>
          <p data-live-empty class="live-empty">Cuộc trò chuyện của bạn với gia sư sẽ hiện tại đây.</p>
          <form data-live-form class="live-text">
            <label for="live-message">Trò chuyện với gia sư bằng chữ (không cần mic)</label>
            <textarea id="live-message" data-live-text data-enter-submit enterkeyhint="send" rows="3" placeholder="Gõ tiếng Anh. Bí thì trả lời hoặc hỏi nghĩa bằng tiếng Việt…"
              maxlength="500" autocomplete="off" spellcheck="true"></textarea>
            <button type="submit">Gửi</button>
          </form>
        </section>
      </div>
    </section>`;

  const root = container.querySelector('.live-tutor');
  const status = root.querySelector('[data-live-status]');
  const level = root.querySelector('[data-live-level]');
  const scenario = root.querySelector('[data-live-scenario]');
  const start = root.querySelector('[data-live-start]');
  const retry = root.querySelector('[data-live-retry]');
  const signIn = root.querySelector('[data-live-sign-in]');
  signIn.href = api('sign-in').href;
  const mute = root.querySelector('[data-live-mute]');
  const end = root.querySelector('[data-live-end]');
  const lines = root.querySelector('[data-live-lines]');
  const empty = root.querySelector('[data-live-empty]');
  const form = root.querySelector('[data-live-form]');
  const input = root.querySelector('[data-live-text]');
  const submit = form.querySelector('[type="submit"]');
  for (const [value, label] of scenarioOptions) scenario.add(new Option(label, value));
  const topic = root.querySelector('[data-live-topic]');
  const topicField = root.querySelector('[data-live-topic-field]');
  try { level.value = localStorage.getItem('speakroom-tutor-level')?.replaceAll('"', '') || 'A1'; } catch {}
  if (!level.value) level.value = 'A1';

  function scenarioText() {
    if (scenario.value !== 'custom') return scenario.value;
    const idea = topic.value.trim();
    return idea ? 'Talk about or role-play the topic the learner chose: ' + idea : '';
  }

  if (openGuided) root.querySelector('[data-live-guided]').addEventListener('click', event => {
    event.preventDefault();
    openGuided();
  });

  let session;
  let disposed = false;
  let available = false;
  let expressionHelp;
  let textChatBusy = false;
  let checkingAvailability = false;
  const textChatHistory = [];
  const availabilityRequest = new AbortController();
  const learningAI = import('./learning-ai.js');
  const decoder = new TextDecoder();

  function canSendText(current = session) {
    return !disposed && current === session && current?.ready && !current.closing &&
      current.socket?.readyState === window.WebSocket.OPEN;
  }

  function expressionContext() {
    const history = [...lines.querySelectorAll('.live-line:not([hidden]):not([data-live-draft])')]
      .filter(row => row.classList.contains('live-line-learner') || row.hasAttribute('data-live-final'))
      .slice(-6).map(row => ({
        role: row.classList.contains('live-line-tutor') ? 'assistant' : 'learner',
        text: row.querySelector('p').textContent.trim().slice(0, 320),
      })).filter(entry => entry.text);
    return {
      prompt: history.findLast(entry => entry.role === 'assistant')?.text || 'Continue this English conversation with the learner.',
      scenario: scenarioText(),
      level: level.value,
      history,
    };
  }

  function setStatus(message, state = '') {
    if (status.textContent !== message) status.textContent = message;
    root.dataset.liveState = state;
  }

  function refreshControls() {
    start.hidden = Boolean(session);
    start.disabled = !available || textChatBusy || checkingAvailability;
    retry.disabled = textChatBusy || checkingAvailability;
    level.disabled = scenario.disabled = topic.disabled = Boolean(session) || textChatBusy;
    end.hidden = !session;
    end.textContent = session?.ready ? 'Kết thúc' : 'Hủy';
    mute.hidden = !session?.ready || Boolean(session?.closing);
    form.hidden = Boolean(session?.closing);
    submit.disabled = checkingAvailability || textChatBusy || Boolean(session && !canSendText());
    end.disabled = Boolean(session?.closing);
    mute.setAttribute('aria-pressed', String(Boolean(session?.muted)));
    mute.textContent = session?.muted ? 'Bật micrô' : 'Tắt micrô';
    if (session?.ready) {
      if (session.closing) setStatus('Đang hoàn tất bản chép lời…', 'ready');
      else if (session.goingAway) setStatus('Phiên này sắp kết thúc', 'ready');
      else if (session.speakers.size) setStatus('Gia sư đang nói', 'speaking');
      else if (session.muted) setStatus('Micrô đang tắt', 'ready');
      else setStatus('Đang nghe bạn', 'ready');
    }
  }

  function showAIError(error, ai) {
    signIn.hidden = error?.code !== 'access_sign_in_required';
    retry.hidden = !signIn.hidden;
    if (!signIn.hidden) available = false;
    setStatus(ai?.learningAIErrorHint(error) || 'Không kiểm tra được kết nối gia sư.', 'error');
    refreshControls();
  }

  async function checkAvailability() {
    if (disposed || checkingAvailability || session || textChatBusy) return;
    checkingAvailability = true;
    signIn.hidden = retry.hidden = true;
    setStatus('Đang kiểm tra kết nối…', 'connecting');
    refreshControls();
    let ai;
    try {
      ai = await learningAI;
      const result = await ai.requestTutorStatus(availabilityRequest.signal);
      if (disposed) return;
      available = result?.configured === true && result.live === true;
      if (!result?.configured) {
        showAIError({ code: 'gemini_not_configured' }, ai);
      } else {
        retry.hidden = available;
        setStatus(available ? 'Sẵn sàng nói hoặc nhắn tin với gia sư' : 'Bạn có thể nhắn tin với gia sư. Giọng nói hiện chưa khả dụng.', 'ready');
      }
    } catch (error) {
      if (!disposed) {
        available = false;
        showAIError(error, ai);
      }
    } finally {
      checkingAvailability = false;
      if (!disposed) refreshControls();
    }
  }

  function resetConversation() {
    expressionHelp?.reset();
    textChatHistory.length = 0;
    lines.replaceChildren();
    empty.hidden = false;
  }

  function stop(message, state = '') {
    const ending = session;
    session = undefined;
    if (ending) {
      expressionHelp?.reset();
      for (const speech of ending.speechTurns) {
        if (!speech.line.textContent) speech.line.parentElement?.remove();
      }
      empty.hidden = Boolean(lines.querySelector('.live-line:not([hidden])'));
      releaseSession(ending);
    }
    if (message) setStatus(message, state);
    refreshControls();
  }

  function newLine(role, hidden = false) {
    const row = document.createElement('article');
    row.className = `live-line live-line-${role}`;
    row.hidden = hidden;
    const name = document.createElement('span');
    name.textContent = role === 'tutor' ? 'Gia sư' : 'Bạn';
    const content = document.createElement('p');
    content.lang = 'en';
    row.append(name, content);
    lines.append(row);
    if (lines.children.length > 160) lines.firstElementChild.remove();
    return content;
  }

  function showLine(line, text, { draft = false, language } = {}) {
    const atEnd = lines.scrollHeight - lines.clientHeight - lines.scrollTop < 60;
    line.textContent = text.slice(0, 8000);
    if (typeof language === 'string' && /^[a-z]{2,3}(?:-[a-z\d]{2,8})*$/i.test(language)) line.lang = language;
    const row = line.parentElement;
    row.hidden = false;
    row.toggleAttribute('data-live-draft', draft);
    empty.hidden = true;
    if (atEnd) lines.scrollTop = lines.scrollHeight;
  }

  function showTutorNotes(row, { reply, replyVi, better, noteVi, ideas }) {
    const extra = document.createElement('div');
    extra.className = 'live-extra';
    const add = (label, text, lang) => {
      const line = document.createElement('p');
      const name = document.createElement('strong');
      name.textContent = label + ' ';
      const content = document.createElement('span');
      content.lang = lang;
      content.textContent = text;
      line.append(name, content);
      extra.append(line);
      return line;
    };
    const addButton = (parent, label, action) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', action);
      parent.append(button);
      return button;
    };
    if (better) add('Tự nhiên hơn:', better, 'en');
    if (noteVi) add('Vì sao:', noteVi, 'vi');
    const listen = addButton(extra, 'Nghe', () => {
      if (!speakBilingual(reply.replace(/\n+Please try again\.$/, ''))) listen.textContent = 'Thiết bị chưa có giọng đọc';
    });
    if (replyVi) {
      const translation = add('Nghĩa:', replyVi, 'vi');
      translation.hidden = true;
      const toggle = addButton(extra, 'Dịch', () => {
        translation.hidden = !translation.hidden;
        toggle.setAttribute('aria-expanded', String(!translation.hidden));
      });
      toggle.setAttribute('aria-expanded', 'false');
      extra.append(translation);
    }
    if (ideas.length) {
      add('Gợi ý trả lời:', '', 'vi');
      const choices = document.createElement('div');
      choices.className = 'live-ideas';
      choices.lang = 'en';
      for (const idea of ideas) addButton(choices, idea, () => {
        if (textChatBusy) return;
        input.value = idea;
        input.focus();
      });
      extra.append(choices);
    }
    row.append(extra);
    lines.scrollTop = lines.scrollHeight;
  }

  // Voice captions arrive without a translation, so request one only when the learner wants it.
  function addTranslateButton(line) {
    const extra = document.createElement('div');
    extra.className = 'live-extra';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = 'Dịch';
    toggle.setAttribute('aria-expanded', 'false');
    const translation = document.createElement('p');
    translation.lang = 'vi';
    translation.hidden = true;
    extra.append(toggle, translation);
    line.parentElement.append(extra);
    let translated = '';
    const show = visible => {
      translation.hidden = !visible;
      toggle.setAttribute('aria-expanded', String(visible));
    };
    toggle.addEventListener('click', async () => {
      const text = line.textContent.trim().slice(0, 4000);
      if (!text || toggle.disabled) return;
      if (!translation.hidden && translated === text) return show(false);
      if (translated === text) return show(true);
      toggle.disabled = true;
      toggle.textContent = 'Đang dịch…';
      let ai;
      try {
        ai = await learningAI;
        translation.textContent = 'Nghĩa: ' + await ai.translateToVietnamese(text, availabilityRequest.signal);
        translated = text;
      } catch (error) {
        translated = '';
        translation.textContent = ai?.learningAIErrorHint(error) || 'Chưa dịch được. Bạn có thể thử lại.';
      }
      toggle.disabled = false;
      toggle.textContent = 'Dịch';
      show(true);
      translation.scrollIntoView({ block: 'nearest' });
    });
  }

  function newSpeech(current, start) {
    const speech = { start, end: null, lastOffset: null, line: newLine('learner', true), text: '', complete: false, detected: false };
    current.speechTurns.push(speech);
    if (current.speechTurns.length > 12) {
      const oldest = current.speechTurns.shift();
      if (!oldest.line.textContent) oldest.line.parentElement?.remove();
    }
    return speech;
  }

  function markVoiceActivity(current, activity) {
    const offset = audioOffset(activity?.audioOffset);
    const latest = current.speechTurns.at(-1);
    if (activity?.type === 'ACTIVITY_START') {
      const speech = latest && !latest.complete && !latest.detected ? latest : newSpeech(current, offset);
      speech.start ??= offset;
      speech.detected = true;
    } else if (activity?.type === 'ACTIVITY_END' && latest) {
      latest.end = offset;
    }
  }

  function addLearnerTranscript(current, transcription, interim = false) {
    if (!transcription) return;
    const text = typeof transcription.text === 'string' ? transcription.text : '';
    const start = audioOffset(transcription.startOffset);
    // Input captions can arrive before or after the tutor's turn. Match their own audio offsets when present.
    let speech = start === null ? undefined : current.speechTurns.findLast(turn => {
      if (turn.start === null || turn.start > start + 0.15) return false;
      if (turn.end !== null) return start <= turn.end;
      return start <= turn.start + 0.15 || (turn.detected && !turn.complete);
    });
    if (!speech) {
      speech = interim
        ? current.speechTurns.findLast(turn => !turn.complete)
        : current.speechTurns.find(turn => !turn.complete);
    }
    if (!speech && text) speech = newSpeech(current, start);
    if (!speech) return;
    if (interim) {
      if (text && !speech.complete) showLine(speech.line, appendTranscript(speech.text, text), {
        draft: true, language: transcription.languageCode,
      });
      return;
    }
    speech.text = start !== null && speech.lastOffset !== null && start > speech.lastOffset
      ? speech.text + text
      : appendTranscript(speech.text, text);
    if (start !== null) speech.lastOffset = start;
    speech.end ??= audioOffset(transcription.endOffset);
    // Current REST finals need no marker; older SDK shapes may send unfinished deltas first.
    speech.complete = transcription.finished !== false;
    if (speech.text) showLine(speech.line, speech.text, {
      draft: !speech.complete, language: transcription.languageCode,
    });
  }

  function finishTutorTranscript(current, complete) {
    if (complete) current.tutorLine?.parentElement.setAttribute('data-live-final', '');
    current.tutorLine = undefined;
  }

  function addTutorTranscript(current, transcription, interrupted) {
    if (!transcription) return;
    if (typeof transcription.text === 'string' && transcription.text) {
      if (!current.tutorLine) {
        current.tutorLine = newLine('tutor');
        addTranslateButton(current.tutorLine);
      }
      showLine(current.tutorLine, appendTranscript(current.tutorLine.textContent, transcription.text), {
        language: transcription.languageCode,
      });
      current.tutorLine.parentElement.querySelector('.live-extra').hidden = isVietnamese(current.tutorLine.textContent);
    }
    if (transcription.finished) finishTutorTranscript(current, !interrupted);
  }

  function receive(current, event) {
    if (session !== current) return;
    let message;
    try {
      message = JSON.parse(typeof event.data === 'string' ? event.data : decoder.decode(event.data));
    } catch {
      stop('Gia sư trả về dữ liệu âm thanh không đọc được. Bạn có thể thử lại.', 'error');
      return;
    }
    if (message.error) {
      stop('Gia sư từ chối phiên Live. Kiểm tra quyền model, token hoặc hạn mức rồi thử lại.', 'error');
      return;
    }
    if (message.setupComplete && !current.ready) {
      clearTimeout(current.connectionTimeout);
      current.ready = true;
      resetConversation();
      refreshControls();
      sendMessage(current, { realtimeInput: { text: 'Please greet me briefly in English and ask the first question in this conversation practice.' } });
    }
    if (message.goAway) {
      current.goingAway = true;
      refreshControls();
    }
    markVoiceActivity(current, message.voiceActivity);
    const content = message.serverContent;
    if (!content) return;
    addLearnerTranscript(current, content.interimInputTranscription, true);
    addLearnerTranscript(current, content.inputTranscription);
    if (current.closing) return;
    if (content.interrupted) {
      stopPlayback(current);
    }
    addTutorTranscript(current, content.outputTranscription, content.interrupted);
    if (!content.interrupted) {
      try {
        for (const part of content.modelTurn?.parts || []) {
          if (part.inlineData) playPcm(current, part.inlineData);
        }
      } catch {
        stop('Không phát được tiếng của gia sư. Bạn có thể bắt đầu lại phiên.', 'error');
        return;
      }
    }
    if (content.generationComplete || content.interrupted || content.turnComplete) {
      finishTutorTranscript(current, !content.interrupted);
    }
    refreshControls();
  }

  async function begin() {
    if (session || disposed || start.disabled) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext || !window.AudioWorkletNode || !navigator.mediaDevices?.getUserMedia || !window.WebSocket) {
      setStatus('Thiết bị hoặc trình duyệt này chưa hỗ trợ trò chuyện bằng micrô.', 'error');
      return;
    }
    const current = {
      muted: false, ready: false, nextPlayback: 0,
      speechTurns: [], speakers: new Set(), request: new AbortController(),
      update: () => { if (session === current) refreshControls(); }
    };
    session = current;
    retry.hidden = true;
    refreshControls();
    setStatus('Đang mở micrô…', 'connecting');
    let ai;
    try {
      current.context = new AudioContext({ latencyHint: 'interactive' });
      await current.context.resume();
      if (session !== current) return;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      if (session !== current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      current.stream = stream;
      stream.getAudioTracks().forEach(track => track.addEventListener('ended', () => {
        if (session === current && !current.closing) stop('Micrô đã ngắt kết nối. Bạn có thể bắt đầu lại.', 'error');
      }, { once: true }));
      setStatus('Đang kết nối gia sư…', 'connecting');
      await current.context.audioWorklet.addModule(import.meta.url);
      if (session !== current) return;
      current.capture = new AudioWorkletNode(current.context, CAPTURE_PROCESSOR, { channelCount: 1, outputChannelCount: [1] });
      current.source = current.context.createMediaStreamSource(stream);
      // Keep the processor connected without replaying microphone audio to speakers.
      current.silentOutput = current.context.createGain();
      current.silentOutput.gain.value = 0;
      current.source.connect(current.capture);
      current.capture.connect(current.silentOutput).connect(current.context.destination);
      current.capture.onprocessorerror = () => {
        if (session === current) stop('Luồng micrô bị gián đoạn. Bạn có thể bắt đầu lại.', 'error');
      };
      current.capture.port.onmessage = ({ data }) => {
        if (session === current && current.ready && !current.muted && !current.closing && current.socket.bufferedAmount < 131072) {
          if (sendMessage(current, { realtimeInput: { audio: { mimeType: 'audio/pcm;rate=16000', data: encodePcm(data) } } })) {
            current.sentAudio = true;
          }
        }
      };
      current.connectionTimeout = setTimeout(() => {
        if (session === current && !current.ready) stop('Kết nối gia sư mất quá nhiều thời gian. Bạn có thể thử lại.', 'error');
      }, 32_000);
      ai = await learningAI;
      const grant = await ai.requestTutorToken({
        level: level.value, scenario: scenarioText() || undefined, mistakes: recentMistakes(),
      }, current.request.signal);
      if (session !== current) return;
      if (typeof grant?.token !== 'string' || !grant.token || typeof grant.model !== 'string' || !grant.model) {
        throw Object.assign(new Error('Token response was incomplete'), { code: 'invalid_live_token' });
      }
      const expiresIn = Date.parse(grant.expiresAt) - Date.now();
      if (Number.isFinite(expiresIn)) {
        if (expiresIn <= 0) throw new Error('Token has expired');
        current.expiryTimeout = setTimeout(() => {
          if (session === current) stop('Phiên đã hết thời gian. Bạn có thể mở phiên mới.', 'ready');
        }, expiresIn);
      }

      const url = new URL(LIVE_SOCKET);
      url.searchParams.set('access_token', grant.token);
      const socket = new WebSocket(url);
      current.socket = socket;
      socket.binaryType = 'arraybuffer';
      socket.onopen = () => {
        if (session === current) sendMessage(current, { setup: { model: grant.model.startsWith('models/') ? grant.model : `models/${grant.model}` } });
      };
      socket.onmessage = event => receive(current, event);
      socket.onerror = () => {
        if (session === current) stop('Kết nối gia sư gặp lỗi. Bạn có thể thử lại.', 'error');
      };
      socket.onclose = event => {
        if (session === current) {
          if (current.closing) stop('Phiên đã kết thúc.');
          else stop(event.code === 1008 ? 'Gemini từ chối phiên. Hãy kiểm tra quyền truy cập mô hình và hạn mức.'
            : 'Phiên đã đóng. Bạn có thể bắt đầu phiên mới.', event.wasClean ? '' : 'error');
        }
      };
    } catch (error) {
      if (session !== current) return;
      if (error?.code) {
        stop();
        showAIError(error, ai);
      } else {
        stop(microphoneError(error), 'error');
      }
    }
  }

  start.addEventListener('click', begin);
  retry.addEventListener('click', checkAvailability);
  level.addEventListener('change', () => {
    try { localStorage.setItem('speakroom-tutor-level', JSON.stringify(level.value)); } catch {}
    resetConversation();
  });
  scenario.addEventListener('change', () => {
    topicField.hidden = scenario.value !== 'custom';
    if (!topicField.hidden) topic.focus();
    resetConversation();
  });
  topic.addEventListener('change', resetConversation);
  end.addEventListener('click', () => {
    const current = session;
    if (!current?.ready || !current.sentAudio) {
      stop('Phiên đã kết thúc.');
      return;
    }
    current.closing = true;
    expressionHelp?.reset();
    current.stream.getTracks().forEach(track => track.stop());
    stopPlayback(current);
    if (!current.muted) sendMessage(current, { realtimeInput: { audioStreamEnd: true } });
    refreshControls();
    current.transcriptTimeout = setTimeout(() => {
      if (session === current) stop('Phiên đã kết thúc.');
    }, TRANSCRIPT_FLUSH_MS);
  });
  mute.addEventListener('click', () => {
    if (!session?.ready) return;
    session.muted = !session.muted;
    session.stream.getAudioTracks().forEach(track => { track.enabled = !session.muted; });
    session.capture.port.postMessage('reset');
    if (session.muted) sendMessage(session, { realtimeInput: { audioStreamEnd: true } });
    refreshControls();
  });
  // Keep the composer UI out of the AudioWorklet module scope.
  const expressionHelpReady = import('./expression-help.js').then(({ mountExpressionHelp }) => {
    if (!disposed) expressionHelp = mountExpressionHelp({
      input, auto: false, context: expressionContext, signal: availabilityRequest.signal,
      canUse: () => !disposed && !checkingAvailability && (!session || canSendText()),
    });
  }).catch(() => {});

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const current = session;
    const draft = input.value;
    const text = draft.trim();
    if (!text || disposed || checkingAvailability || textChatBusy) return;
    if (!current) {
      textChatBusy = true;
      refreshControls();
      let ai;
      try {
        await expressionHelpReady;
        if (disposed || input.value !== draft) return;
        if (expressionHelp?.needsHelp() && await expressionHelp.intercept()) return;
        if (disposed || input.value !== draft) return;
        setStatus('Gia sư đang suy nghĩ…', 'connecting');
        const context = { level: level.value, scenario: scenarioText() || undefined, text, history: textChatHistory.slice(-24), mistakes: recentMistakes() };
        ai = await learningAI;
        const answer = await ai.chatWithTutor(context, availabilityRequest.signal);
        if (disposed) return;
        showLine(newLine('learner'), text, { language: isVietnamese(text) ? 'vi' : 'en' });
        const tutorLine = newLine('tutor');
        showLine(tutorLine, answer.reply, { language: isVietnamese(answer.reply) ? 'vi' : 'en' });
        showTutorNotes(tutorLine.parentElement, answer);
        if (answer.kind === 'correction') logMistake({ wrong: text, right: answer.corrected, why: answer.noteVi });
        markStudied();
        tutorLine.parentElement.setAttribute('data-live-final', '');
        textChatHistory.push({ role: 'user', text }, { role: 'model', text: answer.reply.slice(0, 700) });
        if (textChatHistory.length > 24) textChatHistory.splice(0, textChatHistory.length - 24);
        if (input.value === draft) {
          expressionHelp?.reset();
          input.value = '';
        }
        signIn.hidden = true;
        setStatus('Đã kết nối gia sư qua tin nhắn', 'ready');
      } catch (error) {
        if (!disposed) showAIError(error, ai);
      } finally {
        textChatBusy = false;
        if (!disposed) refreshControls();
      }
      return;
    }
    if (!canSendText(current) || current.sendingText) return;
    current.sendingText = true;
    try {
      await expressionHelpReady;
      if (!canSendText(current) || input.value !== draft) return;
      if (await expressionHelp?.intercept()) return;
      if (!canSendText(current) || input.value !== draft) return;
      if (sendMessage(current, { realtimeInput: { text } })) {
        showLine(newLine('learner'), text);
        input.value = '';
      }
    } finally {
      current.sendingText = false;
    }
  });

  const handlePageHide = () => stop('Phiên đã kết thúc.');
  window.addEventListener('pagehide', handlePageHide);
  checkAvailability();

  return () => {
    disposed = true;
    window.speechSynthesis?.cancel();
    window.removeEventListener('pagehide', handlePageHide);
    stop();
    expressionHelp?.dispose();
    availabilityRequest.abort();
  };
}
