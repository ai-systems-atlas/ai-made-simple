// The Spanish example of the lesson about writing is invented. This checks that it behaves like the real one.
//   npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = f => fs.readFileSync(new URL(`games/how-does-ai-write/${f}`, import.meta.url), 'utf8');
const { INVENTED, SURPRISE } = vm.runInNewContext(`${['invented.js', 'surprise.js'].map(read).join('\n')};({ INVENTED, SURPRISE })`);

for (const [lang, { tree, surprise }] of Object.entries(INVENTED)) {
  test(`the word game: ${lang}`, () => {
    const paths = [];
    const walk = (node, words) => {
      const chance = node.o.map(([, p]) => p);
      assert.ok(node.o.length >= 3 && new Set(node.o.map(([w]) => w)).size === node.o.length, words);
      assert.ok(chance.every((p, i) => p > 0 && (!i || p < chance[i - 1])), `${words}: from more to less`);
      assert.ok(chance.reduce((a, b) => a + b) < 100, `${words}: less than 100`);
      node.o.forEach(([w], i) => (node.c[i] ? walk(node.c[i], [...words, w]) : paths.push([...words, w])));
    };
    walk(tree, []);
    assert.ok(paths.every(p => p.length === 6 || p.at(-1) === '.'), 'six words, or a period before');
    assert.equal(new Set(paths.map(p => p.join(''))).size, paths.length);
  });
  test(`the surprise dial: ${lang}`, () => {
    assert.deepEqual([...surprise.dial.map(d => d.heat)], [...SURPRISE.dial.map(d => d.heat)]);
    surprise.dial.forEach(({ heat, chance, endings }, i) => {
      assert.equal(endings.length, i ? 12 : 1);
      assert.equal(new Set(endings).size, endings.length);
      const sum = chance.reduce((a, b) => a + b);
      assert.ok(sum <= 100.001 && chance.every((p, k) => !k || p <= chance[k - 1]));
      // The formula: between two words, the logarithm of the ratio is the difference of their scores divided by the temperature.
      if (heat) assert.ok(Math.abs(Math.log(chance[0] / chance[1]) * heat - 0.7) < 1e-9);
      if (i) assert.ok(chance[0] < surprise.dial[i - 1].chance[0], 'the favorite loses with more surprise');
    });
  });
}
