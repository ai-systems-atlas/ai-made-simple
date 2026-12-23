// What search engines and social networks read: the address of the site, the title of each page, and how its languages are related.
import fs from 'node:fs';

// The public address, with a slash at the end. For a domain of its own, change only this line.
export const ADDRESS = 'https://ai-systems-atlas.github.io/ai-made-simple/';
const SITE = 'AI Made Simple';

// The title of the browser tab and of the search results. The big title of the page is in the Markdown.
// A question alone gets `explained` after it. One with a second part, in a list, is long enough without it.
const TITLES = {
  en: {
    locale: 'en_US',
    explained: 'Explained with drawings',
    home: 'AI Made Simple: learn how AI works with drawings and games',
    image: 'AI Made Simple. Complex concepts. Simple explanations. A smiling crayon robot holds a pencil.',
    lessons: {
      'how-does-a-machine-learn': 'How does a machine learn?',
      'what-is-a-neural-network': 'What is a neural network?',
      'what-is-a-token': 'What is a token in AI?',
      'how-does-ai-write': 'How does AI write text?',
      'what-is-an-embedding': 'What is an embedding?',
      'what-does-a-transformer-do': 'What does a transformer do in AI?',
      'why-does-ai-make-things-up': ['Why does AI make things up?', 'AI hallucinations'],
      'what-does-ai-remember': ['What does AI remember?', 'The context window'],
      'what-is-rag': 'What is RAG in AI?',
      'what-is-an-agent': 'What is an AI agent?',
      'how-do-many-agents-work-together': 'How do many AI agents work together?',
      'how-do-we-know-it-did-well': ['How do we know if AI did well?', 'AI evaluation'],
      'create-your-own-agent': ['Create your own AI agent without coding'],
    },
  },
  es: {
    locale: 'es_LA',
    explained: 'Explicado con dibujos',
    home: 'AI Made Simple: aprende cómo funciona la IA con dibujos y juegos',
    image: 'AI Made Simple. Conceptos complejos. Explicaciones simples. Un robot de crayón sonríe con un lápiz en la mano.',
    lessons: {
      'how-does-a-machine-learn': '¿Cómo aprende una máquina?',
      'what-is-a-neural-network': '¿Qué es una red neuronal?',
      'what-is-a-token': '¿Qué es un token en IA?',
      'how-does-ai-write': '¿Cómo escribe la IA?',
      'what-is-an-embedding': '¿Qué es un embedding?',
      'what-does-a-transformer-do': '¿Qué hace un transformer en IA?',
      'why-does-ai-make-things-up': ['¿Por qué la IA inventa cosas?', 'Alucinaciones de la IA'],
      'what-does-ai-remember': ['¿Qué recuerda la IA?', 'La ventana de contexto'],
      'what-is-rag': '¿Qué es RAG en IA?',
      'what-is-an-agent': '¿Qué es un agente de IA?',
      'how-do-many-agents-work-together': '¿Cómo trabajan juntos varios agentes de IA?',
      'how-do-we-know-it-did-well': ['¿Cómo saber si la IA lo hizo bien?', 'Evaluación de IA'],
      'create-your-own-agent': ['Crea tu propio agente de IA sin programar'],
    },
  },
};
export const LANGS = Object.keys(TITLES);

const escape = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const folder = lang => (lang === 'en' ? '' : `${lang}/`);
const langOf = page => LANGS.find(l => l !== 'en' && page.startsWith(folder(l))) ?? 'en';
const slugOf = page => page.match(/lessons\/([\w-]+)\.html$/)?.[1];

// The public address of a page of _site. The one of a home page ends in a slash.
export const address = page => ADDRESS + page.replace(/(^|\/)index\.html$/, '$1');
// The same page in each language, and x-default for everybody else. Nothing if it is only in one.
export function alternates(page, pages) {
  const name = page.slice(folder(langOf(page)).length);
  const same = LANGS.map(l => [l, folder(l) + name]).filter(([, p]) => pages.includes(p));
  return same.length < 2 ? [] : [...same, ['x-default', name]].map(([lang, p]) => [lang, address(p)]);
}
export const shareImage = lang => `assets/${folder(lang)}share.png`;

// Each lesson without a title, and each title without a lesson.
export const titleProblems = lessons => LANGS.flatMap(lang => [
  ...lessons.filter(l => !TITLES[lang].lessons[l]).map(l => `site/search.js: "${l}" has no title in "${lang}"`),
  ...Object.keys(TITLES[lang].lessons).filter(l => !lessons.includes(l)).map(l => `site/search.js: "${l}" has a title in "${lang}", but there is no lesson`),
]);
function title(page) {
  const t = TITLES[langOf(page)], slug = slugOf(page);
  if (!slug) return t.home;
  const lesson = t.lessons[slug];
  return `${(Array.isArray(lesson) ? lesson : [lesson, t.explained]).join(' ')} | ${SITE}`;
}

