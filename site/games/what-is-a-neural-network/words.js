// The words of this game, one table for each language. game.js has the only copy of the logic.
// `page` has the words that are in game.html: the build writes them there.
const WORDS = {
  en: (() => {
    const ANIMALS = { cat: 'cat', dog: 'dog', rabbit: 'rabbit', owl: 'owl' };
    const CLUES = ['pointed ears', 'whiskers', 'barks'];
    const list = clues => clues.map(i => CLUES[i]).join(', ').replace(/, ([^,]*)$/, ' and $1');
    return {
      page: {
        title: 'Turn on the light',
        intro: 'This is one helper of the team. Each clue sends it points, and your dials decide how many. With more than 3 points, the light goes on.',
        goal: 'Your goal', animals: 'Try an animal',
      },
      animals: ANIMALS, clues: CLUES,
      points: i => `Points for ${CLUES[i]}`,
      goal: a => `Turn the three dials so that the light goes on for the ${ANIMALS[a]}, and only for the ${ANIMALS[a]}. The light needs more than 3 points.`,
      hello: 'All my dials are at zero, so I can’t find anything.',
      turn: 'Turn the dials. Tap an animal to try it, and test all four when you are ready.',
      watch: 'Watch the points travel to the light.',
      afterWin: 'You did it! Find another animal with the same helper, or try again.',
      afterLoss: 'Turn the dials a little, and test again.',
      test: 'Test all four', testing: 'Testing…', another: 'Another animal',
      has: (a, clues) => `The ${ANIMALS[a]}: ${list(clues)}.`,
      sum: (sum, on) => `${sum}. ${on ? 'More than 3: light on!' : 'Not more than 3: no light.'}`,
      row: (a, on, good) => `The ${ANIMALS[a]}: light ${on ? 'on' : 'off'}${good ? '' : `, and it should be ${on ? 'off' : 'on'}`}`,
      why: (sum, on) => `${sum}, ${on ? 'more than 3' : 'not more than 3'}.`,
      won: a => `I can find ${a === 'owl' ? 'an' : 'a'} ${ANIMALS[a]} now!`,
      lost: 'Something is not right. Can you turn my dials a little?',
      wonTitle: a => `It works! The light finds the ${ANIMALS[a]}`,
      lostTitle: right => `Not yet! ${right} of 4 are right`,
      score: points => `Your dials: ${CLUES.map((c, i) => `${c} ${points[i]}`).join(', ')}.`,
      tip: {
        off: (a, clues) => `The ${ANIMALS[a]} needs more than 3 points. Turn up a clue that it has: ${clues.map(i => CLUES[i]).join(' or ')}.`,
        extra: (bad, a, clue) => `The ${ANIMALS[bad]} turned on the light. The ${ANIMALS[a]} doesn’t have this clue: ${CLUES[clue]}. Turn it down, below zero if you need to.`,
        same: bad => `The ${ANIMALS[bad]} turned on the light with only one clue. Turn that clue down, and the other one up.`,
      },
      learned: {
        won: 'A helper only adds points. The links decide what it finds: the same helper can find another animal with other links. You turned three. A machine turns millions or billions, by itself.',
        lost: 'Each dial changes several animals at the same time. That is why a machine turns its dials a little, and checks again, many times.',
      },
    };
  })(),
  es: (() => {
    // The four animals are masculine, so "el" is always right.
    const ANIMALS = { cat: 'gato', dog: 'perro', rabbit: 'conejo', owl: 'búho' };
    const CLUES = ['orejas puntiagudas', 'bigotes', 'ladridos'];
    const list = clues => clues.map(i => CLUES[i]).join(', ').replace(/, ([^,]*)$/, ' y $1');
    return {
      page: {
        title: 'Enciende la luz',
        intro: 'Este es un ayudante del equipo. Cada pista le manda puntos, y tus perillas deciden cuántos. Con más de 3 puntos, la luz se enciende.',
        goal: 'Tu meta', animals: 'Prueba un animal',
      },
      animals: ANIMALS, clues: CLUES,
      points: i => `Puntos por ${CLUES[i]}`,
      goal: a => `Gira las tres perillas para que la luz se encienda con el ${ANIMALS[a]}, y solo con el ${ANIMALS[a]}. La luz necesita más de 3 puntos.`,
      hello: 'Todas mis perillas están en cero, así que no puedo encontrar nada.',
      turn: 'Gira las perillas. Toca un animal para probarlo y, cuando todo esté listo, prueba los cuatro.',
      watch: 'Mira cómo viajan los puntos hasta la luz.',
      afterWin: '¡Lo lograste! Encuentra otro animal con el mismo ayudante, o intenta otra vez.',
      afterLoss: 'Gira un poco las perillas y prueba otra vez.',
      test: 'Probar los cuatro', testing: 'Probando…', another: 'Otro animal',
      has: (a, clues) => `El ${ANIMALS[a]}: ${list(clues)}.`,
      sum: (sum, on) => `${sum}. ${on ? 'Es más de 3: ¡luz encendida!' : 'No es más de 3: sin luz.'}`,
      row: (a, on, good) => `El ${ANIMALS[a]}: luz ${on ? 'encendida' : 'apagada'}${good ? '' : `, y debería estar ${on ? 'apagada' : 'encendida'}`}`,
      why: (sum, on) => `${sum}, ${on ? 'más de 3' : 'no es más de 3'}.`,
      won: a => `¡Ya puedo encontrar un ${ANIMALS[a]}!`,
      lost: 'Algo no está bien. ¿Puedes girar un poco mis perillas?',
      wonTitle: a => `¡Funciona! La luz encuentra el ${ANIMALS[a]}`,
      lostTitle: right => `¡Todavía no! ${right} de 4 están bien`,
      score: points => `Tus perillas: ${CLUES.map((c, i) => `${c} ${points[i]}`).join(', ')}.`,
      tip: {
        off: (a, clues) => `el ${ANIMALS[a]} necesita más de 3 puntos. Sube una pista que sí tiene: ${clues.map(i => CLUES[i]).join(' o ')}.`,
        extra: (bad, a, clue) => `el ${ANIMALS[bad]} encendió la luz. El ${ANIMALS[a]} no tiene esta pista: ${CLUES[clue]}. Bájala, incluso a menos de cero si hace falta.`,
        same: bad => `el ${ANIMALS[bad]} encendió la luz con una sola pista. Baja esa pista y sube la otra.`,
      },
      learned: {
        won: 'un ayudante solo suma puntos. Las conexiones deciden qué encuentra: el mismo ayudante puede encontrar otro animal con otras conexiones. Tú giraste tres perillas. Una máquina gira millones o miles de millones, sin ayuda.',
        lost: 'cada perilla cambia varios animales al mismo tiempo. Por eso una máquina gira sus perillas un poco y vuelve a revisar, muchas veces.',
      },
    };
  })(),
};
