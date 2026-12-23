// Breaks a copy of the repository in different ways, and expects the build to stop each time.
//   npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const site = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(site);

function fillCopy(copy) {
  for (const part of ['README.md', 'lessons', 'es', 'assets', 'data', 'site']) fs.cpSync(path.join(root, part), path.join(copy, part), { recursive: true, filter: f => !['node_modules', 'model'].includes(path.basename(f)) });
  fs.symlinkSync(fs.realpathSync(path.join(site, 'node_modules')), path.join(copy, 'site', 'node_modules'), 'junction');
}

function attempt(breakIt, script = 'build.js') {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-made-simple-'));
  try {
    fillCopy(copy);
    const run = file => spawnSync(process.execPath, [path.join(copy, 'site', file)], { encoding: 'utf8' });
    if (script === 'check.js') assert.equal(run('build.js').status, 0);
    breakIt({
      change: (file, from, to) => {
        const old = fs.readFileSync(path.join(copy, file), 'utf8');
        assert.ok(old.includes(from), `${file} no longer has "${from}": update this test`);
        fs.writeFileSync(path.join(copy, file), old.replaceAll(from, to));
      },
      remove: file => fs.rmSync(path.join(copy, file)),
    });
    return run(script);
  } finally { fs.rmSync(copy, { recursive: true, force: true }); }
}
const stops = (name, message, breakIt, script) => test(name, () => {
  const { status, stderr } = attempt(breakIt, script);
  assert.equal(status, 1, 'the build should stop');
  assert.match(stderr, message);
});

