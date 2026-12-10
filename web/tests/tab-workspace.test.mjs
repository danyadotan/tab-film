import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = path => readFileSync(resolve(process.cwd(), path), 'utf8');
const hebrew = () => read('public/desk-he/index.html');
const sideline = () => read('public/desk-he/TAB Sideline Hebrew.dc.html');

test('Hebrew desk is the default, English desk and film remain routable', () => {
  const routes = JSON.parse(read('vercel.json')).routes;
  const match = src => routes.find(route => route.src === src);
  assert.equal(match('^/$').headers.Location, '/desk-he/');
  assert.equal(match('^/desk$').headers.Location, '/desk-he/');
  assert.equal(match('^/desk-en/?$').dest, '/desk.html');
  assert.equal(match('^/film$').dest, '/index.html');
  assert.match(read('src/desk/Chrome.tsx'), /href="\/desk-he\/"/);
  assert.match(sideline(), /href="\/desk-en"/);
});

test('Hebrew desk dates are dynamic and refreshed while the demo stays open', () => {
  const html = hebrew();
  assert.match(html, /new Intl\.DateTimeFormat\('he-IL'/);
  assert.match(html, /timeZone: 'Asia\/Jerusalem'/);
  for (let i = 0; i < 4; i++) {
    assert.match(html, new RegExp('deskDate' + i));
  }
  assert.match(html, /setInterval\(\(\) => this\.forceUpdate\(\), 60000\)/);
  assert.match(html, /clearInterval\(this\.dateRefresh\)/);
  assert.doesNotMatch(html, /time="יום ב׳ 5 באוק׳/);
});

test('Nine synthetic agent desks and permissions-first reporting are visible', () => {
  const html = sideline();
  assert.match(html, /רשת הסוכנים הארגונית/);
  assert.match(html, /לא מעקב אחר עובדים/);
  assert.match(html, /דוחות שבועיים מצרפיים בלבד/);
  assert.match(html, /אין חיבור אמיתי/);
  assert.match(html, /prefers-reduced-motion/);
  for (const id of ['A1','A2','B1','B2','B3','M1','M2','E1','E2']) {
    assert.match(html, new RegExp("label: '" + id + "'"));
  }
});

test('Nimrod audio is a prepared cue sheet, not silently advertised as installed', () => {
  const doc = read('docs/nimrod-voice-script-he.md');
  assert.match(doc, /recording \*\*pending\*\*/);
  assert.match(doc, /tab-day-intro\.mp3/);
  assert.match(doc, /tab-close-intro\.mp3/);
});
