// Breaks a copy of the repository in different ways, and expects the build to stop each time.
//   npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const site = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(site);

function attempt(breakIt, script = 'build.js') {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-made-simple-'));
  try {
    for (const part of ['README.md', 'lessons', 'assets', 'data', 'site']) fs.cpSync(path.join(root, part), path.join(copy, part), { recursive: true, filter: f => !['node_modules', 'model'].includes(path.basename(f)) });
    fs.symlinkSync(fs.realpathSync(path.join(site, 'node_modules')), path.join(copy, 'site', 'node_modules'), 'junction');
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
stops('a file is missing in the finished site', /path-light\.svg" does not exist/, c => c.remove('_site/assets/path-light.svg'), 'check.js');
stops('a finished page uses a file outside _site', /is outside _site/, c => c.change('_site/index.html', 'assets/path-light.svg', '../assets/path-light.svg'), 'check.js');
