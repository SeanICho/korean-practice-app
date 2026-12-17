// Data integrity checks for lessons, study notes, the Bible course and the audio catalog. No browser or server needed.
// Run: node scripts/test-data.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
global.window = {};
for (const f of ['lessons.js', 'notes.js', 'bible.js', 'audio/catalog.js']) require(path.join(root, f));
const lessons = window.LESSONS, notes = window.LINE_NOTES, catalog = window.LESSON_AUDIO, bible = window.BIBLE;
const bibleLessons = bible.units.flatMap(u => u.lessons || []), bibleReady = bibleLessons.filter(l => l.ready);
const HANGUL = /[가-힣]/, LATIN = /[A-Za-z]/;
// Fixed sentences app.js plays (QUOTE, VOICE_TEST). Keep in sync with app.js and generate-lesson-audio.py.
const FIXED = ['천 리 길도 한 걸음부터.', '안녕하세요. 저는 한국어를 배우고 있어요.'];

const results = [];
function check(name, fn) {
  try { fn(); results.push(['PASS', name]); }
  catch (e) { results.push(['FAIL', name, e.message]); }
}

// [Korean, English] pairs: left has Hangul, right has English
const pairList = (v, where) => {
  assert(Array.isArray(v), `${where} must be an array`);
  for (const r of v) {
    assert(Array.isArray(r) && r.length === 2 && r.every(x => typeof x === 'string' && x.trim()), `${where} has a malformed pair: ${JSON.stringify(r)}`);
    assert(HANGUL.test(r[0]), `${where}: Korean column has no Hangul "${r[0]}"`);
    assert(LATIN.test(r[1]), `${where}: English column has no English "${r[1]}"`);
  }
};
// Romanization: plain ASCII letters and punctuation only
const romanOk = r => typeof r === 'string' && r.trim() && /^[A-Za-z][A-Za-z ,.!?'-]*$/.test(r);
// Korean text that gets audio must not contain digits (TTS and native/Sino numbers): write numbers in Hangul
const noDigits = (t, where) => assert(!/\d/.test(t), `${where}: write numbers in Hangul, not digits: "${t}"`);

check('lessons: unique \\w ids and required fields', () => {
  assert(Array.isArray(lessons) && lessons.length > 0);
  const ids = lessons.map(l => l.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate lesson id');
  const req = ['id', 'title', 'scene', 'emoji', 'desc', 'goal', 'lines', 'tip', 'region', 'question', 'choices', 'answer', 'write', 'sample', 'sampleEn', 'speak', 'hint'];
  for (const l of lessons) {
    assert(/^\w+$/.test(l.id), `${l.id}: ids may only use letters, digits and _`);
    for (const k of req) assert(l[k] !== undefined && l[k] !== '', `${l.id} missing ${k}`);
  }
});

check('lessons: lines are [speaker, Korean, English, romanization], at most 10 per lesson', () => {
  for (const l of lessons) {
    assert(l.lines.length >= 2 && l.lines.length <= 10, `${l.id}: 2–10 lines (review ids allow index 0–9)`);
    for (const [i, line] of l.lines.entries()) {
      assert(line.length === 4 && line.every(x => typeof x === 'string' && x.trim()), `${l.id}:${i} malformed`);
      const [, ko, en, roman] = line;
      assert(HANGUL.test(ko) && !LATIN.test(ko), `${l.id}:${i} Korean text must be Hangul only: "${ko}"`);
      assert(LATIN.test(en) && !HANGUL.test(en), `${l.id}:${i} English text must not contain Hangul`);
      assert(romanOk(roman), `${l.id}:${i} romanization must be plain ASCII letters: "${roman}"`);
      noDigits(ko, `${l.id}:${i}`);
    }
    assert(HANGUL.test(l.sample) && LATIN.test(l.sampleEn), `${l.id}: sample (Korean) and sampleEn (English)`);
    noDigits(l.sample, `${l.id} sample`);
  }
});

check('lessons: romanization sentence count matches the Korean', () => {
  const count = t => (t.match(/[.!?]+/g) || []).length;
  for (const l of lessons) for (const [i, [, ko, , roman]] of l.lines.entries()) assert.equal(count(roman), count(ko), `${l.id}:${i} sentence punctuation differs between Korean and romanization`);
});

check('lessons: quiz answer index is valid', () => {
  for (const l of lessons) {
    assert(Array.isArray(l.choices) && l.choices.length >= 2 && l.choices.length <= 3, `${l.id} choices (2–3)`);
    assert(Number.isInteger(l.answer) && l.answer >= 0 && l.answer < l.choices.length, `${l.id} answer out of range`);
    assert.equal(new Set(l.choices).size, l.choices.length, `${l.id} duplicate choices`);
  }
});

check('lessons: unescaped fields contain no HTML special characters', () => {
  for (const l of lessons) for (const k of ['title', 'scene', 'desc', 'goal', 'tip', 'region', 'question', 'write', 'sample', 'sampleEn', 'speak', 'hint', ...l.choices.map((_, i) => i)]) {
    const v = typeof k === 'number' ? l.choices[k] : l[k];
    assert(!/[<>&]/.test(v), `${l.id}.${k} contains < > or &`);
  }
});

check('notes: every dialogue line has exactly one note', () => {
  const keys = lessons.flatMap(l => l.lines.map((_, i) => `${l.id}:${i}`));
  const missing = keys.filter(k => !notes[k]);
  const extra = Object.keys(notes).filter(k => !keys.includes(k));
  assert.deepEqual(missing, [], `missing notes: ${missing.join(', ')}`);
  assert.deepEqual(extra, [], `notes for unknown lines: ${extra.join(', ')}`);
});

check('notes: schema (point, forms, similar, opposite, nuance, examples) with [Korean, English] pairs', () => {
  const allowed = new Set(['point', 'forms', 'similar', 'opposite', 'nuance', 'examples']);
  for (const [k, n] of Object.entries(notes)) {
    for (const f of Object.keys(n)) assert(allowed.has(f), `${k}: unknown field ${f}`);
    assert(typeof n.point === 'string' && n.point.length > 10, `${k}: point missing`);
    if (n.forms) { assert(n.forms.title, `${k}: forms.title`); pairList(n.forms.rows, `${k}.forms.rows`); }
    for (const f of ['similar', 'opposite', 'examples']) if (n[f]) pairList(n[f], `${k}.${f}`);
    if (n.nuance) assert(typeof n.nuance === 'string', `${k}: nuance`);
    assert(n.similar || n.opposite || n.forms, `${k}: needs at least one of forms/similar/opposite`);
    assert(n.examples || n.forms, `${k}: needs examples or forms`);
  }
});

check('audio catalog: every line, sample and fixed sentence has all voices', () => {
  const voices = Object.keys(catalog.voices);
  assert(voices.length >= 1);
  const texts = [...new Set([...lessons.flatMap(l => [...l.lines.map(x => x[1]), l.sample]), ...FIXED])];
  const missing = [];
  for (const t of texts) {
    const e = catalog.entries[t];
    if (!e) { missing.push(`no entry: ${t}`); continue; }
    for (const v of voices) if (!e.files?.[v]) missing.push(`${v}: ${t}`);
  }
  assert.deepEqual(missing, []);
});

check('audio catalog: every referenced mp3 exists and is non-empty', () => {
  const bad = [];
  for (const e of Object.values(catalog.entries)) for (const f of Object.values(e.files)) {
    const p = path.join(root, f);
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) bad.push(f);
  }
  assert.deepEqual(bad, []);
});

check('app.js: fixed sentences match the test list', () => {
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  for (const t of FIXED) assert(app.includes(`'${t}'`), `app.js does not play "${t}"`);
});

// ── Bible course (bible.js) ──
// The Korean is the app's own study translation (published Korean Bibles need permission), so there is no verse cap,
// but the credit must say so and no verse may be repeated.
check('bible: credit says the Korean is the app\'s own study translation', () => {
  assert(/own/.test(bible.credit) && /study translation/.test(bible.credit), 'credit line must state the translation is the app\'s own');
});

check('bible: unique \\w ids and required fields on ready lessons', () => {
  const ids = bibleLessons.map(l => l.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate bible lesson id');
  assert(!ids.some(id => lessons.some(l => l.id === id)), 'bible id collides with a lesson id');
  for (const l of bibleLessons) {
    assert(/^\w+$/.test(l.id) && l.num && l.title && l.refs && /^https:\/\//.test(l.link), `${l.id}: id/num/title/refs/link`);
    if (!l.ready) { assert(!l.verses, `${l.id}: not ready but has verses`); continue; }
    for (const k of ['goal', 'verses', 'words', 'grammar', 'talk', 'write']) assert(l[k], `${l.id} missing ${k}`);
    assert(l.verses.length >= 1 && l.verses.length <= 5, `${l.id}: keep 1–5 verses per mini-lesson`);
    const g = l.grammar;
    assert(g.title && g.point && g.recognize, `${l.id}: grammar text`);
    pairList(g.rows, `${l.id}.grammar.rows`); pairList(g.examples, `${l.id}.grammar.examples`); pairList(l.words, `${l.id}.words`);
    assert(Number.isInteger(g.quiz.answer) && g.quiz.answer >= 0 && g.quiz.answer < g.quiz.choices.length && g.quiz.choices.length <= 3, `${l.id}: quiz`);
    assert.deepEqual(l.talk.map(t => t.kind), ['Daily', 'Daily', 'Faith', 'Faith'], `${l.id}: talk needs 2 Daily + 2 Faith`);
    for (const t of l.talk) {
      assert(t.situation && HANGUL.test(t.ko) && LATIN.test(t.en) && romanOk(t.roman) && t.explain?.length > 30, `${l.id}: talk "${t.ko}" needs situation, Korean, English, romanization and an explanation`);
      pairList(t.parts, `${l.id} parts`); pairList(t.more, `${l.id} more`); pairList([t.reply], `${l.id} reply`);
      assert(t.more.length >= 2, `${l.id}: "${t.ko}" needs at least 2 alternative expressions`);
      for (const [ko] of t.parts) assert(t.ko.includes(ko), `${l.id}: part "${ko}" not in "${t.ko}"`);
      for (const x of [t.ko, ...t.more.map(m => m[0]), t.reply[0]]) noDigits(x, l.id);
    }
    assert(l.write.prompt && HANGUL.test(l.write.frame) && HANGUL.test(l.write.sample) && LATIN.test(l.write.sampleEn), `${l.id}: write`);
  }
});

check('bible: verses are unique and well formed', () => {
  const verses = bibleReady.flatMap(l => l.verses);
  const refs = verses.map(v => v.ref);
  assert.equal(new Set(refs).size, refs.length, `duplicate verse: ${refs.filter((r, i) => refs.indexOf(r) !== i).join(', ')}`);
  for (const v of verses) {
    assert(/^(\d )?[A-Z][a-z]+( [A-Z][a-z]+)* \d+:\d+$/.test(v.ref), `bad ref "${v.ref}"`);
    assert(v.ko.trim() === v.ko && HANGUL.test(v.ko) && !LATIN.test(v.ko), `${v.ref}: Korean text`);
    assert(LATIN.test(v.en) && !HANGUL.test(v.en), `${v.ref}: English translation`);
    assert(romanOk(v.roman), `${v.ref}: romanization`);
    noDigits(v.ko, v.ref);
  }
});

check('bible: every word of every verse has a gloss; predicates have a dictionary form, form label and 5 forms', () => {
  const words = t => t.split(/\s+/).map(w => w.replace(/[.,!?…“”"]/g, '')).filter(Boolean);
  for (const [lemma, entry] of Object.entries(bible.verbs)) {
    assert(HANGUL.test(lemma) && Array.isArray(entry) && LATIN.test(entry[0]) && entry[1].length === 5 && entry[1].every(f => HANGUL.test(f)), `verbs.${lemma} malformed`);
  }
  for (const v of bibleReady.flatMap(l => l.verses)) {
    assert(Array.isArray(v.gloss) && v.gloss.length, `${v.ref}: gloss missing`);
    const covered = new Set();
    for (const g of v.gloss) {
      assert((g.length === 2 || g.length === 4) && g.every(x => typeof x === 'string' && x.trim()), `${v.ref}: malformed gloss ${JSON.stringify(g)}`);
      const [ko, en, lemma, form] = g;
      assert(v.ko.includes(ko), `${v.ref}: "${ko}" not in verse`);
      assert(LATIN.test(en), `${v.ref}: "${ko}" meaning has no English`);
      if (lemma) assert(bible.verbs[lemma] && LATIN.test(form), `${v.ref}: predicate "${ko}" needs a known dictionary form and an English form label`);
      words(ko).forEach(w => covered.add(w));
    }
    const missing = words(v.ko).filter(w => !covered.has(w));
    assert.deepEqual(missing, [], `${v.ref}: words without a gloss`);
  }
});

check('bible: the first ready lesson highlights at least one form in its tables', () => {
  const l = bibleReady[0];
  assert(l.verses.some(v => v.gloss.some(([ko, , lemma]) => lemma && bible.verbs[lemma][1].includes(ko))), 'no glossed form matches its form table');
});

check('bible: every verse, gloss word, word, talk line and sample has audio', () => {
  const voices = Object.keys(catalog.voices), missing = [];
  const texts = bibleReady.flatMap(l => [...l.verses.map(v => v.ko), ...l.verses.flatMap(v => (v.gloss || []).map(g => g[0])), ...l.words.map(w => w[0]), ...l.talk.flatMap(t => [t.ko, ...t.more.map(m => m[0]), t.reply[0]]), l.write.sample]);
  for (const t of texts) for (const v of voices) if (!catalog.entries[t]?.files?.[v]) missing.push(`${v}: ${t}`);
  assert.deepEqual(missing, []);
});

check('deploy: Dockerfile, compose.yaml and .dockerignore include every file index.html loads', () => {
  const compose = fs.readFileSync(path.join(root, 'compose.yaml'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const docker = fs.readFileSync(path.join(root, 'Dockerfile'), 'utf8');
  const ignore = fs.readFileSync(path.join(root, '.dockerignore'), 'utf8').split('\n').map(x => x.trim());
  const srcs = [...html.matchAll(/<script[^>]+src="([^"?]+)/g), ...html.matchAll(/<link[^>]+href="([^"?]+\.css)/g)].map(m => m[1]);
  for (const s of srcs) {
    assert(!s.startsWith('/') && !/^https?:/.test(s), `${s}: use relative paths (GitHub Pages serves the app under /korean-practice-app/)`);
    assert(fs.existsSync(path.join(root, s)), `index.html references missing ${s}`);
    const top = s.split('/')[0];
    assert(docker.includes(` ${s}`) || docker.includes(`COPY ${top}/`), `Dockerfile does not copy ${s}`);
    assert(compose.includes(`./${s}:`) || compose.includes(`./${top}:`), `compose.yaml does not mount ${s}`);
    assert(ignore.includes(`!${s}`) || ignore.includes(`!${top}/`), `.dockerignore does not allow ${s}`);
  }
});

for (const [s, name, msg] of results) console.log(`${s === 'PASS' ? '✓' : '✗'} ${name}${msg ? `\n    ${msg}` : ''}`);
const failed = results.filter(r => r[0] === 'FAIL').length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
