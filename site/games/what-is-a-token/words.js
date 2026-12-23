// The words of this game, one table for each language. game.js has the only copy of the logic.
// `page` has the words that are in game.html: the build writes them there.
// The pieces are real, so the ideas are different words in each language. site/tokenizer.test.js checks them.
const WORDS = {
  en: (() => {
    const pieces = n => `${n} ${n === 1 ? 'brick' : 'bricks'}`;
    return {
      page: {
        title: 'Break the words',
        intro: 'Write any word and break it. These are the real bricks of a small language model, GPT-2.',
        goal: 'Your goal', word: 'Your word', space: 'with a space before, like in the middle of a sentence', ideas: 'Ideas',
        note: 'The dot · marks a space. The number under each piece is its real number in GPT-2. What you write stays on this page.',
      },
      pieces,
      goal: 'Do three missions, and find out why some words break more than others.',
      hello: 'Give me a word, and I will break it into bricks!',
      ideasTitle: 'Ideas:',
      ideas: [['butterfly', 'jellyfish', 'strawberry', 'caterpillar', 'chocolate', 'grasshopper'], ['elephant', 'rhinoceros', 'breakfast', 'abracadabra', 'helicopter', 'hopscotch']],
      missions: {
        long: 'A word with 8 letters or more that is only 1 brick',
        four: 'A word that breaks into 4 bricks or more',
        change: word => `${word ? `“${word}”` : 'Your first word'} again, with one small change, so that it breaks into more bricks`,
      },
      hints: {
        long: 'Write a long word that people use a lot, or pick an idea.',
        four: 'Write a strange or rare word, or pick an idea.',
        change: word => `Change only one thing in “${word}”: take away the space before, use a capital letter, or make a typing mistake.`,
      },
      mission: (n, hint) => `Mission ${n}: ${hint}`,
      won: 'You did it! Keep breaking: try your name. Or start again.',
      go: 'Break it', breaking: 'Breaking…', counting: 'One, two…',
      hit: (n, mission) => `${pieces(n)}! Mission ${mission} is done.`,
      result: n => (n === 1 ? 'It didn’t break! It is only 1 brick.' : `${pieces(n)}!`),
      odd: 'The sign \uFFFD is a part of a letter or a drawing.',
      why: {
        short: letters => `But it has only ${letters} letters.`,
        rare: 'People write this word less, or write it in another way.',
        four: 'I need 4 or more.',
        other: word => `Use “${word}”.`,
      },
      title: 'Three missions done!',
      score: n => `You broke ${n} words to do it.`,
      rows: {
        long: 'It is long, but it has its own brick, because it was common in the texts used to make the bricks.',
        four: 'It has no brick of its own, so it is built from smaller ones.',
        change: 'and for GPT-2 that is another text.',
      },
      changed: { capital: 'You changed a capital letter', letters: 'You changed the letters', space: 'You put a space before it', noSpace: 'You took away the space before it' },
      learned: 'The number of bricks doesn’t depend only on how long a word is. Common words have their own brick, and a space, a capital letter or a mistake can change everything.',
    };
  })(),
  es: (() => {
    const pieces = n => `${n} ${n === 1 ? 'bloque' : 'bloques'}`;
    return {
      page: {
        title: 'Parte las palabras',
        intro: 'Escribe cualquier palabra y pártela. Estos son los bloques reales de un modelo de lenguaje pequeño, GPT-2.',
        goal: 'Tu meta', word: 'Tu palabra', space: 'con un espacio antes, como en medio de una oración', ideas: 'Ideas',
        note: 'El punto · marca un espacio. El número debajo de cada pedazo es su número real en GPT-2. Lo que escribes se queda en esta página.',
      },
      pieces,
      goal: 'Completa tres misiones y descubre por qué unas palabras se parten más que otras.',
      hello: '¡Dame una palabra y la parto en bloques!',
      ideasTitle: 'Ideas:',
      ideas: [['chocolate', 'mariposa', 'hospital', 'elefante', 'material', 'tropical'], ['tomate', 'hipopótamo', 'murciélago', 'tiburón', 'rascacielos', 'ferrocarril']],
      missions: {
        long: 'Una palabra de 8 letras o más que sea 1 solo bloque',
        four: 'Una palabra que se parta en 4 bloques o más',
        change: word => `${word ? `“${word}”` : 'Tu primera palabra'} otra vez, con un solo cambio pequeño, para que se parta en más bloques`,
      },
      hints: {
        long: 'Escribe una palabra larga que sea igual en español y en inglés, o elige una idea.',
        four: 'Escribe una palabra larga que sea muy diferente en inglés, o elige una idea.',
        // `way` is a change that works for this word: see waysToBreak in tokenizer.js.
        change: (word, way, space) => `Cambia una sola cosa en “${word}”. ${{
          space: space ? 'Por ejemplo, quítale el espacio de antes.' : 'Por ejemplo, ponle un espacio antes.',
          capital: 'Por ejemplo, empieza con mayúscula.',
          last: 'Por ejemplo, escríbela sin la última letra.',
          first: 'Por ejemplo, escríbela sin la primera letra.',
          double: 'Por ejemplo, repite la última letra.',
        }[way] ?? 'Por ejemplo, cambia una letra.'}`,
      },
      mission: (n, hint) => `Misión ${n}: ${hint}`,
      won: '¡Lo lograste! Sigue partiendo palabras: prueba con tu nombre. O empieza otra vez.',
      go: 'Partir', breaking: 'Partiendo…', counting: 'Uno, dos…',
      hit: (n, mission) => `¡${pieces(n)}! Misión ${mission} cumplida.`,
      result: n => (n === 1 ? '¡No se partió! Es 1 solo bloque.' : `¡${pieces(n)}!`),
      odd: 'El signo \uFFFD es una parte de una letra o de un dibujo.',
      why: {
        short: letters => `Pero solo tiene ${letters} ${letters === 1 ? 'letra' : 'letras'}.`,
        rare: 'Esta palabra aparecía poco en los textos con que se hicieron los bloques.',
        four: 'Necesito 4 o más.',
        other: word => `Usa “${word}”.`,
      },
      title: '¡Tres misiones cumplidas!',
      score: n => `Partiste ${n} palabras para lograrlo.`,
      rows: {
        long: 'Es larga, pero tiene su propio bloque, porque era común en los textos con que se hicieron los bloques.',
        four: 'No tiene un bloque propio, así que se forma con otros más pequeños.',
        change: 'y para GPT-2 ese ya es otro texto.',
      },
      changed: { capital: 'Cambiaste una mayúscula', letters: 'Cambiaste las letras', space: 'Le pusiste un espacio antes', noSpace: 'Le quitaste el espacio de antes' },
      learned: 'el número de bloques no depende solo de lo larga que es una palabra. Las palabras más comunes en aquellos textos, casi todos en inglés, tienen su propio bloque. Y un espacio, una mayúscula o un error pueden cambiarlo todo.',
    };
  })(),
};
