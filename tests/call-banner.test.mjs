/* v2.53 scroll-away call banner: markup, styles, wiring and null-safety. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { read, html, scripts, loadApp } from './helpers.mjs';

const { run: ev } = loadApp();
const css = read('styles.css');

test('B1. banner markup exists and starts hidden from assistive tech', () => {
  assert.match(html, /id="callBanner"[^>]*aria-hidden="true"/);
  for (const id of ['cbLetter', 'cbNum', 'cbIdx', 'cbText']) assert.match(html, new RegExp('id="' + id + '"'));
});
test('B2. banner script loads after ball.js and is wired from main.js', () => {
  assert.ok(scripts.indexOf('js/ui/call-banner.js') > scripts.indexOf('js/ui/ball.js'));
  assert.match(read('js/main.js'), /wireCallBanner\(\)/);
  assert.match(read('js/ui/ball.js'), /renderCallBanner\(last, co\)/);
});
test('B3. banner sits below modals/scrim, above the dock, respects the top safe area', () => {
  const rule = css.match(/\.callbanner\{[^}]*\}/)[0];
  assert.match(rule, /position:fixed/);
  assert.match(rule, /z-index:35/);
  assert.match(rule, /safe-area-inset-top/);
});
test('B4. banner functions are safe when the DOM is absent', () => {
  assert.doesNotThrow(() => ev('renderCallBanner(52, "x"); syncCallBanner(); wireCallBanner();'));
});
