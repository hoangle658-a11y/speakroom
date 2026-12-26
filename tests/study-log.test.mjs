import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';

const store = new Map();
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
  getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, String(value)),
  removeItem: key => store.delete(key), key: index => [...store.keys()][index], get length() { return store.size; },
} });
const log = await import('../dist/study-log.js');
beforeEach(() => store.clear());

test('mistakes are deduplicated and return to the start when repeated', () => {
  assert.equal(log.logMistake({ wrong: 'I from Hanoi', right: 'I am from Hanoi.' }), true);
  const [item] = log.readReview();
  log.gradeReview(item.id, true);
  assert.equal(log.readReview()[0].box, 1);
  assert.equal(log.dueReviews().length, 0);
  log.logMistake({ wrong: 'i from hanoi!', right: 'I am from Hanoi.' });
  const items = log.readReview();
  assert.equal(items.length, 1);
  assert.equal(items[0].times, 2);
  assert.equal(items[0].box, 0);
  assert.equal(log.logMistake({ wrong: 'Hello', right: 'hello.' }), false);
});

test('backup restores learning data and rejects other files without writing', () => {
  log.logMistake({ wrong: 'He go', right: 'He goes' });
  store.set('unrelated', '"secret"');
  const backup = log.exportProgress();
  assert.doesNotMatch(backup, /unrelated/);
  store.clear();
  assert.throws(() => log.importProgress('{"app":"other"}'));
  assert.throws(() => log.importProgress('{"app":"speakroom","data":{"speakroom-a":"1","evil":"1"}}'));
  assert.equal(store.size, 0);
  log.importProgress(backup);
  assert.equal(log.readReview().length, 1);
});

test('language detection separates Vietnamese from English with Vietnamese names', async () => {
  const { isVietnamese } = await import('../dist/study-log.js');
  assert.equal(isVietnamese('Câu đó nghĩa là gì vậy?'), true);
  assert.equal(isVietnamese('Do you like phở for breakfast?'), false);
  assert.equal(isVietnamese(''), false);
});
