// The real GPT-2 tokenizer. MERGES (in merges.js) lists which letters to glue, most useful first.
const { tokens, waysToBreak } = (() => {
// GPT-2 writes each byte as one visible character
const bytes = [];
for (const [a, b] of [[33, 126], [161, 172], [174, 255]]) for (let i = a; i <= b; i++) bytes.push([i, i]);
let extra = 256;
for (let i = 0; i < 256; i++) if (!bytes.some(([b]) => b === i)) bytes.push([i, extra++]);
const toChar = {}, toByte = {}, ids = new Map();
bytes.forEach(([b, code], i) => { const c = String.fromCodePoint(code); toChar[b] = c; toByte[c] = b; ids.set(c, i); });
const rank = new Map();
MERGES.split('\n').forEach((line, i) => { rank.set(line, i); ids.set(line.replace(' ', ''), 256 + i); });

const split = word => {
  let parts = [...new TextEncoder().encode(word)].map(b => toChar[b]);
  for (;;) {
    let best = Infinity, at = -1;
    for (let i = 0; i < parts.length - 1; i++) {
      const r = rank.get(parts[i] + ' ' + parts[i + 1]);
      if (r < best) { best = r; at = i; }
    }
    if (at < 0) return parts;
    const [a, b] = [parts[at], parts[at + 1]], out = [];
    for (let i = 0; i < parts.length; i++) {
      if (parts[i] === a && parts[i + 1] === b) { out.push(a + b); i++; } else out.push(parts[i]);
    }
    parts = out;
  }
};
const PARTS = /'s|'t|'re|'ve|'m|'ll|'d| ?\p{L}+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu;
const tokens = text => (text.match(PARTS) || []).flatMap(split).map(p => ({ id: ids.get(p), text: new TextDecoder().decode(new Uint8Array([...p].map(c => toByte[c]))) }));
// Small changes that break a word in more pieces, to give a hint that really works.
const waysToBreak = (word, space) => {
  const count = (w, s) => tokens((s ? ' ' : '') + w).length, now = count(word, space);
  const tries = { space: [word, !space], capital: [word[0].toUpperCase() + word.slice(1), space], last: [word.slice(0, -1), space], first: [word.slice(1), space], double: [word + word.at(-1), space] };
  return Object.keys(tries).filter(k => (k !== 'capital' || tries[k][0] !== word) && count(...tries[k]) > now);
};
return { tokens, waysToBreak };
})();
