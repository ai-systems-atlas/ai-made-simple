// English is the main version. This file knows the other languages: their texts, the words inside
// the drawings, and whether a translation is older than the English text it was made from.
const crypto = require('crypto');
const english = { text: require('./lessons').text, steps: require('./screen-reader') };
const LANGS = {
  es: { text: require('./es/lessons').text, steps: require('./es/screen-reader'), drawings: require('./es/drawings') },
};

const HOME = { en: require('./home'), es: require('./es/home') };

let lang = 'en';
const setLang = l => {
  lang = l;
};
// A text that is already in the right language, because each one has its own example: the pieces of a word.
class Own {
  constructor(text) {
    this.text = text;
  }
}
const own = text => new Own(text);
const byLang = table => table[lang];
// The one place where the words of a drawing are translated. Numbers and signs stay the same.
const tr = t => {
  if (t instanceof Own) return t.text;
  t = String(t);
  if (lang === 'en' || !/\p{L}/u.test(t)) return t;
  const found = LANGS[lang].drawings[t];
  if (!found) throw Error(`"${t}" has no translation: add it to source/text/${lang}/drawings.js`);
  return found;
};
const steps = file => (lang === 'en' ? english : LANGS[lang]).steps[file];
const folder = () => (lang === 'en' ? '' : lang);

const hash = parts => crypto.createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0, 12);
const fingerprint = (title, slug) => hash([title, english.text[slug], english.steps[slug]]);
// Warnings, not errors: an older translation is still useful.
const older = (titles, captions) =>
  Object.entries(LANGS).flatMap(([l, { text }]) =>
    [
      ...Object.entries(text).map(([slug, t]) => [slug, t.from, fingerprint(titles[slug], slug)]),
      ['the home page', HOME[l].from, hash([HOME.en, String(HOME.en.page), captions])],
    ]
      .filter(([, from, now]) => from !== now)
      .map(([slug, , now]) => `the English text of ${slug} changed after its "${l}" version. Review source/text/${l}/, and then write from: '${now}'`),
  );
// For a piece of a drawing with words in it that is made once, when the file loads: one copy for each language.
const perLang = make => {
  const copies = Object.fromEntries(
    ['en', ...Object.keys(LANGS)].map(l => {
      setLang(l);
      return [l, make()];
    }),
  );
  setLang('en');
  return () => copies[lang];
};
module.exports = { LANGS, HOME, setLang, tr, steps, folder, older, perLang, own, byLang };
