/* Audit additions: pure-logic gaps (import sanitizers, exports, patterns, columns, contrast, packs, helpers). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { read, html, loadApp } from './helpers.mjs';

const { run: ev } = loadApp();
const j = code => JSON.parse(ev(`JSON.stringify(${code})`));
const reset = () => ev('S=defaultState();');

// ---- isValidBallArray ---------------------------------------------------------------------
test('C1. isValidBallArray accepts a plain list of balls 1-75', () => assert.equal(ev('isValidBallArray([1,2,75])'), true));
test('C2. isValidBallArray accepts empty array', () => assert.equal(ev('isValidBallArray([])'), true));
test('C3. isValidBallArray rejects 0 and 76', () => {
  assert.equal(ev('isValidBallArray([0])'), false);
  assert.equal(ev('isValidBallArray([76])'), false);
});
test('C4. isValidBallArray rejects floats, strings and NaN', () => {
  assert.equal(ev('isValidBallArray([1.5])'), false);
  assert.equal(ev("isValidBallArray(['3'])"), false);
  assert.equal(ev('isValidBallArray([NaN])'), false);
});
test('C5. isValidBallArray rejects non-arrays', () => {
  for (const v of ['null', 'undefined', '"abc"', '{length:2}', '5']) assert.equal(ev(`isValidBallArray(${v})`), false, v);
});
test('C6. isValidBallArray rejects arrays over MAX_IMPORT_ITEMS', () =>
  assert.equal(ev('isValidBallArray(new Array(MAX_IMPORT_ITEMS+1).fill(1))'), false));

// ---- sanitizeWinners ----------------------------------------------------------------------
test('C7. sanitizeWinners returns [] for non-arrays', () => {
  assert.deepEqual(j('sanitizeWinners(null)'), []);
  assert.deepEqual(j('sanitizeWinners("x")'), []);
});
test('C8. sanitizeWinners keeps a valid winner record', () => {
  const [w] = j(`sanitizeWinners([{name:'Ann',pattern:'X',ts:'2026-01-01T00:00:00.000Z',callCount:12,lastBall:7}])`);
  assert.equal(w.name, 'Ann'); assert.equal(w.callCount, 12); assert.equal(w.lastBall, 7);
});
test('C9. sanitizeWinners truncates long names to 120 chars', () => {
  const [w] = j(`sanitizeWinners([{name:'a'.repeat(500)}])`);
  assert.equal(w.name.length, 120);
});
test('C10. sanitizeWinners replaces out-of-range lastBall', () => {
  const [w] = j(`sanitizeWinners([{lastBall:99}])`);
  assert.ok(!(w.lastBall >= 1 && w.lastBall <= 75 && w.lastBall === 99));
});
test('C11. sanitizeWinners tolerates junk entries without throwing', () =>
  assert.doesNotThrow(() => ev('sanitizeWinners([null, 5, "x", {}, []])')));
test('C12. sanitizeWinners caps list at MAX_IMPORT_ITEMS', () =>
  assert.equal(ev('sanitizeWinners(new Array(MAX_IMPORT_ITEMS+50).fill({name:"a"})).length'), 5000));

// ---- sanitizeTimes / sanitizeStrings ------------------------------------------------------
test('C13. sanitizeTimes never pads beyond the input length', () => assert.equal(ev("sanitizeTimes(['2026-01-01T00:00:00Z'], 4).length"), 1));
test('C14. sanitizeTimes replaces non-string entries with ISO timestamps', () => {
  const t = j('sanitizeTimes([5, null], 3)');
  assert.equal(t.length, 2);
  for (const x of t) assert.ok(!Number.isNaN(Date.parse(x)), x);
});
test('C15. sanitizeTimes trims overly long input', () => assert.equal(ev("sanitizeTimes(['a','b','c','d'], 2).length"), 2));
test('C16. sanitizeTimes returns [] for non-array input', () => assert.deepEqual(j('sanitizeTimes(null, 3)'), []));
test('C17. sanitizeStrings returns [] for non-array input', () => {
  assert.deepEqual(j("sanitizeStrings(null, 2, 'Fallback')"), []);
});
test('C18. sanitizeStrings keeps good strings and replaces bad ones', () => {
  assert.deepEqual(j("sanitizeStrings(['A', 5], 2, 'F')"), ['A', 'F']);
});
test('C19. sanitizeStrings truncates to 120 chars', () => assert.equal(ev("sanitizeStrings(['z'.repeat(300)], 1, 'F')[0].length"), 120));

// ---- sanitizeHistory ----------------------------------------------------------------------
test('C20. sanitizeHistory returns [] for non-arrays', () => assert.deepEqual(j('sanitizeHistory({})'), []));
test('C21. sanitizeHistory drops games with an invalid order', () =>
  assert.equal(ev('sanitizeHistory([{order:[0,1]},{order:"x"}]).length'), 0));
test('C22. sanitizeHistory keeps a valid game and recomputes calls from order', () => {
  const [g] = j(`sanitizeHistory([{ended:'2026-01-01T00:00:00Z',calls:999,order:[5,6,7],pattern:'X'}])`);
  assert.equal(g.calls, 3); assert.deepEqual(g.order, [5, 6, 7]); assert.equal(g.pattern, 'X');
});
test('C23. sanitizeHistory never lets times/patterns exceed the order length', () => {
  const [g] = j(`sanitizeHistory([{order:[1,2],pattern:'P',times:['a','b','c'],patterns:['x','y','z']}])`);
  assert.equal(g.times.length, 2); assert.equal(g.patterns.length, 2);
});
test('C24. sanitizeHistory counts sanitized winners', () => {
  const [g] = j(`sanitizeHistory([{order:[1],winnerRecs:[{name:'a'},{name:'b'}]}])`);
  assert.equal(g.winners, 2);
});

// ---- columns / letters --------------------------------------------------------------------
test('C25. letterFor covers the five column boundaries', () => {
  const m = { 1: 'B', 15: 'B', 16: 'I', 30: 'I', 31: 'N', 45: 'N', 46: 'G', 60: 'G', 61: 'O', 75: 'O' };
  for (const [n, l] of Object.entries(m)) assert.equal(ev(`letterFor(${n})`), l, n);
});
test('C26. colOf maps boundaries to 0-4', () => {
  const m = { 1: 0, 15: 0, 16: 1, 31: 2, 46: 3, 61: 4, 75: 4 };
  for (const [n, c] of Object.entries(m)) assert.equal(ev(`colOf(${n})`), c, n);
});
test('C27. letterFor and colOf agree for every ball', () =>
  assert.equal(ev('Array.from({length:75},(_,i)=>i+1).every(n=>LETTERS[colOf(n)]===letterFor(n))'), true));
test('C28. each column holds exactly 15 balls', () => {
  const counts = j('(()=>{const c=[0,0,0,0,0];for(let n=1;n<=75;n++)c[colOf(n)]++;return c})()');
  assert.deepEqual(counts, [15, 15, 15, 15, 15]);
});

// ---- patterns -----------------------------------------------------------------------------
test('C29. Four Corners involves only B and O columns', () => {
  reset(); ev("S.pattern='four_corners'; invalidatePatternCache();");
  assert.deepEqual(j('[...involvedColumns()].sort()'), [0, 4]);
});
test('C30. Blackout involves every column (null = all)', () => {
  reset(); ev("S.pattern='blackout'; invalidatePatternCache();");
  assert.equal(ev('involvedColumns()'), null);
});
test('C31. Letter T with free space still touches all columns', () => {
  reset(); ev("S.pattern='letter_t'; invalidatePatternCache();");
  assert.equal(ev('involvedColumns()'), null);
});
test('C32. Postage Stamp involves only the G and O columns', () => {
  reset(); ev("S.pattern='postage'; invalidatePatternCache();");
  assert.deepEqual(j('[...involvedColumns()].sort()'), [3, 4]);
});
test('C33. unknown pattern id falls back to Any Line', () => {
  reset(); ev("S.pattern='does_not_exist'; invalidatePatternCache();");
  assert.equal(ev('currentPatternDef().name'), ev('PATTERNS.any_line.name'));
});
test('C34. custom pattern resolves by id and copies its cells', () => {
  reset(); ev("S.customPatterns=[{id:'q',name:'Mine',cells:[[0,0],[1,1]]}]; S.pattern='custom:q'; invalidatePatternCache();");
  assert.equal(ev('currentPatternDef().name'), 'Mine');
  assert.deepEqual(j('patternCells(currentPatternDef())'), [[0, 0], [1, 1]]);
});
test('C35. a custom pattern in column B only limits eligible balls to 1-15', () => {
  reset(); ev("S.customPatterns=[{id:'b',name:'B',cells:[[0,0],[1,0]]}]; S.pattern='custom:b'; S.settings.limitDraw=true; save(); invalidateEligible();");
  assert.ok(j('eligibleBalls()').every(n => n >= 1 && n <= 15));
});
test('C36. limitDraw off makes all 75 balls eligible regardless of pattern', () => {
  reset(); ev("S.pattern='four_corners'; S.settings.limitDraw=false; save(); invalidateEligible();");
  assert.equal(ev('eligibleBalls().length'), 75);
});
test('C37. eligibleBalls excludes already-called balls', () => {
  reset(); ev("S.settings.limitDraw=false; S.called=[1,2,3]; invalidateEligible();");
  const e = j('eligibleBalls()');
  assert.equal(e.length, 72); assert.ok(!e.includes(2));
});
test('C38. every built-in pattern has a name and either cells or a meta kind', () => {
  assert.equal(ev('Object.values(PATTERNS).every(p=>p.name && (p.cells || p.meta))'), true);
});
test('C39. every built-in pattern cell is inside the 5x5 grid', () => {
  assert.equal(ev('Object.values(PATTERNS).filter(p=>p.cells).every(p=>p.cells.every(([r,c])=>r>=0&&r<5&&c>=0&&c<5))'), true);
});
test('C40. Blackout covers all 25 cells with no duplicates', () => {
  assert.equal(ev('new Set(PATTERNS.blackout.cells.map(c=>c.join())).size'), 25);
});

// ---- contrast / color ---------------------------------------------------------------------
test('C41. contrast of black on white is 21:1', () => assert.ok(Math.abs(ev("_contrast('#000000','#ffffff')") - 21) < 0.01));
test('C42. contrast of a color with itself is 1:1', () => assert.ok(Math.abs(ev("_contrast('#336699','#336699')") - 1) < 1e-9));
test('C43. contrast is symmetric', () => assert.equal(ev("_contrast('#123456','#fedcba')"), ev("_contrast('#fedcba','#123456')")));
test('C44. bestTextOn picks black on white and white on black', () => {
  assert.equal(ev("bestTextOn('#ffffff')"), '#000000');
  assert.equal(ev("bestTextOn('#000000')"), '#ffffff');
});
test('C45. bestTextOn falls back to black for missing input', () => assert.equal(ev('bestTextOn(null)'), '#000000'));
test('C46. 3-digit hex and 6-digit hex have equal luminance', () => assert.equal(ev("_luminance('#fff')"), ev("_luminance('#ffffff')")));
test('C47. _mix endpoints return the inputs', () => {
  assert.equal(ev("_mix('#102030','#ffffff',0)"), '#102030');
  assert.equal(ev("_mix('#102030','#ffffff',1)"), '#ffffff');
});
test('C48. _mix midpoint of black and white is mid-grey', () => assert.equal(ev("_mix('#000000','#ffffff',0.5)"), '#808080'));
test('C49. accessibleColor leaves already-passing colors unchanged', () =>
  assert.equal(ev("accessibleColor('#000000',['#ffffff'],AA_TARGET)"), '#000000'));
test('C50. accessibleColor result meets the AA target', () => {
  const c = ev("accessibleColor('#aaaaaa',['#ffffff'],AA_TARGET)");
  assert.ok(ev(`_contrast('${c}','#ffffff')`) >= 4.5);
});

// ---- helpers ------------------------------------------------------------------------------
test('C51. clampNum clamps below, above and passes through', () => {
  assert.equal(ev('clampNum(1,3,60,10)'), 3);
  assert.equal(ev('clampNum(99,3,60,10)'), 60);
  assert.equal(ev('clampNum(20,3,60,10)'), 20);
});
test('C52. clampNum uses the fallback for NaN/undefined', () => {
  assert.equal(ev('clampNum(NaN,3,60,10)'), 10);
  assert.equal(ev('clampNum(undefined,3,60,10)'), 10);
});
test('C53. esc escapes all five HTML-significant characters', () => assert.equal(ev(`esc('<&>"\\'')`), '&lt;&amp;&gt;&quot;&#39;'));
test('C54. esc turns null/undefined into an empty string', () => {
  assert.equal(ev('esc(null)'), ''); assert.equal(ev('esc(undefined)'), '');
});
test('C55. stamp is YYYYMMDD-HHMM', () => assert.match(ev('stamp()'), /^\d{8}-\d{4}$/));

// ---- packs / exports / state --------------------------------------------------------------
test('C56. enabledPacks defaults to every pack when settings are missing', () =>
  assert.deepEqual(j('enabledPacks({})'), j('PACK_ORDER.slice()')));
test('C57. togglePack refuses unknown packs', () => { reset(); assert.equal(ev("togglePack('nope',true)"), false); });
test('C58. togglePack refuses to switch off the last remaining pack', () => {
  reset(); ev("PACK_ORDER.slice(1).forEach(k=>togglePack(k,false));");
  assert.equal(ev('togglePack(PACK_ORDER[0],false)'), false);
});
test('C59. buildSessionObject distinguishes game vs night exports', () => {
  reset();
  assert.equal(ev('buildSessionObject(false).kind'), 'bingo-session');
  assert.equal(ev('buildSessionObject(true).kind'), 'bingo-night');
  assert.deepEqual(j('buildSessionObject(true).games'), []);
});
test('C60. toCSV lists each call with letter and number, and the winners header', () => {
  reset(); ev("S.called=[3,20]; S.callTimes=[new Date().toISOString(),new Date().toISOString()]; S.callPatterns=['A','B']; S.winners=[{pattern:'X',callCount:2,lastBall:20,ts:new Date().toISOString()}];");
  const csv = ev('toCSV()');
  assert.match(csv, /1,B,3,/); assert.match(csv, /2,I,20,/);
  assert.match(csv, /winner_pattern,call_count,last_ball,time/);
  assert.match(csv, /"X",2,20,/);
});
