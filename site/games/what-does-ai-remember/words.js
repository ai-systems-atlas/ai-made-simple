// The words of this game, one table for each language. game.js has the only copy of the logic.
// `page` has the words that are in game.html: the build writes them there.
const WORDS = {
  en: (() => {
    const FRIENDS = {
      leo: { name: 'Leo', food: 'nuts', color: 'blue', top: 'robot', loves: 'robots' },
      mia: { name: 'Mia', food: 'kiwi', color: 'green', top: 'star', loves: 'stars' },
      sam: { name: 'Sam', food: 'cherries', color: 'yellow', top: 'rocket', loves: 'rockets' },
    };
    const capital = t => t[0].toUpperCase() + t.slice(1);
    const left = n => n === 1 ? '1 note' : `${n} notes`;
    return {
      page: {
        title: 'Bake a birthday cake',
        intro: 'The robot bakes the cake, but it only knows what is on its desk.',
        goal: 'Your goal', wall: 'Notes to give to the robot', desk: "On the robot's desk", floor: 'On the floor',
        bake: 'Bake the cake', friend: 'Invite another friend',
        note: "This is an invented example with a tiny desk. A real one is much bigger, and your questions and the robot's answers take up space on it too.",
      },
      friends: FRIENDS,
      // What the robot writes on the cake if it doesn't know the name.
      nobody: 'Friend',
      chat: { cat: 'I have a cat', sun: 'It is sunny', ball: 'I play ball', bike: 'I have a bike' },
      notes: id => { const f = FRIENDS[id]; return { name: `My name is ${f.name}`, food: `I can’t eat ${f.food}`, color: `I like ${f.color}`, loves: `I love ${f.loves}` }; },
      goal: 'Bake the cake on the order, with no mistakes. Give all eight notes, but only four fit on the desk: each new one pushes out the oldest.',
      hello: 'Hello! I will bake the cake. I can’t see the order, so tell me!',
      empty: 'An empty table',
      now: {
        watch: 'Watch the robot. Does it remember the whole order?',
        won: 'You did it! Invite another friend, or try again.',
        back: (gone, done) => `Put ${gone.length > 1 ? `these ${gone.length} notes` : 'this note'} back on the desk: ${gone.join(', ')}.${done ? ' Or try again from the start.' : ''}`,
        first: 'Which note goes first? Drag it to the desk, or tap it.',
        give: n => `Drag a note to the desk, or tap it. ${left(n)} left, and then we bake.`,
        full: (n, oldest) => `${left(n)} left. The next one will push ${oldest} to the floor.`,
        again: 'The whole order is on the desk. Bake again!',
        bake: 'Bake the cake, and see if the robot remembers the order.',
      },
      baking: 'Baking…', bakeAgain: 'Bake again',
      lost: n => n ? `Forgotten: ${n}. The robot can’t see the floor.` : 'The floor. The robot can’t see here.',
      fell: note => `Oh! ${note} fell. The robot didn’t notice.`,
      got: (note, full) => `${note}. Got it!${full ? ' Now my desk is full.' : ''}`,
      // What the robot says for each part, with the note (has) or without it.
      bake: {
        base: 'I look at my desk, and I start to bake!',
        candles: 'Every birthday cake has candles!',
        color: (id, has) => has ? `Icing: ${FRIENDS[id].color}!` : 'Icing: red! Red is nice.',
        name: (id, has) => `The name: ${has ? FRIENDS[id].name : 'Friend'}!`,
        loves: (id, has) => `On top: a ${has ? FRIENDS[id].top : 'flower'}!`,
        food: (id, has) => has ? `And no ${FRIENDS[id].food}!` : `And a lot of ${FRIENDS[id].food}. Yummy!`,
      },
      cake: (id, has) => { const f = FRIENDS[id]; return `A ${has('color') ? f.color : 'red'} cake with candles, the name ${has('name') ? f.name : 'Friend'}, a ${has('loves') ? f.top : 'flower'} on top and ${has('food') ? 'no' : 'a lot of'} ${f.food}.`; },
      tada: 'Ta-da! The perfect cake!',
      orderFor: id => `Cake order for ${FRIENDS[id].name}`,
      order: id => { const f = FRIENDS[id]; return { food: `No ${f.food}! <small>${f.name} can’t eat them</small>`, color: `${capital(f.color)} icing`, name: `The name ${f.name}`, loves: `A ${f.top} on top` }; },
      right: '(right)', wrong: '(wrong)',
      // Each part of the cake, right and wrong.
      parts: id => {
        const f = FRIENDS[id];
        return {
          food: [`No ${f.food}`, `It has ${f.food}!`],
          color: [`${capital(f.color)} icing`, `Red icing, not ${f.color}`],
          name: [`It says ${f.name}`, `It says Friend, not ${f.name}`],
          loves: [`A ${f.top} on top`, `A flower on top, not a ${f.top}`],
        };
      },
      why: { right: 'The note was on the desk, so the robot knew.', wrong: note => `The note fell when ${note} arrived, so the robot guessed.` },
      title: {
        perfect: name => `Perfect cake! ${name} loves it`,
        safe: name => `Almost! ${name} can eat it, but it isn’t the cake on the order`,
        bad: name => `Not yet! ${name} can’t eat this cake`,
      },
      score: (right, all, chat) => `${right} of ${all} things on the order are right.${chat.length ? ` ${chat.join(', ')} took ${chat.length > 1 ? `${chat.length} places` : 'a place'} on the desk, and the cake doesn’t need ${chat.length > 1 ? 'them' : 'it'}.` : ''}`,
      tip: 'Start with the notes that are not on the order. They will fall, and that is fine. Give the four notes of the order at the end.',
      learned: 'The robot only knows what is on its desk. New things push out old ones, even important ones, and it doesn’t tell you. So say what matters close to the end, or say it again.',
      thanks: {
        perfect: () => 'It’s perfect! It has everything I wanted!',
        safe: () => 'Thank you! But it isn’t what I ordered.',
        bad: id => `Oh no! ${capital(FRIENDS[id].food)}! I can’t eat this cake.`,
      },
    };
  })(),
  es: (() => {
    // Some words change with the food or the drawing: they are written complete here, so they always agree.
    const FRIENDS = {
      leo: { name: 'Leo', food: 'nueces', it: 'comerlas', lots: 'muchas nueces', color: 'azul', top: 'un robot', loves: 'los robots' },
      mia: { name: 'Mía', food: 'kiwi', it: 'comerlo', lots: 'mucho kiwi', color: 'verde', top: 'una estrella', loves: 'las estrellas' },
      sam: { name: 'Sam', food: 'cerezas', it: 'comerlas', lots: 'muchas cerezas', color: 'amarillo', top: 'un cohete', loves: 'los cohetes' },
    };
    const capital = t => t[0].toUpperCase() + t.slice(1);
    return {
      page: {
        title: 'Hornea un pastel de cumpleaños',
        intro: 'El robot hornea el pastel, pero solo sabe lo que está en su escritorio.',
        goal: 'Tu meta', wall: 'Notas para darle al robot', desk: 'En el escritorio del robot', floor: 'En el suelo',
        bake: 'Hornear el pastel', friend: 'Invitar a alguien más',
        note: 'Este es un ejemplo inventado, con un escritorio diminuto. Uno real es mucho más grande, y ahí también ocupan espacio tus preguntas y las respuestas del robot.',
      },
      friends: FRIENDS,
      nobody: 'Para ti',
      chat: { cat: 'Tengo un gato', sun: 'Hace sol', ball: 'Juego con mi pelota', bike: 'Tengo una bici' },
      notes: id => { const f = FRIENDS[id]; return { name: `Me llamo ${f.name}`, food: `No como ${f.food}`, color: `Me gusta el ${f.color}`, loves: `Amo ${f.loves}` }; },
      goal: 'Hornea el pastel del pedido, sin errores. Da las ocho notas, pero en el escritorio solo caben cuatro: cada nota nueva tira la más vieja.',
      hello: '¡Hola! Yo voy a hornear el pastel. No puedo ver el pedido, ¡así que dime!',
      empty: 'Una mesa vacía',
      now: {
        watch: 'Mira al robot. ¿Recuerda todo el pedido?',
        won: '¡Lo lograste! Invita a alguien más, o intenta otra vez.',
        back: (gone, done) => `Pon otra vez en el escritorio ${gone.length > 1 ? `estas ${gone.length} notas` : 'esta nota'}: ${gone.join(', ')}.${done ? ' O intenta otra vez desde el principio.' : ''}`,
        first: '¿Qué nota va primero? Arrástrala al escritorio, o tócala.',
        give: n => `Arrastra una nota al escritorio, o tócala. ${n === 1 ? 'Falta 1 nota' : `Faltan ${n} notas`}, y luego horneamos.`,
        full: (n, oldest) => `${n === 1 ? 'Falta 1 nota' : `Faltan ${n} notas`}. La próxima va a tirar al suelo ${oldest}.`,
        again: 'Todo el pedido está en el escritorio. ¡Hornea otra vez!',
        bake: 'Hornea el pastel y mira si el robot recuerda el pedido.',
      },
      baking: 'Horneando…', bakeAgain: 'Hornear otra vez',
      lost: n => n ? `Olvidadas: ${n}. El robot no puede ver el suelo.` : 'El suelo. El robot no puede ver aquí.',
      fell: note => `¡Oh! Se cayó ${note}. El robot no se dio cuenta.`,
      got: (note, full) => `${note}. ¡Anotado!${full ? ' Ahora mi escritorio está lleno.' : ''}`,
      bake: {
        base: 'Miro mi escritorio, ¡y empiezo a hornear!',
        candles: '¡Un pastel de cumpleaños lleva velas!',
        color: (id, has) => has ? `Glaseado: ¡${FRIENDS[id].color}!` : 'Glaseado: ¡rojo! El rojo es bonito.',
        name: (id, has) => `Aquí escribo: ¡${has ? FRIENDS[id].name : 'Para ti'}!`,
        loves: (id, has) => `Encima: ¡${has ? FRIENDS[id].top : 'una flor'}!`,
        food: (id, has) => has ? `¡Y sin ${FRIENDS[id].food}!` : `Y ${FRIENDS[id].lots}. ¡Qué rico!`,
      },
      cake: (id, has) => { const f = FRIENDS[id]; return `Un pastel ${has('color') ? f.color : 'rojo'} con velas. Dice ${has('name') ? f.name : 'Para ti'}, y encima tiene ${has('loves') ? f.top : 'una flor'}. ${has('food') ? `No lleva ${f.food}` : `Lleva ${f.lots}`}.`; },
      tada: '¡Tarán! ¡El pastel perfecto!',
      orderFor: id => `Pedido: un pastel para ${FRIENDS[id].name}`,
      order: id => { const f = FRIENDS[id]; return { food: `¡Sin ${f.food}! <small>${f.name} no puede ${f.it}</small>`, color: `Glaseado ${f.color}`, name: `El nombre ${f.name}`, loves: `${capital(f.top)} encima` }; },
      right: '(bien)', wrong: '(mal)',
      parts: id => {
        const f = FRIENDS[id];
        return {
          food: [`Sin ${f.food}`, `¡Lleva ${f.food}!`],
          color: [`Glaseado ${f.color}`, `Glaseado rojo, no ${f.color}`],
          name: [`Dice ${f.name}`, `Dice “Para ti”, no ${f.name}`],
          loves: [`${capital(f.top)} encima`, `Una flor encima, no ${f.top}`],
        };
      },
      why: { right: 'La nota estaba en el escritorio, así que el robot lo sabía.', wrong: note => `La nota se cayó cuando llegó ${note}, así que el robot intentó adivinar.` },
      title: {
        perfect: name => `¡Pastel perfecto! A ${name} le encanta`,
        safe: name => `¡Casi! ${name} puede comerlo, pero no es el pastel del pedido`,
        bad: name => `¡Todavía no! ${name} no puede comer este pastel`,
      },
      score: (right, all, chat) => `${right} de ${all} cosas del pedido ${right === 1 ? 'está' : 'están'} bien.${chat.length ? ` ${chat.join(', ')} ${chat.length > 1 ? `ocuparon ${chat.length} lugares` : 'ocupó un lugar'} en el escritorio, y el pastel no ${chat.length > 1 ? 'las' : 'la'} necesita.` : ''}`,
      tip: 'empieza con las notas que no son del pedido. Se van a caer, y está bien. Da al final las cuatro notas del pedido.',
      learned: 'el robot solo sabe lo que está en su escritorio. Lo nuevo saca lo viejo, aunque sea importante, y el robot no te avisa. Por eso conviene decir lo importante cerca del final, o repetirlo.',
      thanks: {
        perfect: () => '¡Es perfecto! ¡Tiene todo lo que quería!',
        safe: () => '¡Gracias! Pero no es lo que pedí.',
        bad: id => `¡Ay, no! ¡${capital(FRIENDS[id].food)}! No puedo comer este pastel.`,
      },
    };
  })(),
};