test('the real repository builds', () => { const r = attempt(() => {}); assert.equal(r.status, 0, r.stderr); });
stops('a drawing is missing', /what-is-rag-dark\.svg" does not exist/, c => c.remove('assets/what-is-rag-dark.svg'));
stops('a link between lessons is broken', /what-is-a-tokenn\.md" does not exist/, c => c.change('lessons/what-is-an-embedding.md', '(what-is-a-token.md)', '(what-is-a-tokenn.md)'));
stops('a link goes to a missing heading', /heading that does not exist/, c => c.change('README.md', '## The path', '## The road'));
stops('the title that places a game changed', /the game goes after "your-turn"/, c => c.change('lessons/what-is-a-token.md', '## Your turn', '## Try it'));
stops('a game has no lesson', /there is no lessons\/how-does-ai-write\.md for this game/, c => c.remove('lessons/how-does-ai-write.md'));
stops('a game uses a name that the player already has', /two things are called "next"/, c => c.change('site/games/what-is-rag/game.html', 'id="exam"', 'id="next"'));
stops('a shared drawing of a game is missing', /robot-actor\.svg/, c => c.remove('site/games/robot-actor.svg'));
stops('the index has a lesson that does not exist', /lessons\/nope\.md" does not exist/, c => c.change('README.md', 'lessons/what-is-rag.md', 'lessons/nope.md'));
stops('the index forgets a lesson', /does not have lessons\/what-is-rag\.md/, c => c.change('README.md', '**[What is RAG?](lessons/what-is-rag.md)**', '**What is RAG?**'));
stops('a lesson has no Spanish version', /es\/lessons\/what-is-rag\.md is missing/, c => c.remove('es/lessons/what-is-rag.md'));
stops('the Spanish index forgets a lesson', /es\/README\.md: the list does not have lessons\/what-is-rag\.md/, c => c.change('es/README.md', '**[¿Qué es RAG?](lessons/what-is-rag.md)**', '**¿Qué es RAG?**'));
stops('a file is missing in the finished site', /path-light\.svg" does not exist/, c => c.remove('_site/assets/path-light.svg'), 'check.js');
stops('a finished page uses a file outside _site', /is outside _site/, c => c.change('_site/index.html', 'assets/path-light.svg', '../assets/path-light.svg'), 'check.js');

stops('a lesson has no title for the search engines', /"what-is-rag" has no title in "es"/, c => c.change('site/search.js', "'what-is-rag': '¿Qué es RAG en IA?',", ''));
stops('two pages have the same title', /has the same title as/, c => c.change('site/search.js', "'what-is-rag': 'What is RAG in AI?'", "'what-is-rag': 'What is a token in AI?'"));
stops('the picture to share is missing', /assets\/es\/share\.png is missing/, c => c.remove('assets/es/share.png'));
stops('a finished page is not in the sitemap', /lessons\/what-is-rag\.html: must be once in sitemap\.xml/, c => c.change('_site/sitemap.xml', '<loc>https://ai-systems-atlas.github.io/ai-made-simple/lessons/what-is-rag.html</loc>', ''), 'check.js');
stops('a page has no canonical address', /_site\/index\.html: needs one canonical link/, c => c.change('_site/index.html', 'rel="canonical"', 'rel="other"'), 'check.js');
stops('a translation does not link back', /es\/index\.html does not link back to it/, c => c.change('_site/es/index.html', 'hreflang="en"', 'hreflang="fr"'), 'check.js');
stops('a page cannot be shared well', /the tag "og:image" is missing/, c => c.change('_site/es/index.html', 'property="og:image"', 'property="og:picture"'), 'check.js');

// A finished copy of the site, for the tests that look at the pages themselves.
async function withSite(look) {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-made-simple-'));
  try {
    fillCopy(copy);
    const built = spawnSync(process.execPath, [path.join(copy, 'site', 'build.js')], { encoding: 'utf8' });
    assert.equal(built.status, 0, built.stderr);
    await look(copy);
  } finally { fs.rmSync(copy, { recursive: true, force: true }); }
}

test('the pages only use relative paths to their own files, so they also open from a folder', () => withSite(copy => {
  const files = fs.readdirSync(path.join(copy, '_site'), { recursive: true }).filter(f => /\.(html|css|js)$/.test(f));
  assert.ok(files.length > 14);
  for (const file of files) {
    const text = fs.readFileSync(path.join(copy, '_site', file), 'utf8');
    if (file.endsWith('.js')) { assert.doesNotMatch(text, /\bfetch\(|XMLHttpRequest|^import /m, `${file} loads something that a browser blocks from a folder`); continue; }
    if (file.endsWith('.html')) assert.doesNotMatch(text, /<script[^>]*type="module"/, `${file} uses a module, and a browser blocks it from a folder`);
    const used = file.endsWith('.css') ? /url\(["']?([^"')]+)/g : /<(?:link|script|img|source)\b[^>]*? (?:src|srcset|href)="([^"]*)"/g;
    // The canonical and alternate links only say an address: the browser loads nothing from them.
    const links = [...text.replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, '').matchAll(used)].map(m => m[1]);
    if (file.endsWith('.html')) assert.ok(links.length, `${file} uses no files: update this test`);
    for (const link of links) assert.doesNotMatch(link, /^(\/|[a-z][a-z+.-]*:(?!image\/|font\/))/i, `${file}: "${link}" is not a relative path`);
    for (const [, link] of text.matchAll(/ href="([^"]*)"/g)) assert.doesNotMatch(link, /^(\/|file:)/i, `${file}: "${link}" is not a relative path`);
  }
}));

test('npm start serves the pages, and nothing outside _site', () => withSite(async copy => {
  const child = spawn(process.execPath, [path.join(copy, 'site', 'serve.js')], { env: { ...process.env, PORT: '0' }, stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    const address = await new Promise((resolve, reject) => {
      let said = '';
      child.stdout.on('data', d => { said += d; const m = said.match(/http:\/\/127\.0\.0\.1:(\d+)\//); if (m) resolve({ host: '127.0.0.1', port: Number(m[1]) }); });
      child.on('error', reject);
      child.on('exit', code => reject(Error(`the server stopped with ${code}`)));
    });
    // The path goes as it is written: fetch() would clean the "..".
    const get = (where, method = 'GET') => new Promise((resolve, reject) => http.request({ ...address, path: where, method, agent: false }, r => {
      const parts = [];
      r.on('data', d => parts.push(d)).on('end', () => resolve({ status: r.statusCode, type: r.headers['content-type'], body: Buffer.concat(parts) }));
    }).on('error', reject).end());

    const lesson = 'lessons/how-does-a-machine-learn.html';
    const page = fs.readFileSync(path.join(copy, '_site', lesson), 'utf8');
    const scripts = [...page.matchAll(/<script src="\.\.\/([^"]+)"/g)].map(m => m[1]);
    assert.ok(scripts.some(s => s.startsWith('games/')), 'the lesson has no game script: update this test');
    for (const [where, file, type] of [['/', 'index.html', 'text/html'], ['/style.css', 'style.css', 'text/css'], ['/assets/cover-light.svg', 'assets/cover-light.svg', 'image/svg+xml'], [`/${lesson}`, lesson, 'text/html'], ...scripts.map(s => [`/${s}`, s, 'text/javascript'])]) {
      const answer = await get(where);
      assert.equal(answer.status, 200, where);
      assert.ok(answer.type.startsWith(type), `${where} is ${answer.type}`);
      assert.ok(answer.body.equals(fs.readFileSync(path.join(copy, '_site', file))), `${where} is not the same as the file`);
    }
    for (const where of ['/../README.md', '/%2e%2e/README.md', '/..%2fREADME.md', '/assets/../../README.md', '/nope.html', '/%', '/%00']) assert.equal((await get(where)).status, 404, where);
    assert.equal((await get('/', 'POST')).status, 405);
  } finally { child.kill(); }
}));

// Generates in a copy, after changing one of its texts.
function generate(file, from, to) {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-made-simple-'));
  try {
    fillCopy(copy);
    fs.cpSync(path.join(root, 'source'), path.join(copy, 'source'), { recursive: true, filter: f => !['node_modules', 'pictures'].includes(path.basename(f)) });
    fs.symlinkSync(fs.realpathSync(path.join(root, 'source', 'node_modules')), path.join(copy, 'source', 'node_modules'), 'junction');
    if (file) {
      const old = fs.readFileSync(path.join(copy, file), 'utf8');
      assert.ok(old.includes(from), `${file} no longer has "${from}": update this test`);
      fs.writeFileSync(path.join(copy, file), old.replace(from, to));
    }
    return spawnSync(process.execPath, [path.join(copy, 'source', 'generate.js')], { encoding: 'utf8' });
  } finally { fs.rmSync(copy, { recursive: true, force: true }); }
}

test('a translation is up to date: no warnings', () => {
  const r = generate();
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotMatch(r.stderr, /changed after/);
});
test('the English text changed after its translation: a warning, and it still generates', () => {
  const r = generate('source/text/lessons.js', 'One photo changes very little.', 'One photo changes almost nothing.');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /the English text of how-does-a-machine-learn changed after its "es" version/);
});
test('a drawing has words without a translation: it stops', () => {
  const r = generate('source/text/es/drawings.js', "'It guesses.'", "'It guesses!'");
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /"It guesses\." has no translation/);
});
stops('a game has words without a translation', /"why\.luck" is missing in "es"/, c => c.change('site/games/how-does-a-machine-learn/words.js', 'luck: (k, v) => `Acertó', 'lucky: (k, v) => `Acertó'));
