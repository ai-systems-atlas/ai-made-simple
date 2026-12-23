// Writes the README, the lessons and every drawing. Edit the text or the drawings here, never the files it writes.
//   npm run generate
const { count } = require('./files');
const { setSeed } = require('./drawings/crayon');
const { LANGS, setLang, older } = require('./text/languages');

// The crayon lines shake a little, by chance. Each drawing starts from its own number,
// so it always comes out the same, and changing one drawing doesn't move the others.
const SEEDS = {
  'how-does-a-machine-learn': 331,
  'how-does-ai-write': 775,
  'what-is-a-neural-network': 850,
  'what-is-a-token': 1039,
  'what-is-an-embedding': 1474,
  'what-does-a-transformer-do': 1651,
  'why-does-ai-make-things-up': 1813,
  'what-does-ai-remember': 1966,
  'what-is-rag': 2119,
  'what-is-an-agent': 2365,
  'how-do-many-agents-work-together': 2524,
  'how-do-we-know-it-did-well': 2956,
  'create-your-own-agent': 3298,
  'rule-or-lock': 376,
  path: 2116,
  cover: 232,
  games: 232,
};

const drawings = {
  ...require('./drawings/lessons-1'),
  ...require('./drawings/lessons-2'),
  ...require('./drawings/lessons-3'),
  ...require('./drawings/lessons-4'),
  ...require('./drawings/lessons-5'),
  path: require('./drawings/path'),
  cover: require('./drawings/cover'),
  games: require('./drawings/games'),
};

// Drawings with their own number that belong to a lesson.
const ALSO = { 'create-your-own-agent': ['rule-or-lock'], 'how-does-ai-write': ['cover'] };

const { I, writePages } = require('./text/pages');
writePages();
const make = (name, draw) => {
  if (!SEEDS[name]) throw Error(`Give "${name}" a number in SEEDS, for example ${Math.max(...Object.values(SEEDS)) + 1000}`);
  setSeed(SEEDS[name]);
  draw();
};
for (const [name, draw] of Object.entries(drawings)) make(name, draw);
// The same drawings, with the same crayon lines and other words.
for (const [lang, { text }] of Object.entries(LANGS)) {
  setLang(lang);
  for (const slug of Object.keys(text)) for (const name of [slug, ...(ALSO[slug] ?? [])]) if (drawings[name]) make(name, drawings[name]);
}
setLang('en');
for (const w of older(Object.fromEntries(I))) console.warn(`Warning: ${w}`);
console.log(`${count.changed} files written, ${count.same} already up to date`);
