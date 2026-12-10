const libraryUrl = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js';
const revision = '794207fec2761281fe63a23a94b7e9f53a4efbc1';

async function configureModelHost(env) {
  const config = new URL('./transcription-model/' + revision + '/config.json', import.meta.url);
  const response = await fetch(config, { method: 'HEAD' }).catch(() => null);
  if (response?.ok && response.headers.get('Content-Type')?.startsWith('application/json')) {
    env.remoteHost = new URL('./', import.meta.url).href;
    env.remotePathTemplate = 'transcription-model/{revision}/';
  }
}

self.addEventListener('message', async ({ data: samples }) => {
  try {
    self.postMessage({ stage: 'loading' });
    const { env, pipeline } = await import(libraryUrl);
    env.allowLocalModels = false;
    env.useBrowserCache = true;
    env.backends.onnx.wasm.numThreads = 1;
    env.backends.onnx.wasm.proxy = false;
    await configureModelHost(env);

    const recognize = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-tiny.en', {
      revision,
      device: 'wasm',
      dtype: 'q8',
    });
    self.postMessage({ stage: 'transcribing' });
    const result = await recognize(samples, {
      chunk_length_s: 25,
      stride_length_s: 4,
      return_timestamps: false,
    });
    self.postMessage({ text: result.text || '' });
  } catch {
    self.postMessage({ error: 'Chưa chép được lời từ bản thu. Hãy thử lại hoặc gõ câu trả lời.' });
  }
});
