// The built site, the language to test, and a folder for the pictures of each page (git ignores it).
//   node source/test/games.js             every game, in English
//   node source/test/games.js es          every game that is in Spanish
//   node source/test/games.js es machine  one game
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const FOLDER = path.join(__dirname, '..', '..', '_site') + path.sep;
const PLACES = { en: 'lessons/', es: 'es/lessons/' };
const args = process.argv.slice(2);
const LANG = args.find(a => a in PLACES) ?? 'en';
const ONLY = args.find(a => a !== LANG);
const PLACE = PLACES[LANG];
const LESSONS = fs.readdirSync(FOLDER + PLACE).map(f => f.replace('.html', ''));

// Words that only English has. One of them on a Spanish page is a text that nobody translated.
const ENGLISH = /\b(the|and|you|your|it|is|are|of|to|with|what|this|not|from)\b/gi;
// What a person reads or hears: the text, the names for screen readers, and the words that CSS adds.
const leftovers = async (page, root = 'body') => {
  if (LANG === 'en') return [];
  const text = await page.evaluate(root => {
    const all = [...document.querySelector(root).querySelectorAll('*')].filter(e => !/^(script|style)$/i.test(e.tagName));
    const css = all.flatMap(e => ['::before', '::after'].map(p => getComputedStyle(e, p).content)).filter(c => /^"/.test(c));
    const names = all.flatMap(e => ['aria-label', 'alt', 'title', 'placeholder'].map(a => e.getAttribute(a) || ''));
    const words = all.flatMap(e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data));
    return [document.title, ...css, ...names, ...words].join('\n');
  }, root);
  // "to" is also a piece of "tomate" in the token lesson, and the transformer lesson names the English word "it".
  return text.split('\n').filter(l => l.replace('to y mate', '').replace('"it", la palabra', '').match(ENGLISH));
};

module.exports = { FOLDER, SITE: pathToFileURL(FOLDER).href, PICTURES: path.join(__dirname, 'pictures') + path.sep, LANG, ONLY, PLACE, LESSONS, leftovers, words: require('./words')[LANG] };
