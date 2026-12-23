/* v2.52 hardening: invalid dates, strict import validation, color sanitizing, storage shape, CSP-safe report. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { read, loadApp } from './helpers.mjs';

const { run: ev } = loadApp();
const j = code => JSON.parse(ev(`JSON.stringify(${code})`));

test('H1. fmtTime never throws on an invalid date', () => {
  assert.equal(ev('fmtTime("abc")'), '');
  assert.equal(ev('fmtTime(undefined)'), '');
  assert.notEqual(ev('fmtTime("2026-01-01T10:00:00Z")'), '');
});
test('H2. isoOrNow replaces junk with a valid ISO date', () => {
  assert.equal(ev('isValidISO(isoOrNow("nope"))'), true);
  assert.equal(ev('isoOrNow("2026-01-01T10:00:00Z")'), '2026-01-01T10:00:00Z');
});
test('H3. sanitizers drop invalid timestamps', () => {
  assert.equal(ev('sanitizeTimes(["x"],1).every(isValidISO)'), true);
  assert.equal(ev('sanitizeWinners([{name:"a",ts:"zzz"}]).every(w=>isValidISO(w.ts))'), true);
});
test('H4. isValidBallArray rejects duplicates and more than 75 balls', () => {
  assert.equal(ev('isValidBallArray([1,1])'), false);
  assert.equal(ev('isValidBallArray(Array.from({length:76},(_,i)=>i%75+1))'), false);
  assert.equal(ev('isValidBallArray(Array.from({length:75},(_,i)=>i+1))'), true);
});
test('H5. sanitizeWinners bounds callCount', () => {
  assert.deepEqual(j('sanitizeWinners([{callCount:-5},{callCount:999},{callCount:12}]).map(w=>w.callCount)'), [0, 0, 12]);
});
test('H6. rgbToHex only ever returns strict #rrggbb', () => {
  assert.equal(ev('rgbToHex(\'#fff" autofocus onfocus="x\')'), '#ffffff');
  assert.equal(ev('rgbToHex("#12abEF")'), '#12abEF');
  assert.equal(ev('rgbToHex("rgb(255, 0, 300)")'), '#ff00ff');
  assert.equal(ev('rgbToHex(42)'), '#ffffff');
});
test('H7. winnerNames escapes and skips unnamed', () => {
  assert.deepEqual(j('winnerNames([{name:"<b>"},{name:""},null])'), ['&lt;b&gt;']);
});
test('H8. load() repairs a malformed stored state', () => {
  const { run } = loadApp({ [loadApp().run('STORAGE_KEY')]: JSON.stringify({ called: [1, 1, 99, 'x', 5], winners: 'no', settings: null }) });
  assert.deepEqual(JSON.parse(run('JSON.stringify(S.called)')), [1, 5]);
  assert.equal(run('Array.isArray(S.winners)'), true);
  assert.equal(run('typeof S.settings.letters.B'), 'string');
});
test('H9. report toolbar uses no inline handlers (CSP-safe)', () => {
  const src = read('js/io/report.js');
  assert.equal(/onclick=/.test(src), false);
  assert.equal(/<script>/.test(src), false);
});
test('H10. every board cell / letter header uses the shared letterVars helper', () => {
  assert.equal(/setProperty\('--lc-bg'/.test(read('js/ui/board.js')), false);
});
