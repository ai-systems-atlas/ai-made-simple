// The lesson about tokens shows real pieces and numbers. This asks the tokenizer of its game for each of them.
//   npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import EXAMPLES from '../source/drawings/tokens.js';

const read = f => fs.readFileSync(new URL(`games/what-is-a-token/${f}`, import.meta.url), 'utf8');
const { tokens, waysToBreak, WORDS } = vm.runInNewContext(`${['merges.js', 'tokenizer.js', 'words.js'].map(read).join('\n')};({ tokens, waysToBreak, WORDS })`, { TextEncoder, TextDecoder });
const cut = text => [...tokens(text)].map(p => p.text);
const inside = word => cut(` ${word}`).map(p => p.trim());

for (const [lang, e] of Object.entries(EXAMPLES)) {
  test(`the pieces of the drawings are real: ${lang}`, () => {
    const text = `${e.sentence[0]} ${e.sentence[1]} ${e.word}`;
    assert.deepEqual(cut(text).map(p => p.trim()), e.sentence);
    assert.deepEqual([...tokens(text)].map(p => p.id), e.ids);
    assert.equal(e.sentence.slice(2).join(''), e.word);
    for (const word of [...e.build, ...e.guess]) assert.deepEqual(inside(word.join('')), word);
  });
  test(`the ideas of the game can win: ${lang}`, () => {
    const [long, four] = WORDS[lang].ideas.map(list => [...list]), one = long.filter(w => inside(w).length === 1);
    assert.ok(one.length >= 2 && one.every(w => w.length >= 8));
    assert.ok(four.filter(w => inside(w).length >= 4).length >= 2);
  });
}
test('the Spanish words that the lesson talks about', () => {
  const is = { ' medusa': [' med', 'usa'], ' gato': [' g', 'ato'], ' chocolate': [' chocolate'], chocolate: ['ch', 'ocolate'], ' hospital': [' hospital'], hospital: ['hospital'], ' tiburón': [' t', 'ibur', 'ón'] };
  for (const [text, pieces] of Object.entries(is)) assert.deepEqual(cut(text), pieces);
  for (const [word, n] of Object.entries({ hipopótamo: 5, murciélago: 5, rascacielos: 5, ferrocarril: 4 })) assert.equal(cut(` ${word}`).length, n, word);
});
test('every first word has a small change that breaks it', () => {
  const { MERGES } = vm.runInNewContext(`${read('merges.js')};({ MERGES })`);
  let n = 0;
  for (const line of MERGES.split('\n')) {
    const piece = line.replace(' ', ''), space = piece[0] === 'Ġ', word = piece.replace('Ġ', '');
    if (!/^[A-Za-z]{8,}$/.test(word) || cut((space ? ' ' : '') + word).length !== 1) continue;
    n++;
    assert.ok(waysToBreak(word, space).length, piece);
  }
  assert.ok(n > 5000);
});