// The tags that go in the head of a page.
export function head(page, about, pages) {
  const lang = langOf(page), t = TITLES[lang], name = title(page), others = alternates(page, pages);
  const meta = (kind, all) => all.map(([k, v]) => `<meta ${kind}="${k}" content="${escape(String(v))}">`);
  return [
    `<title>${escape(name)}</title>`,
    ...meta('name', [['description', about]]),
    `<link rel="canonical" href="${address(page)}">`,
    ...others.map(([l, to]) => `<link rel="alternate" hreflang="${l}" href="${to}">`),
    ...meta('property', [
      ['og:title', name], ['og:description', about], ['og:url', address(page)], ['og:type', slugOf(page) ? 'article' : 'website'], ['og:site_name', SITE],
      ['og:locale', t.locale], ...LANGS.filter(l => l !== lang && others.length).map(l => ['og:locale:alternate', TITLES[l].locale]),
      ['og:image', ADDRESS + shareImage(lang)], ['og:image:type', 'image/png'], ['og:image:width', 1200], ['og:image:height', 630], ['og:image:alt', t.image],
    ]),
    ...meta('name', [['twitter:card', 'summary_large_image'], ['twitter:title', name], ['twitter:description', about], ['twitter:image', ADDRESS + shareImage(lang)], ['twitter:image:alt', t.image]]),
  ].join('\n');
}

export const sitemap = pages => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(p => `<url>
<loc>${address(p)}</loc>
${alternates(p, pages).map(([l, to]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${to}"/>\n`).join('')}</url>`).join('\n')}
</urlset>
`;

// Looks at the finished pages. `text` has the content of each one.
export function searchProblems(out, text) {
  const problems = [], pages = Object.keys(text), titles = {};
  const map = fs.existsSync(`${out}/sitemap.xml`) ? fs.readFileSync(`${out}/sitemap.xml`, 'utf8') : '';
  if (!map) problems.push('_site/sitemap.xml is missing');
  const listed = [...map.matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1]);
  for (const to of listed) if (!pages.some(p => address(p) === to)) problems.push(`_site/sitemap.xml: ${to} is not a page of the site`);
  const others = page => [...text[page].matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)">/g)].map(m => [m[1], m[2]]);
  for (const page of pages) {
    const say = problem => problems.push(`_site/${page}: ${problem}`);
    const canonical = [...text[page].matchAll(/<link rel="canonical" href="([^"]*)">/g)].map(m => m[1]);
    if (canonical.length !== 1 || canonical[0] !== address(page)) say(`needs one canonical link, to ${address(page)}`);
    for (const lang of [...LANGS, 'x-default']) {
      const found = others(page).filter(([l]) => l === lang);
      if (found.length !== 1) { say(`needs one link to its version in "${lang}"`); continue; }
      const other = pages.find(p => address(p) === found[0][1]);
      if (!other) say(`its version in "${lang}" is not a page of the site`);
      else if (lang !== 'x-default' && langOf(other) !== lang) say(`its version in "${lang}" is in another language`);
      else if (!others(other).some(([l, to]) => l === langOf(page) && to === address(page))) say(`${other} does not link back to it`);
    }
    const tag = name => text[page].match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)">`))?.[1];
    for (const name of ['description', 'og:title', 'og:description', 'og:url', 'og:type', 'og:site_name', 'og:locale', 'og:locale:alternate', 'og:image', 'og:image:alt', 'twitter:card', 'twitter:image']) if (!tag(name)) say(`the tag "${name}" is missing`);
    const image = tag('og:image');
    if (image) {
      const file = image.startsWith(ADDRESS) && `${out}/${image.slice(ADDRESS.length)}`;
      if (!file || !fs.existsSync(file)) say(`the picture to share, ${image}, does not exist`);
      else {
        // The width and the height of a PNG are in its first bytes.
        const png = fs.readFileSync(file);
        if (png.toString('latin1', 1, 4) !== 'PNG' || png.readUInt32BE(16) !== Number(tag('og:image:width')) || png.readUInt32BE(20) !== Number(tag('og:image:height'))) say('the picture to share is not a PNG of the size that the page says');
        if (png.length > 300_000) say('the picture to share is too heavy for WhatsApp: 300 KB at most');
      }
    }
    const name = text[page].match(/<title>([^<]*)<\/title>/)?.[1];
    if (!name) say('has no title');
    else if (titles[name]) say(`has the same title as ${titles[name]}`);
    titles[name] ??= page;
    if (listed.filter(l => l === address(page)).length !== 1) say('must be once in sitemap.xml');
  }
  return problems;
}
