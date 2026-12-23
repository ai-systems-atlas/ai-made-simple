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
const { LANGS } = require('./languages');
// The words that every lesson has.
const WORDS = {
  en: { name: 'English', story: 'The same story, one step at a time:', happening: 'What is happening?', remember: 'Remember one thing' },
  es: { name: 'Español', story: 'La misma historia, paso a paso:', happening: '¿Qué está pasando?', remember: 'Recuerda una cosa' },
};
// "English | Español", only in the lessons that exist in more than one language.
const languages = (slug, here) => {
  const all = ['en', ...Object.keys(LANGS).filter(l => LANGS[l].text[slug])];
  if (all.length < 2) return '';
  const up = here === 'en' ? '../' : '../../';
  return `${all.map(l => (l === here ? WORDS[l].name : `[${WORDS[l].name}](${up}${l === 'en' ? '' : `${l}/`}lessons/${slug}.md)`)).join(' | ')}\n\n`;
};
const page = (lang, slug, title, l, links) => {
  const w = WORDS[lang],
    b = lang === 'en' ? '../assets/' : `../../assets/${lang}/`;
  return `${languages(slug, lang)}# ${title}\n\n${l.answer}\n\n${P(b, l.img || slug, l.alt)}\n\n${l.strip ? `${w.story}\n\n${PS(b, (l.img || slug) + '-steps', l.strip)}\n\n` : ''}## ${w.happening}\n\n${l.explain}\n\n${l.body.trim().replace(/\{\{(\S+) \| (.+?)\}\}/g, (_, n, a) => P(b, n, a))}\n\n## ${w.remember}\n\n${l.one}\n\n${l.src ? `<sub>${l.src}</sub>\n\n` : ''}---\n\n${links}\n`;
};
const ready = i => !!L[I[i][0]];
const next = i => {
  const a = i ? I[i - 1] : 0,
    b = I[i + 1];
  return [
    a && ready(i - 1) ? `[← ${a[1]}](${a[0]}.md)` : '',
    '[All questions](../README.md#the-path)',
    b && ready(i + 1) ? `[${b[1]} →](${b[0]}.md)` : '',
  ]
    .filter(Boolean)
    .join(' · ');
};
// In another language, only the lessons that are already there. The home page is still in English.
const nextIn = (lang, i) => {
  const t = LANGS[lang].text,
    [a, b] = [I[i - 1], I[i + 1]].map(x => x && t[x[0]] && [x[0], t[x[0]].title]);
  return [a && `[← ${a[1]}](${a[0]}.md)`, { es: '[Todas las preguntas (en inglés)](../../README.md#the-path)' }[lang], b && `[${b[1]} →](${b[0]}.md)`]
    .filter(Boolean)
    .join(' · ');
};
function writePages() {
  for (const [i, [slug, title]] of I.entries()) {
    const l = L[slug];
    if (!l) continue;
    write(path.join(LESSONS, `${slug}.md`), page('en', slug, title, l, next(i)));
    for (const lang in LANGS) {
      const o = LANGS[lang].text[slug];
      if (o) write(path.join(ROOT, lang, 'lessons', `${slug}.md`), page(lang, slug, o.title, o, nextIn(lang, i)));
    }
  }
  // README: a welcome, then the questions in four stages
  const G = [
    ['How AI learns', 0, 2],
    ['How AI uses words', 2, 6],
    ['What AI gets wrong', 6, 8],
    ['AI that helps you', 8, 12],
  ];
  const link = (i, t) => `[${t || I[i][1]}](lessons/${I[i][0]}.md)`;
  write(
    path.join(ROOT, 'README.md'),
    `<h1 align="center">
${P('assets/', 'cover', 'AI Made Simple. Complex concepts. Simple explanations.')}
</h1>

AI is often explained with difficult words. Here, each idea is explained with something you already know: a cat photo, a toy brick, a messy desk.

**Is it for you?** Yes, if you are curious. You may work in technology and want a simpler explanation, or you may be starting from zero. You don't need math or programming.

**At the end, you will be able to:**

- explain in your own words how AI works
- notice when its answer needs a second look
- create your own agent, a helper that does a task for you

## The path

${P('assets/', 'path', 'A dotted path with twelve small drawings and a robot at the end, one for each question in the list below.')}

The robot starts from zero, like you. In each lesson it picks up something new, and at the end it is ready to work for you.

**Where to start?**

- **New to AI?** Start with question 1 and follow the path.
- **Do you use ChatGPT or Claude?** Read ${link(3)} and ${link(6)}
- **Do you want your own agent?** Read ${link(9)} and then ${link(12, 'create one')}.

${G.map(
  ([t, a, b]) =>
    `### ${t}\n\n${I.slice(a, b)
      .map(([, , e], j) => `${a + j + 1}. **${link(a + j)}** ${e}.`)
      .join('\n')}`,
).join('\n\n')}

★ **${link(12)}.** ${I[12][2]}.

## What is in a lesson?

1. **A drawing** that moves, and a comic with the same story, to read at your own pace.
2. **What is happening?** The same idea in a few words.
3. **Your turn.** A question for you, with the answer explained.
4. **Where it stops working.** Comparisons help, but they are not perfect. We say where they fail.
5. **One thing to remember.**

## Did something confuse you?

Then we can explain it better. [Tell us](../../issues) which part was not clear, or which question you would like to see here.

## Can you use it?

Yes. Share and change the lessons and the drawings, and say that they come from AI Made Simple ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The code is free to use too, with the [MIT license](https://opensource.org/license/mit).

<sub>Part of AI Systems Atlas.</sub>
`,
  );
}
module.exports = { I, ready, writePages };
