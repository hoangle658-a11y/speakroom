// Shared study record: streak events, the learner's mistakes and the spaced-review deck.
export const reviewKey = 'speakroom-review-v1';
const intervals = [0, 1, 3, 7, 16, 35, 70];
const itemLimit = 600;
export const masteredBox = 5;

export function localDate(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function addDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDate(date);
}

export function markStudied() {
  globalThis.dispatchEvent?.(new CustomEvent('speakroom:studied'));
}

const isText = value => typeof value === 'string' && value.trim() !== '';
const isItem = item => item && ['mistake', 'vocab'].includes(item.kind) && isText(item.id) && isText(item.front)
  && isText(item.back) && isText(item.due) && Number.isInteger(item.box) && item.box >= 0 && item.box < intervals.length;

export function readReview() {
  try {
    const saved = JSON.parse(localStorage.getItem(reviewKey));
    return Array.isArray(saved?.items) ? saved.items.filter(isItem) : [];
  } catch {
    return [];
  }
}

function save(items) {
  try {
    localStorage.setItem(reviewKey, JSON.stringify({ items: items.slice(0, itemLimit) }));
    return true;
  } catch {
    return false;
  }
}

const plain = text => text.normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
export const sameAnswer = (left, right) => plain(left) === plain(right);

// Adding a known mistake again means it came back, so it returns to the start of the schedule.
export function logMistake({ wrong, right, why = '' }) {
  if (!isText(wrong) || !isText(right) || sameAnswer(wrong, right)) return false;
  const id = 'mistake:' + plain(wrong).slice(0, 160);
  const items = readReview();
  const known = items.find(item => item.id === id);
  const item = { id, kind: 'mistake', front: wrong.trim().slice(0, 300), back: right.trim().slice(0, 300),
    note: why.trim().slice(0, 600), added: localDate(), due: localDate(), box: 0, times: (known?.times || 0) + 1 };
  return save([item, ...items.filter(entry => entry.id !== id)]);
}

export function addVocabulary(lesson) {
  const items = readReview();
  const known = new Set(items.map(item => item.id));
  const added = lesson.entries.map((entry, index) => ({
    id: 'vocab:' + lesson.id + ':' + index, kind: 'vocab', front: entry.vi, back: entry.en, note: entry.use,
    example: entry.example, exampleVi: entry.exampleVi, added: localDate(), due: localDate(), box: 0,
  })).filter(item => !known.has(item.id));
  if (!added.length) return 0;
  return save([...added, ...items]) ? added.length : -1;
}

export function gradeReview(id, remembered) {
  const items = readReview();
  const item = items.find(entry => entry.id === id);
  if (!item) return;
  item.box = remembered ? Math.min(item.box + 1, intervals.length - 1) : 0;
  item.due = addDays(intervals[item.box]);
  save(items);
}

export function removeReview(id) {
  save(readReview().filter(item => item.id !== id));
}

export function dueReviews() {
  const today = localDate();
  return readReview().filter(item => item.due <= today);
}

export function recentMistakes(limit = 6) {
  return readReview().filter(item => item.kind === 'mistake' && item.box < 3).slice(0, limit)
    .map(item => ({ wrong: item.front, right: item.back }));
}

const backupKeys = /^speakroom-(?!grammar-exam-session)[a-z0-9:-]+$/i;

export function exportProgress() {
  const data = {};
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (backupKeys.test(key)) data[key] = localStorage.getItem(key);
  }
  return JSON.stringify({ app: 'speakroom', version: 1, savedAt: new Date().toISOString(), data }, null, 2);
}

export function importProgress(text) {
  const backup = JSON.parse(text);
  const entries = Object.entries(backup?.app === 'speakroom' && backup.data && typeof backup.data === 'object' ? backup.data : {});
  if (!entries.length) throw new Error('Not a Speakroom backup');
  // Check every entry before writing, so a damaged file changes nothing.
  for (const [key, value] of entries) {
    if (!backupKeys.test(key) || typeof value !== 'string') throw new Error('Not a Speakroom backup');
    JSON.parse(value);
  }
  for (const [key, value] of entries) localStorage.setItem(key, value);
  return entries.length;
}

// A lone name such as "phở" does not make an English sentence Vietnamese.
export function isVietnamese(text) {
  const words = text.normalize('NFC').match(/\p{L}+/gu) ?? [];
  const accented = words.filter(word => /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i.test(word));
  return accented.length > words.length * 0.3;
}

// Tutor replies can hold both languages, so each sentence gets a matching voice.
export function speakBilingual(text) {
  const { speechSynthesis: synth, SpeechSynthesisUtterance: Utterance } = globalThis;
  if (!synth || !Utterance) return false;
  synth.cancel();
  for (const sentence of text.match(/[^.!?\n]+[.!?]*["”’]?/g) ?? []) {
    if (!/\p{L}/u.test(sentence)) continue;
    const utterance = new Utterance(sentence.trim());
    utterance.lang = isVietnamese(sentence) ? 'vi-VN' : 'en-US';
    utterance.rate = 0.92;
    synth.speak(utterance);
  }
  return true;
}

export function speakEnglish(text) {
  const { speechSynthesis: synth, SpeechSynthesisUtterance: Utterance } = globalThis;
  if (!synth || !Utterance) return false;
  const utterance = new Utterance(text.replace(/…/g, ' ').replace(/\s\/\s/g, ', '));
  utterance.lang = 'en-US';
  utterance.rate = 0.92;
  synth.cancel();
  synth.speak(utterance);
  return true;
}
