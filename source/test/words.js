// The words that the tests look for on the screen, written by hand and not taken from the games:
// if a game says something else, the test should notice.
module.exports = {
  en: {
    of: ' of ',
    won: /^You did/,
    over: 'Start over',
    again: 'Try again',
    sound: ['Sound: off', 'Sound: on'],
    learn: {
      clues: ['blue', 'red', 'round', 'an antenna', 'spots', 'legs'],
      they: ['are blue', 'are red', 'are round', 'have an antenna', 'have spots', 'have legs'],
      ready: /no other idea/,
      otherBasket: /^Look at your rule/,
      doubts: /zorps (are|have) .*[?]/,
      // The wrong idea of the robot, as a clue of one creature.
      idea: s => s.match(/“zorps (?:are|have) (.*?)”/)[1],
      both: /You wanted: zorps .*The robot (?:also )?believes: zorps/,
    },
    network: {
      animals: [
        ['cat', /for the cat, and only for the cat/],
        ['dog', /for the dog, and only for the dog/],
        ['rabbit', /for the rabbit, and only for the rabbit/],
        ['owl', /for the owl, and only for the owl/],
      ],
      tried: /^−?\d.* = .*3: (light on!|no light\.)$/,
      first: /The \w+ (needs more than 3 points|turned on the light)/,
    },
    desk: {
      who: /for (\p{L}+)/u,
      first: /^Which note goes first/,
      left: n => (n == 1 ? '1 note left' : n + ' notes left'),
      forgotten: 'Forgotten',
      bake: /^Bake the cake/,
      titles: ['Perfect cake!', 'Almost!', 'Not yet!'],
      score: n => `${n} of 4 things on the order are right`,
      marks: ['Right:', 'Wrong:'],
      onDesk: /on the desk/,
      arrived: note => note + ' arrived',
      found: 'You found out',
      chat: /right\.(.*?)(Right|Wrong):/,
      back: /^Put (this|these)/,
    },
    rag: { right: /this year|Library rules|library card|^The market|Horses at/, sure: /I’m sure/ },
    agent: { job: '1. The job: ', empty: /^Point 1 is empty/, copied: /^(Copied|The message is selected)/ },
  },
  es: {
    of: ' de ',
    won: /^¡(Lo lograste|Lograste)/,
    over: 'Empezar de nuevo',
    again: 'Intentar otra vez',
    sound: ['Sonido: no', 'Sonido: sí'],
    learn: {
      clues: ['azul', 'rojo', 'redondo', 'con antena', 'con manchas', 'con patas'],
      they: ['son azules', 'son rojos', 'son redondos', 'tienen antena', 'tienen manchas', 'tienen patas'],
      ready: /ninguna otra idea/,
      otherBasket: /^Mira tu regla/,
      doubts: /los zorps (son|no tienen|tienen) .*¿O será que .*[?]/,
      idea: s => {
        const [, no, one] = s.match(/cree que los zorps (no )?(?:son|tienen) (.*?)\. Muéstrale/);
        return { azules: 'azul', rojos: 'rojo', redondos: 'redondo', cuadrados: 'cuadrado' }[one] ?? `${no ? 'sin' : 'con'} ${one}`;
      },
      both: /Tú querías enseñarle que los zorps .*El robot (?:también )?cree que los zorps/,
    },
    network: {
      animals: [
        ['cat', /con el gato, y solo con el gato/],
        ['dog', /con el perro, y solo con el perro/],
        ['rabbit', /con el conejo, y solo con el conejo/],
        ['owl', /con el búho, y solo con el búho/],
      ],
      tried: /^−?\d.* = .*3: (¡luz encendida!|sin luz\.)$/,
      first: /La próxima vez: el \w+ (necesita más de 3 puntos|encendió la luz)/,
    },
    desk: {
      who: /para (\p{L}+)/u,
      first: /^¿Qué nota va primero/,
      left: n => (n == 1 ? 'Falta 1 nota' : `Faltan ${n} notas`),
      forgotten: 'Olvidadas',
      bake: /^Hornea el pastel/,
      titles: ['¡Pastel perfecto!', '¡Casi!', '¡Todavía no!'],
      score: n => `${n} de 4 cosas del pedido ${n == 1 ? 'está' : 'están'} bien`,
      marks: ['Bien:', 'Mal:'],
      onDesk: /en el escritorio/,
      arrived: note => 'cuando llegó ' + note,
      found: 'Descubriste',
      chat: /bien\.(.*?)(Bien|Mal):/,
      back: /^Pon otra vez en el escritorio (esta nota|estas \d notas)/,
    },
    rag: { right: /este año|Reglas de la biblioteca|Tu tarjeta|^El mercado|Caballos en/, sure: /¡Estoy seguro!/ },
  },
};
