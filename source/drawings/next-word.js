// The sentence that the robot finishes in the lesson about writing.
// In English, the percentages are real: data/check_numbers.py asks GPT-2. In Spanish the example is invented, and the lesson says so.
// `picks` says which option wins in each turn, and `add` how it is written in the sentence.
module.exports = {
  en: {
    base: ['I', 'like', 'peanut', 'butter', 'and'],
    turns: [
      [
        ['jelly', 52],
        ['chocolate', 3],
        ['cream', 3],
      ],
      [
        ['sandwiches', 14],
        ['comma', 14],
        ['period', 13],
      ],
      [
        ['period', 24],
        ['comma', 21],
        ['and', 6],
      ],
    ],
    picks: [0, 0, 0],
    add: ['jelly', 'sandwiches', '.'],
    // for the comic: the size of the words, and where each row goes
    size: 48,
    row: { top: 112, step: 84, height: 70, text: 51 },
    captions: [
      ['It reads the sentence.', 'It guesses what fits next.', 'It adds one word. Only one!'],
      ['It reads everything again.', 'It guesses. Almost a tie!', 'A little chance decides.'],
      ['It reads everything once more.', 'What fits now?', 'A period. The sentence is done!'],
    ],
    // what each step shows, for the web page's screen reader text
    says: [
      'It reads the sentence: I like peanut butter and.',
      'It guesses what fits next: jelly 52%, chocolate 3%, cream 3%.',
      'It adds one word: jelly. Only one!',
      'It reads everything again: I like peanut butter and jelly.',
      'It guesses. Almost a tie: sandwiches 14%, comma 14%, period 13%.',
      'A little chance decides: sandwiches.',
      'It reads everything once more: I like peanut butter and jelly sandwiches.',
      'What fits now? Period 24%, comma 21%, and 6%.',
      'A period. The sentence is done!',
    ],
  },
  es: {
    base: ['Me', 'gusta', 'el', 'pan', 'con', 'mantequilla', 'y'],
    turns: [
      [
        ['mermelada', 52],
        ['miel', 14],
        ['queso', 5],
      ],
      [
        ['punto', 26],
        ['coma', 24],
        ['de', 23],
      ],
      [
        ['fresa', 61],
        ['uva', 9],
        ['durazno', 7],
      ],
    ],
    picks: [0, 2, 0],
    add: ['mermelada', 'de', 'fresa'],
    size: 40,
    row: { top: 102, step: 68, height: 58, text: 42 },
    captions: [
      ['Lee la oración.', 'Adivina qué palabra sigue.', 'Agrega una palabra. ¡Solo una!'],
      ['Lee todo otra vez.', 'Adivina. ¡Casi un empate!', 'Un poco de suerte decide.'],
      ['Lee todo una vez más.', '¿Qué sigue ahora?', '¡Fresa! Y así sigue.'],
    ],
    says: [
      'Lee la oración: Me gusta el pan con mantequilla y.',
      'Adivina qué palabra sigue: mermelada 52%, miel 14%, queso 5%.',
      'Agrega una palabra: mermelada. ¡Solo una!',
      'Lee todo otra vez: Me gusta el pan con mantequilla y mermelada.',
      'Adivina. Casi un empate: punto 26%, coma 24%, de 23%.',
      'Un poco de suerte decide: de.',
      'Lee todo una vez más: Me gusta el pan con mantequilla y mermelada de.',
      '¿Qué sigue ahora? Fresa 61%, uva 9%, durazno 7%.',
      '¡Fresa! Y así sigue.',
    ],
  },
};
