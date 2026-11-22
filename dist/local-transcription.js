const sampleRate = 16_000;

async function decodeRecording(blob) {
  const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!OfflineContext) throw new Error('Trình duyệt chưa hỗ trợ chép lời từ bản thu.');
  const context = new OfflineContext(1, 1, sampleRate);
  let buffer;
  try {
    buffer = await context.decodeAudioData(await blob.arrayBuffer());
  } catch {
    throw new Error('Chưa đọc được định dạng bản thu. Bạn có thể nghe lại và gõ câu trả lời.');
  }
  if (buffer.length < sampleRate / 5) throw new Error('Bản thu quá ngắn. Bạn thử nói lại một câu đầy đủ nhé.');
  const samples = new Float32Array(buffer.length);
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const audio = buffer.getChannelData(channel);
    for (let i = 0; i < audio.length; i++) samples[i] += audio[i] / buffer.numberOfChannels;
  }
  const squared = samples.reduce((sum, value) => sum + value * value, 0);
  if (squared / samples.length < 0.00000064) throw new Error('Chưa nghe thấy lời nói rõ trong bản thu.');
  return samples;
}

export async function transcribeRecording(blob, { signal, onProgress } = {}) {
  if (!blob?.size || typeof Worker === 'undefined') throw new Error('Trình duyệt chưa hỗ trợ chép lời từ bản thu.');
  const canceled = () => signal?.reason ?? new DOMException('Đã dừng chép lời.', 'AbortError');
  if (signal?.aborted) throw canceled();
  const samples = await decodeRecording(blob);
  if (signal?.aborted) throw canceled();

  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./local-transcription-worker.js', import.meta.url), { type: 'module' });
    const timeout = window.setTimeout(() => {
      finish(new Error('Bộ chép lời tải quá lâu. Hãy thử lại hoặc gõ câu trả lời.'));
    }, 120_000);
    const abort = () => finish(canceled());

    function finish(error, text) {
      window.clearTimeout(timeout);
      signal?.removeEventListener('abort', abort);
      worker.terminate();
      if (error) reject(error);
      else resolve(text);
    }

    worker.addEventListener('message', ({ data }) => {
      if (data.stage) onProgress?.({ stage: data.stage });
      else if (typeof data.text === 'string') {
        const text = data.text.trim();
        finish(text ? null : new Error('Chưa nhận được lời nói rõ. Bạn có thể nghe lại bản thu.'), text);
      } else if (data.error) finish(new Error(data.error));
    });
    worker.addEventListener('error', () => finish(new Error('Chưa mở được bộ chép lời trên thiết bị này.')));
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) {
      abort();
      return;
    }
    worker.postMessage(samples, [samples.buffer]);
  });
}
