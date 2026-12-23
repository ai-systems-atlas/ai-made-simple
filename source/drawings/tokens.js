// The examples of the lesson about tokens. They are real: GPT-2 cuts these words in these pieces.
// `sentence` is a whole text and `ids` its numbers. The other words are in the middle of a sentence, with a space before.
module.exports = {
  en: {
    word: 'jellyfish',
    sentence: ['I', 'like', 'jelly', 'fish'],
    ids: [40, 588, 27644, 11084],
    build: [
      ['star', 'fish'],
      ['cat', 'fish'],
      ['jelly', 'bean'],
      ['snow', 'man'],
    ],
    guess: [['cat'], ['butterfly'], ['snow', 'man'], ['hipp', 'opot', 'amus']],
  },
  es: {
    word: 'medusa',
    sentence: ['El', 'robot', 'med', 'usa'],
    ids: [9527, 9379, 1117, 22064],
    build: [
      ['bl', 'usa'],
      ['com', 'ida'],
      ['med', 'ida'],
      ['med', 'alla'],
    ],
    guess: [['sol'], ['chocolate'], ['to', 'mate'], ['mar', 'ip', 'osa']],
  },
};
