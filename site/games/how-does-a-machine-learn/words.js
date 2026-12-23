// The words of this game, one table for each language. game.js has the only copy of the logic.
// A clue is written in one place: `clue` is short, `is` is a sentence about one creature, `rule` is about all the zorps.
// `page` has the words that are in game.html: the build writes them there.
const WORDS = {
  en: (() => {
    const CLUES = { red: ['red', 'blue'], round: ['round', 'square'], antenna: ['an antenna', 'no antenna'], spots: ['spots', 'no spots'], legs: ['legs', 'no legs'] };
    const adjective = k => k === 'red' || k === 'round';
    const clue = (k, v) => CLUES[k][v > 0 ? 0 : 1];
    const they = (k, v) => `${adjective(k) ? 'are' : 'have'} ${clue(k, v)}`;
    const rule = (k, v) => `zorps ${they(k, v)}`;
    const is = (k, v) => `${adjective(k) ? 'is' : 'has'} ${clue(k, v)}`;
    const what = zorp => zorp ? 'a zorp' : 'not a zorp';
    // The example that breaks a wrong idea.
    const example = (k, v) => `${adjective(k) ? `a ${clue(k, v)} one` : `one with ${clue(k, v)}`} that is not a zorp, or a zorp ${adjective(k) ? `that is ${clue(k, -v)}` : `with ${clue(k, -v)}`}`;
    return {
      page: {
        title: 'Teach the robot',
        intro: 'Now you are the teacher, and the robot is the machine. You decide what a zorp is. The robot can\'t hear your rule: it only sees your examples.',
        goal: 'Your goal', rules: 'Rules', shelf: 'Creatures to sort', yes: 'Zorps', no: 'Not zorps',
        dials: 'What the robot believes: its dials',
        note: "The robot really learns here, on this page: its dials are numbers, and only your examples move them. When an example doesn't fit a clue, that dial turns down.",
      },
      dials: { red: 'color', round: 'shape', antenna: 'antenna', spots: 'spots', legs: 'legs' },
      off: 'off', clue, what,
      strong: (k, v) => `${clue(k, v)}!`,
      ruleButton: (k, v) => `Zorps ${they(k, v)}`,
      yourRule: (k, v) => `Your rule: ${rule(k, v)}`,
      ruleNote: 'Other clues don’t matter. The robot can’t see this.',
      goalChoose: 'Decide what a zorp is, and teach it to the robot with examples, until it sorts five new creatures without a mistake.',
      goalTeach: 'Teach the robot your rule with examples, until it sorts five new creatures without a mistake.',
      choose: 'Choose your rule. Only you will know it.',
      first: 'Pick any creature, and put it in the right basket for your rule. Drag it, or tap it and then the basket.',
      ready: 'The robot has your rule, and no other idea! Test it.',
      missing: (also, w) => `It ${also ? 'also ' : ''}believes “${rule(w.k, w.v)}”. Show it ${example(w.k, w.v)}.`,
      watch: 'Watch the robot. These creatures are new for it.',
      afterWin: 'You did it! Choose another rule, or try again with this one.',
      afterLoss: 'It remembers your examples. Show it the ones that are missing, and test it again.',
      test: 'Test the robot', sorting: 'Sorting…', another: 'Another rule', more: 'Show more examples',
      askRule: 'What is a zorp? You decide!',
      hello: 'Hello! What is a zorp? Show me!',
      sure: (k, v) => `Now I’m sure: ${rule(k, v)}!`,
      maybe: (a, b) => `I think ${rule(a.k, a.v)}. Or maybe they ${they(b.k, b.v)}?`,
      surprise: { first: 'Aha!', right: 'I knew it!', wrong: 'Oh! I was wrong.' },
      otherBasket: (k, v, its) => `Look at your rule: ${rule(k, v)}. This one ${is(k, its)}, so it goes in the other basket.`,
      looking: 'New ones! Let me look…',
      decides: (k, v, zorp) => `It ${is(k, v)}. ${zorp ? 'A zorp' : 'Not a zorp'}, I’m sure!`,
      said: zorp => `The robot said: ${what(zorp)}`,
      why: {
        right: (k, v) => `It looked at your clue: ${clue(k, v)}.`,
        luck: (k, v) => `Right, but by luck. It looked at “${clue(k, v)}”.`,
        wrong: (k, v, mine, its, zorp) => `It looked at “${clue(k, v)}”. Your clue is another one: this one ${is(mine, its)}, so it is ${what(zorp)}.`,
      },
      won: 'I did it! And nobody told me the rule.',
      lost: 'Wrong? But it fits all your examples!',
      wonTitle: (k, v) => `The robot learned it: ${rule(k, v)}!`,
      lostTitle: 'Not yet! The robot learned something else',
      wonScore: (right, all, examples) => `It sorted ${right} of ${all} new creatures well, after ${examples} examples.`,
      lostScore: (k, v, also, w) => `You wanted: ${rule(k, v)}. The robot ${also ? 'also ' : ''}believes: ${rule(w.k, w.v)}. That fits all your examples too, so it couldn’t know.`,
      tip: w => `Show it ${example(w.k, w.v)}. Then that idea doesn’t fit any more.`,
      learned: 'The robot learns from your examples, not from what you wanted to say. If two ideas fit all the examples, it can choose the wrong one. Different examples make the difference.',
    };
  })(),
  es: (() => {
    // Every clue describes a "monstruito" or a "zorp": both are masculine, so the words always agree.
    const CLUES = { red: ['rojo', 'azul'], round: ['redondo', 'cuadrado'], antenna: ['con antena', 'sin antena'], spots: ['con manchas', 'sin manchas'], legs: ['con patas', 'sin patas'] };
    const PLURAL = { red: ['rojos', 'azules'], round: ['redondos', 'cuadrados'] };
    const PART = { antenna: 'antena', spots: 'manchas', legs: 'patas' };
    const at = v => v > 0 ? 0 : 1;
    const clue = (k, v) => CLUES[k][at(v)];
    const has = (k, v, verb) => `${v > 0 ? '' : 'no '}${verb} ${PART[k]}`;
    const they = (k, v) => PART[k] ? has(k, v, 'tienen') : `son ${PLURAL[k][at(v)]}`;
    const is = (k, v) => PART[k] ? has(k, v, 'tiene') : `es ${clue(k, v)}`;
    const rule = (k, v) => `los zorps ${they(k, v)}`;
    const what = zorp => zorp ? 'es un zorp' : 'no es un zorp';
    const capital = t => t[0].toUpperCase() + t.slice(1);
    const example = (k, v) => `uno ${clue(k, v)} que no sea un zorp, o un zorp ${clue(k, -v)}`;
    return {
      page: {
        title: 'Enséñale al robot',
        intro: 'Ahora tú enseñas, y el robot es la máquina. Tú decides qué es un zorp. El robot no puede oír tu regla: solo ve tus ejemplos.',
        goal: 'Tu meta', rules: 'Reglas', shelf: 'Monstruitos para clasificar', yes: 'Zorps', no: 'No son zorps',
        dials: 'Lo que cree el robot: sus perillas',
        note: 'El robot aprende de verdad aquí, en esta página: sus perillas son números, y solo tus ejemplos las mueven. Cuando un ejemplo no encaja con una pista, esa perilla baja.',
      },
      dials: { red: 'color', round: 'forma', antenna: 'antena', spots: 'manchas', legs: 'patas' },
      off: 'apagada', clue, what: zorp => zorp ? 'un zorp' : 'no es un zorp',
      strong: (k, v) => `¡${clue(k, v)}!`,
      // Short, so it fits in its card.
      ruleButton: (k, v) => `Zorps ${PART[k] ? clue(k, v) : PLURAL[k][at(v)]}`,
      yourRule: (k, v) => `Tu regla: ${rule(k, v)}`,
      ruleNote: 'Las otras pistas no importan. El robot no puede ver esto.',
      goalChoose: 'Decide qué es un zorp y enséñaselo al robot con ejemplos, hasta que clasifique cinco monstruitos nuevos sin equivocarse.',
      goalTeach: 'Enséñale tu regla al robot con ejemplos, hasta que clasifique cinco monstruitos nuevos sin equivocarse.',
      choose: 'Elige tu regla. Solo tú la vas a saber.',
      first: 'Elige un monstruito y ponlo en la canasta correcta según tu regla. Arrástralo, o tócalo y luego toca la canasta.',
      ready: '¡El robot ya tiene tu regla, y ninguna otra idea! Ponlo a prueba.',
      missing: (also, w) => `${also ? 'El robot también cree' : 'El robot cree'} que ${rule(w.k, w.v)}. Muéstrale ${example(w.k, w.v)}.`,
      watch: 'Mira al robot. Estos monstruitos son nuevos para él.',
      afterWin: '¡Lo lograste! Elige otra regla, o intenta otra vez con esta.',
      afterLoss: 'El robot recuerda tus ejemplos. Muéstrale los que faltan y ponlo a prueba otra vez.',
      test: 'Probar al robot', sorting: 'Clasificando…', another: 'Otra regla', more: 'Mostrar más ejemplos',
      askRule: '¿Qué es un zorp? ¡Tú decides!',
      hello: '¡Hola! ¿Qué es un zorp? ¡Muéstrame!',
      sure: (k, v) => `Ya estoy seguro: ¡${rule(k, v)}!`,
      maybe: (a, b) => `Creo que ${rule(a.k, a.v)}. ¿O será que ${they(b.k, b.v)}?`,
      surprise: { first: '¡Ajá!', right: '¡Lo sabía!', wrong: '¡Oh! Me equivoqué.' },
      otherBasket: (k, v, its) => `Mira tu regla: ${rule(k, v)}. Este ${is(k, its)}, así que va en la otra canasta.`,
      looking: '¡Son nuevos! A ver…',
      decides: (k, v, zorp) => `${capital(is(k, v))}. ¡Seguro que ${what(zorp)}!`,
      said: zorp => `El robot dijo: ${what(zorp)}`,
      why: {
        right: (k, v) => `Se fijó en tu pista: ${clue(k, v)}.`,
        luck: (k, v) => `Acertó, pero por suerte. Se fijó en otra pista: ${clue(k, v)}.`,
        wrong: (k, v, mine, its, zorp) => `Se fijó en otra pista: ${clue(k, v)}. Este ${is(mine, its)}, así que según tu regla ${what(zorp)}.`,
      },
      won: '¡Lo logré! Y nadie me dijo la regla.',
      lost: '¿Me equivoqué? ¡Pero mi idea encaja con todos tus ejemplos!',
      wonTitle: (k, v) => `¡El robot lo aprendió: ${rule(k, v)}!`,
      lostTitle: '¡Todavía no! El robot aprendió otra cosa',
      wonScore: (right, all, examples) => `Clasificó bien ${right} de ${all} monstruitos nuevos, después de ${examples} ejemplos.`,
      lostScore: (k, v, also, w) => `Tú querías enseñarle que ${rule(k, v)}. El robot ${also ? 'también ' : ''}cree que ${rule(w.k, w.v)}. Esa idea encaja con todos tus ejemplos, así que no podía saberlo.`,
      tip: w => `muéstrale ${example(w.k, w.v)}. Así esa idea ya no encaja.`,
      learned: 'el robot aprende de tus ejemplos, no de lo que querías decir. Si dos ideas encajan con todos los ejemplos, puede elegir la equivocada. Por eso ayuda mostrarle ejemplos diferentes.',
    };
  })(),
};
