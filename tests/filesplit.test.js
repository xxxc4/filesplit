const test = require('node:test');
const assert = require('node:assert/strict');
const { MB, getKind, formatSize, countParts, readPreview } = require('../filesplit.js');

test('detects the file kind from its extension', () => {
  assert.equal(getKind('data.CSV'), 'CSV');
  assert.equal(getKind('my.report.pdf'), 'PDF');
  assert.equal(getKind('README'), 'Other');
  assert.equal(getKind('x.constructor'), 'Other');
});

test('formats sizes', () => {
  assert.equal(formatSize(500), '500 B');
  assert.equal(formatSize(1536), '1.5 KB');
  assert.equal(formatSize(250 * MB), '250.0 MB');
});

test('counts the parts needed', () => {
  assert.equal(countParts(90 * MB, 90), 1);
  assert.equal(countParts(90 * MB + 1, 90), 2);
  assert.equal(countParts(250 * MB, 90), 3);
});

test('rejects an invalid limit', () => {
  for (const limit of [0, -5, NaN]) assert.throws(() => countParts(MB, limit), RangeError);
});

test('preview does not show a broken Arabic character', async () => {
  assert.equal(await readPreview(new Blob(['مرحبا']), 5), 'مر');
});
