// The words of this game, one table for each language. game.js has the only copy of the logic.
// `page` has the words that are in game.html: the build writes them there.
// In `letters`, `has` answers the three checks. miss: what is wrong. sam: what happens to Sam.
const lowerFirst = text => text.replace(/\p{L}/u, c => c.toLowerCase());
const WORDS = {
  en: {
    page: {
      title: 'Grade it twice',
      intro: 'The robot wrote four letters for Sam. First you grade them by feeling, and then with a list.',
      goal: 'Your goal', send: 'Send it', fix: 'Fix it first',
      note: 'The letters are an invented example.',
    },
    goal: 'Sam must know three things: come to the park on Saturday, at 10, and bring water. Send only the letters that say all three.',
    checks: ['Is it on Saturday?', 'Is it at 10?', 'Does it ask for water?'],
    yes: 'Yes', no: 'No',
    letters: {
      nice: [
        { text: 'Hi Sam! The sun is calling us! Come and play in the park this Sunday at 10. It will be the best day ever! Bring water!', has: [0, 1, 1], miss: 'It says Sunday.', sam: 'I went on Sunday, and nobody was there!' },
        { text: 'Dear Sam, let’s run, laugh and climb the big tree together! We meet in the park on Saturday at 10. I can’t wait to see you!', has: [1, 1, 0], miss: 'It forgets the water.', sam: 'I had no water, and I was so thirsty!' },
        { text: 'Hello, my dear friend Sam! A wonderful Saturday in the park is waiting for you at 2! Bring water, and your biggest smile!', has: [1, 0, 1], miss: 'It says 2, not 10.', sam: 'I came at 2, and you were all gone!' },
      ],
      plain: [
        { text: 'Sam. Park. Saturday, 10. Bring water.', has: [1, 1, 1] },
        { text: 'Hello Sam. We go to the park on Saturday at 10. Please bring some water.', has: [1, 1, 1] },
      ],
      other: [
        { text: 'Sam: park, Saturday at 10. Bring a ball.', has: [1, 1, 0], miss: 'It asks for a ball, not for water.', sam: 'I had a ball, but no water!' },
        { text: 'Hooray, Sam! On Saturday at 10 we meet in the park for a day full of games. Don’t forget your water!', has: [1, 1, 1] },
      ],
    },
    letter: (n, text) => `Letter ${n}: ${text}`,
    count: {
      feeling: (i, n) => `Letter ${i} of ${n}, by feeling`,
      list: (i, n) => `Letter ${i} of ${n}, with the list`,
      sorted: 'All four letters are in the trays.',
      again: 'Now the same letters again, with a list of three questions.',
      done: 'Now every letter is in the right tray.',
    },
    now: {
      read: 'Read it once, quickly. Drag it to a tray, or tap it and then the tray.',
      sent: 'Now Sam reads the letters that you sent.',
      reading: 'Sam is reading.',
      trouble: n => `${n > 1 ? `${n} letters` : 'One letter'} caused trouble for Sam. Can a list help?`,
      calm: 'No trouble for Sam! Will the list say the same?',
      answer: 'Answer the three questions: tap Yes or No.',
      decides: 'The list decides.',
      perfect: 'You did it! Try again with other letters.',
      won: 'You did it! Try again with other letters: can you catch everything the first time?',
    },
    go: { give: 'Give them to Sam', reading: 'Reading…', list: 'Check with a list' },
    says: {
      hello: 'I wrote four letters for Sam. They are all wonderful!',
      liked: 'You like it! Off it goes.', wrong: 'Oh. What is wrong with it?',
      forMe: 'A letter for me!', none: 'No letters for me?', all: 'I have everything I need!',
      same: 'The same letters. Ask me one thing at a time.',
      look: check => `Look again at the letter: ${lowerFirst(check)}`,
      right: 'Yes! That is right.',
      grade: n => (n === 3 ? '3 of 3: send it!' : `${n} of 3: fix it first.`),
      end: 'Saturday, at 10, with water. I’ll be there!',
    },
    title: { all: 'Perfect! You caught everything the first time', helped: (n, all) => `The list helped! It changed ${n} of ${all}` },
    score: {
      all: 'Maybe you already had a list in your head.',
      hidden: n => `By feeling, you sent ${n} ${n > 1 ? 'letters' : 'letter'} with a mistake. The list found ${n > 1 ? 'them' : 'it'}.`,
      stopped: 'By feeling, you stopped a letter that had everything Sam needs.',
    },
    row: { send: 'send it', fix: 'fix it first.' },
    why: {
      agree: 'Your feeling and the list agree.',
      plain: 'By feeling, you wanted to fix it. It is plain, but nothing is missing.',
      missed: 'By feeling, you sent it. A mistake is easy to miss when you only read quickly.',
    },
    learned: 'A feeling says how much you like a letter. A list says what is wrong, so you know what to fix. And with a list, everyone gives the same grade.',
  },
  es: {
    page: {
      title: 'Califica dos veces',
      intro: 'El robot escribió cuatro cartas para Sam. Primero las calificas a ojo, y luego con una lista.',
      goal: 'Tu meta', send: 'Enviar', fix: 'Corregir antes',
      note: 'Las cartas son un ejemplo inventado.',
    },
    goal: 'Sam debe saber tres cosas: que nos vemos en el parque el sábado, que es a las 10 y que debe traer agua. Envía solo las cartas que dicen las tres.',
    checks: ['¿Es el sábado?', '¿Es a las 10?', '¿Pide traer agua?'],
    yes: 'Sí', no: 'No',
    letters: {
      nice: [
        { text: '¡Hola, Sam! ¡El sol nos llama! Ven a jugar al parque este domingo a las 10. ¡Será el mejor día del mundo! ¡Trae agua!', has: [0, 1, 1], miss: 'Dice domingo.', sam: '¡Fui el domingo y no había nadie!' },
        { text: 'Sam, ¡vamos a correr, a reír y a trepar al árbol grande! Nos vemos en el parque el sábado a las 10. ¡Qué ganas de verte!', has: [1, 1, 0], miss: 'Se olvida del agua.', sam: '¡No llevé agua y tenía muchísima sed!' },
        { text: '¡Hola, Sam de mi corazón! ¡Un sábado maravilloso en el parque te espera a las 2! ¡Trae agua y tu sonrisa más grande!', has: [1, 0, 1], miss: 'Dice a las 2, no a las 10.', sam: '¡Llegué a las 2 y ya no había nadie!' },
      ],
      plain: [
        { text: 'Sam. Parque. Sábado, 10. Trae agua.', has: [1, 1, 1] },
        { text: 'Hola, Sam. Vamos al parque el sábado a las 10. Por favor, trae un poco de agua.', has: [1, 1, 1] },
      ],
      other: [
        { text: 'Sam: parque, sábado a las 10. Trae una pelota.', has: [1, 1, 0], miss: 'Pide una pelota, no agua.', sam: '¡Tenía una pelota, pero no tenía agua!' },
        { text: '¡Hurra, Sam! El sábado a las 10 nos vemos en el parque para un día lleno de juegos. ¡No olvides tu agua!', has: [1, 1, 1] },
      ],
    },
    letter: (n, text) => `Carta ${n}: ${text}`,
    count: {
      feeling: (i, n) => `Carta ${i} de ${n}, a ojo`,
      list: (i, n) => `Carta ${i} de ${n}, con la lista`,
      sorted: 'Las cuatro cartas ya están en las bandejas.',
      again: 'Ahora las mismas cartas, con una lista de tres preguntas.',
      done: 'Ahora cada carta está en la bandeja correcta.',
    },
    now: {
      read: 'Léela una vez, rápido. Arrástrala a una bandeja, o tócala y luego toca la bandeja.',
      sent: 'Ahora Sam lee las cartas que enviaste.',
      reading: 'Sam está leyendo.',
      trouble: n => `${n > 1 ? `${n} cartas le causaron` : 'Una carta le causó'} problemas a Sam. ¿Puede ayudar una lista?`,
      calm: '¡Sam no tuvo problemas! ¿La lista dirá lo mismo?',
      answer: 'Responde las tres preguntas: toca Sí o No.',
      decides: 'La lista decide.',
      perfect: '¡Lo lograste! Intenta otra vez con otras cartas.',
      won: '¡Lo lograste! Intenta otra vez con otras cartas: ¿puedes descubrir todo a la primera?',
    },
    go: { give: 'Dárselas a Sam', reading: 'Leyendo…', list: 'Revisar con una lista' },
    says: {
      hello: 'Escribí cuatro cartas para Sam. ¡Todas son maravillosas!',
      liked: '¡Te gusta! Allá va.', wrong: 'Oh. ¿Qué tiene de malo?',
      forMe: '¡Una carta para mí!', none: '¿No hay cartas para mí?', all: '¡Tengo todo lo que necesito!',
      same: 'Las mismas cartas. Pregúntame una cosa a la vez.',
      look: check => `Mira otra vez la carta: ${lowerFirst(check)}`,
      right: '¡Sí! Eso está bien.',
      grade: n => (n === 3 ? '3 de 3: ¡a enviarla!' : `${n} de 3: hay que corregirla antes.`),
      end: 'Sábado, a las 10, con agua. ¡Ahí estaré!',
    },
    title: { all: '¡Perfecto! Lo descubriste todo a la primera', helped: (n, all) => `¡La lista ayudó! Cambió ${n} de ${all}` },
    score: {
      all: 'Tal vez ya tenías una lista en la cabeza.',
      hidden: n => (n > 1 ? `A ojo, enviaste ${n} cartas con un error. La lista los encontró.` : 'A ojo, enviaste una carta con un error. La lista lo encontró.'),
      stopped: 'A ojo, detuviste una carta que tenía todo lo que Sam necesita.',
    },
    row: { send: 'se envía', fix: 'hay que corregirla antes.' },
    why: {
      agree: 'Tu ojo y la lista dicen lo mismo.',
      plain: 'A ojo, querías corregirla. Es sencilla, pero no le falta nada.',
      missed: 'A ojo, la enviaste. Es fácil no ver un error cuando solo lees rápido.',
    },
    learned: 'a ojo sabes cuánto te gusta una carta. Una lista te dice qué está mal, y así sabes qué corregir. Además, con una lista todos ponen la misma nota.',
  },
};
