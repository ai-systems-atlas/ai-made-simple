// builds every Markdown page from one list, so links always match what exists
const path = require('path');
const { ROOT, LESSONS, write } = require('../files');
const P = (b, n, alt) =>
  `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${b}${n}-dark.svg">\n  <img src="${b}${n}-light.svg" alt="${alt}" width="100%">\n</picture>`;
const phone = '(max-width: 640px)';
const PS = (b, n, alt) =>
  P(b, n, alt).replace(
    '<picture>\n',
    `<picture>\n  <source media="${phone} and (prefers-color-scheme: dark)" srcset="${b}${n}-tall-dark.svg">\n  <source media="${phone}" srcset="${b}${n}-tall-light.svg">\n`,
  );
const I = [
  ['how-does-a-machine-learn', 'How does a machine learn?', 'Showing it many cat photos'],
  ['what-is-a-neural-network', 'What is a neural network?', 'A team passing clues'],
  ['what-is-a-token', 'What is a token?', 'Words split into toy bricks'],
  ['how-does-ai-write', 'How does AI write?', 'A game of finish the sentence'],
  ['what-is-an-embedding', 'What is an embedding?', 'A map where similar words are neighbors'],
  ['what-does-a-transformer-do', 'What does a transformer do?', 'A class where words look at each other'],
  ['why-does-ai-make-things-up', 'Why does AI make things up?', 'A student who answers without knowing'],
  ['what-does-ai-remember', 'What does AI remember?', 'A small desk that fills up'],
  ['what-is-rag', 'What is RAG?', 'An open-book exam'],
  ['what-is-an-agent', 'What is an agent?', 'A helper with a toolbox'],
  ['how-do-many-agents-work-together', 'How do many agents work together?', 'A kitchen where everyone has a job'],
  ['how-do-we-know-it-did-well', 'How do we know it did well?', 'A teacher with a checklist'],
  ['create-your-own-agent', 'Create your own agent', 'You explain the job, AI writes the code'],
];
const L = require('./lessons.js').text;
const { LANGS, HOME } = require('./languages');
// The words that every lesson has.
const WORDS = {
  en: { name: 'English', story: 'The same story, one step at a time:', happening: 'What is happening?', remember: 'Remember one thing' },
  es: { name: 'Español', story: 'La misma historia, paso a paso:', happening: '¿Qué está pasando?', remember: 'Recuerda una cosa' },
};
// "English | Español", in every page. `file` is its place inside the folder of each language.
const languages = (file, here) => {
  const up = '../'.repeat(file.split('/').length - (here === 'en' ? 1 : 0));
  return `${['en', ...Object.keys(LANGS)].map(l => (l === here ? WORDS[l].name : `[${WORDS[l].name}](${up}${l === 'en' ? '' : `${l}/`}${file})`)).join(' | ')}\n\n`;
};
const page = (lang, slug, title, l, links) => {
  const w = WORDS[lang],
    b = lang === 'en' ? '../assets/' : `../../assets/${lang}/`;
  return `${languages(`lessons/${slug}.md`, lang)}# ${title}\n\n${l.answer}\n\n${P(b, l.img || slug, l.alt)}\n\n${l.strip ? `${w.story}\n\n${PS(b, (l.img || slug) + '-steps', l.strip)}\n\n` : ''}## ${w.happening}\n\n${l.explain}\n\n${l.body.trim().replace(/\{\{(\S+) \| (.+?)\}\}/g, (_, n, a) => P(b, n, a))}\n\n## ${w.remember}\n\n${l.one}\n\n${l.src ? `<sub>${l.src}</sub>\n\n` : ''}---\n\n${links}\n`;
};
const ready = i => !!L[I[i][0]];
const titleIn = (lang, slug) => (lang === 'en' ? I.find(([s]) => s === slug)[1] : LANGS[lang].text[slug].title);
const next = (lang, i) => {
  const [a, b] = [I[i - 1], I[i + 1]].map(x => x && [x[0], titleIn(lang, x[0])]);
  return [a && `[← ${a[1]}](${a[0]}.md)`, `[${HOME[lang].all}](../README.md#${HOME[lang].path})`, b && `[${b[1]} →](${b[0]}.md)`]
    .filter(Boolean)
    .join(' · ');
};
// The home page: a welcome, then the questions in four stages.
const STAGES = [
  [0, 2],
  [2, 6],
  [6, 8],
  [8, 12],
];
const welcome = lang => {
  const h = HOME[lang],
    b = lang === 'en' ? 'assets/' : `../assets/${lang}/`,
    link = (slug, text) => `[${text || titleIn(lang, slug)}](lessons/${slug}.md)`,
    caption = i => (lang === 'en' ? I[i][2] : h.captions[I[i][0]]);
  const list = STAGES.map(
    ([from, to], s) =>
      `### ${h.stages[s]}\n\n${I.slice(from, to)
        .map(([slug], j) => `${from + j + 1}. **${link(slug)}** ${caption(from + j)}.`)
        .join('\n')}`,
  );
  list.push(`★ **${link(I[12][0])}.** ${caption(12)}.`);
  return (
    languages('README.md', lang) +
    h.page({
      cover: P(b, 'cover', h.cover),
      map: P(b, 'path', h.map),
      link,
      list: list.join('\n\n'),
      issues: `${lang === 'en' ? '' : '../'}../../issues`,
    })
  );
};
function writePages() {
  for (const [i, [slug, title]] of I.entries()) {
    const l = L[slug];
    if (!l) continue;
    write(path.join(LESSONS, `${slug}.md`), page('en', slug, title, l, next('en', i)));
    for (const lang in LANGS) {
      const o = LANGS[lang].text[slug];
      if (o) write(path.join(ROOT, lang, 'lessons', `${slug}.md`), page(lang, slug, o.title, o, next(lang, i)));
    }
  }
  for (const lang of ['en', ...Object.keys(LANGS)]) write(path.join(ROOT, lang === 'en' ? '' : lang, 'README.md'), welcome(lang));
}
module.exports = { I, ready, writePages };
