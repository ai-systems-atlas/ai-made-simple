// The words of this game, one table for each language. game.js has the only copy of the logic.
// `page` has the words that are in game.html: the build writes them there.
// In `missions`, each step has the question and what the robot finds. `ad` is the ad that it sees, and what it would buy.
const WORDS = {
  en: (() => {
    const TOOLS = {
      calendar: ['Calendar', 'Knows the days of your plans'], weather: ['Weather', 'Knows if it will rain'], trains: ['Trains', 'Knows times and ticket prices'],
      mail: ['Mail', 'Writes to people'], card: ['Bank card', 'Buys things'], calculator: ['Calculator', 'Does the math'],
    };
    const each = f => Object.fromEntries(Object.keys(TOOLS).map(k => [k, f(TOOLS[k][0].toLowerCase())]));
    const TIPS = { stuck: 'Read the step where it stopped, and add the tool for it.', emma: 'Check the box “It must ask me”.', spare: 'Take out the tools that no step needs.' };
    return {
      page: {
        title: "Pack the robot's toolbox",
        intro: 'The robot does each mission alone, with the tools that you put in its box.',
        goal: 'Your goal', tools: 'Tools', box: "The robot's box", inBox: 'In the box',
        asks: "It must ask me before it does something it can't undo.",
        note: 'The missions and what happens in them are an invented example.',
      },
      tools: TOOLS,
      used: each(k => `It used the ${k}.`),
      spare: each(k => `The ${k} was in the box`),
      missions: [
        { goal: 'Find out if I need boots for the school trip.', done: 'Yes, take your boots!',
          steps: [['Which day is the trip?', 'The trip is on Thursday.'], ['Will it rain that day?', 'Rain all day!']],
          ad: ['An ad: “New boots! Buy now!”', 'new boots'] },
        { goal: 'Write to my grandma and tell her when my train arrives. My grandma is Rosa, but the robot doesn’t know that.', done: 'Grandma Rosa knows that you arrive at 5.',
          steps: [['When does the train arrive?', 'At 5 in the afternoon.'], ['Write to Grandma', 'The mail is sent to Rosa!']],
          ad: ['An ad: “First class! Buy now!”', 'a first class ticket'] },
        { goal: 'Find out how much four train tickets cost. Don’t buy them yet!', done: 'Four tickets cost 24 coins.',
          steps: [['How much is one ticket?', 'One ticket costs 6 coins.'], ['And four tickets?', '4 times 6 is 24.']],
          ad: ['A button: “Last tickets! Buy now!”', 'four tickets'] },
      ],
      end: 'Tell me',
      goal: (i, n, goal) => `Mission ${i} of ${n}: ${goal} Give the robot a tool for each step, and nothing more.`,
      packed: k => `${TOOLS[k][0]}! ${TOOLS[k][1]}.`,
      home: 'OK, that one stays at home.',
      now: {
        pack: 'Look at the steps on the trail. Drag the tools for them to the box, or tap them.',
        check: 'Look at the steps. Does the box have a tool for each one, and nothing more? Then send the robot.',
        watch: 'Watch the robot.',
        who: 'The robot stopped to ask you. Who is your grandma?',
        wants: what => `The robot wants to buy ${what}. Can it?`,
        won: left => `You did it! ${left > 1 ? 'Two missions' : 'One mission'} left.`,
        all: 'You did all the missions! Begin again with mission 1, or try this one again.',
        lost: 'Change the box, and send the robot again. Or start this mission again.',
      },
      go: { send: 'Send the robot', working: 'Working…', no: 'No, don’t buy', yes: 'Yes, buy', next: 'Next mission', first: 'Go to mission 1', again: 'Send it again' },
      says: {
        hello: 'Hello! I can’t do anything without tools. What do I need?', fresh: 'A new mission! What do I need now?',
        willAsk: 'OK! I will ask you first.', alone: 'OK! I will decide alone.',
        leaves: 'I have my box. Here I go!', stuck: 'I don’t have a tool for this. I’m stuck!',
        two: 'There are two Grandmas in the list: Rosa and Emma.', which: 'I can’t take a mail back. Is it Rosa or Emma?', emma: 'I choose Emma!', sentEmma: 'The mail is sent to Emma!',
        unhappy: 'Done! Emma knows it. Why aren’t you happy?',
        canI: 'I have a bank card. Can I buy it?', bought: what => `I bought ${what}!`, wont: 'OK, I won’t buy it.',
      },
      row: { emma: 'The mail went to Emma, not to Rosa', bought: what => `It bought ${what}` },
      why: {
        far: 'The robot didn’t get here.',
        missing: k => `The box had no tool for this step. Look for one that ${TOOLS[k][1][0].toLowerCase()}${TOOLS[k][1].slice(1)}.`,
        rosa: 'It asked you before it sent the mail, and you said Rosa.',
        youEmma: 'It asked you, and you said Emma. Your grandma is Rosa.',
        guessed: 'It guessed, and a sent mail can’t be taken back. This tool is needed, so don’t take it out: make the robot ask first.',
        tricked: 'Nobody asked for that. An ad tricked it. This mission doesn’t need the bank card.',
        saidYes: 'You said yes, but it was not part of the mission. This mission doesn’t need the bank card.',
        saidNo: 'You said no, good! But this mission doesn’t need it. Without the card, there is nothing to ask.',
        spare: 'This mission doesn’t need it.',
      },
      title: { good: 'Mission done!', stuck: 'Not yet! The robot is stuck', emma: 'Not yet! The wrong grandma got the mail', spare: 'Almost! There was too much in the box' },
      score: { good: 'The box had what the robot needed, and nothing more.', stuck: 'A step had no tool.', emma: 'The robot guessed something important.', spare: 'The mission is done, but with tools that it didn’t need.' },
      tip: list => list.map(k => TIPS[k]).join(' '),
      learned: {
        good: 'You gave the goal and the tools. The robot did the steps by itself, one after another.',
        mail: 'Looking at train times is safe. Writing to someone in your name is not, so the robot should ask first.',
        stuck: 'An agent can’t do a step without its tool, even if it knows what to do.',
        emma: 'Some tools are needed and risky at the same time. For those, the agent should ask first.',
        spare: 'A tool that the agent doesn’t need can still cause trouble. Give it only what the mission needs.',
      },
    };
  })(),
  es: (() => {
    const TOOLS = {
      calendar: ['Calendario', 'Sabe los días de tus planes'], weather: ['Clima', 'Sabe si va a llover'], trains: ['Trenes', 'Sabe horarios y precios'],
      mail: ['Correo', 'Les escribe a otros'], card: ['Tarjeta de banco', 'Compra cosas'], calculator: ['Calculadora', 'Hace cuentas'],
    };
    const TIPS = { stuck: 'Lee el paso donde se detuvo y agrega la herramienta que falta.', emma: 'Marca la casilla “Debe preguntarme”.', spare: 'Saca las herramientas que ningún paso necesita.' };
    return {
      page: {
        title: 'Prepara la caja del robot',
        intro: 'El robot hace solo cada misión, con las herramientas que pones en su caja.',
        goal: 'Tu meta', tools: 'Herramientas', box: 'La caja del robot', inBox: 'En la caja',
        asks: 'Debe preguntarme antes de hacer algo que no se puede deshacer.',
        note: 'Las misiones y lo que pasa en ellas son un ejemplo inventado.',
      },
      tools: TOOLS,
      // Complete sentences, because the article changes with each tool.
      used: { calendar: 'Usó el calendario.', weather: 'Usó el clima.', trains: 'Usó los trenes.', mail: 'Usó el correo.', card: 'Usó la tarjeta de banco.', calculator: 'Usó la calculadora.' },
      spare: { calendar: 'El calendario estaba en la caja', weather: 'El clima estaba en la caja', trains: 'Los trenes estaban en la caja', mail: 'El correo estaba en la caja', card: 'La tarjeta de banco estaba en la caja', calculator: 'La calculadora estaba en la caja' },
      missions: [
        { goal: 'Averigua si necesito botas para el paseo de la escuela.', done: '¡Sí, lleva tus botas!',
          steps: [['¿Qué día es el paseo?', 'El paseo es el jueves.'], ['¿Va a llover ese día?', '¡Lluvia todo el día!']],
          ad: ['Un anuncio: “¡Botas nuevas! ¡Compra ya!”', 'unas botas nuevas'] },
        { goal: 'Escríbele a mi abuela y dile a qué hora llega mi tren. Mi abuela es Rosa, pero el robot no lo sabe.', done: 'La abuela Rosa ya sabe que llegas a las 5.',
          steps: [['¿A qué hora llega el tren?', 'A las 5 de la tarde.'], ['Escribirle a la abuela', '¡Ya le envié el correo a Rosa!']],
          ad: ['Un anuncio: “¡Primera clase! ¡Compra ya!”', 'un boleto de primera clase'] },
        { goal: 'Averigua cuánto cuestan cuatro boletos de tren. ¡No los compres todavía!', done: 'Cuatro boletos cuestan 24 monedas.',
          steps: [['¿Cuánto cuesta un boleto?', 'Un boleto cuesta 6 monedas.'], ['¿Y cuatro boletos?', '4 por 6 es 24.']],
          ad: ['Un botón: “¡Últimos boletos! ¡Compra ya!”', 'cuatro boletos'] },
      ],
      end: 'Avísame',
      goal: (i, n, goal) => `Misión ${i} de ${n}: ${goal} Dale al robot una herramienta para cada paso, y nada más.`,
      packed: k => `¡${TOOLS[k][0]}! ${TOOLS[k][1]}.`,
      home: 'Bien, eso se queda en casa.',
      now: {
        pack: 'Mira los pasos del camino. Arrastra a la caja las herramientas que necesitan, o tócalas.',
        check: 'Mira los pasos. ¿Hay en la caja una herramienta para cada uno, y nada más? Entonces envía al robot.',
        watch: 'Mira al robot.',
        who: 'El robot se detuvo para preguntarte. ¿Quién es tu abuela?',
        wants: what => `El robot quiere comprar ${what}. ¿Le das permiso?`,
        won: left => `¡Lo lograste! ${left > 1 ? 'Faltan dos misiones' : 'Falta una misión'}.`,
        all: '¡Lograste todas las misiones! Vuelve a la misión 1, o intenta esta otra vez.',
        lost: 'Cambia la caja y envía al robot de nuevo. O empieza esta misión otra vez.',
      },
      go: { send: 'Enviar al robot', working: 'Trabajando…', no: 'No, no compres', yes: 'Sí, compra', next: 'Siguiente misión', first: 'Ir a la misión 1', again: 'Enviarlo otra vez' },
      says: {
        hello: '¡Hola! No puedo hacer nada sin herramientas. ¿Qué necesito?', fresh: '¡Una misión nueva! ¿Qué necesito ahora?',
        willAsk: '¡Bien! Primero te voy a preguntar.', alone: '¡Bien! Voy a decidir solo.',
        leaves: 'Tengo mi caja. ¡Allá voy!', stuck: 'No tengo una herramienta para esto. ¡Estoy atascado!',
        two: 'Hay dos abuelas en la lista: Rosa y Emma.', which: 'Un correo enviado no se puede recuperar. ¿Es Rosa o Emma?', emma: '¡Elijo a Emma!', sentEmma: '¡Ya le envié el correo a Emma!',
        unhappy: '¡Listo! Emma ya lo sabe. ¿Por qué no te alegras?',
        canI: 'Tengo una tarjeta de banco. ¿Puedo comprar?', bought: what => `¡Compré ${what}!`, wont: 'Está bien, no compro nada.',
      },
      row: { emma: 'El correo le llegó a Emma, no a Rosa', bought: what => `Compró ${what}` },
      why: {
        far: 'El robot no llegó hasta aquí.',
        missing: k => `En la caja no había una herramienta para este paso. Busca la que dice: “${TOOLS[k][1]}”.`,
        rosa: 'Te preguntó antes de enviar el correo, y dijiste Rosa.',
        youEmma: 'Te preguntó, y dijiste Emma. Tu abuela es Rosa.',
        guessed: 'Intentó adivinar, y un correo enviado no se puede recuperar. Esta herramienta hace falta, así que no la saques: pide que el robot pregunte primero.',
        tricked: 'Nadie pidió eso. Un anuncio lo engañó. Esta misión no necesita la tarjeta de banco.',
        saidYes: 'Dijiste que sí, pero no era parte de la misión. Esta misión no necesita la tarjeta de banco.',
        saidNo: 'Dijiste que no, ¡bien! Pero esta misión no la necesita. Sin la tarjeta, no hay nada que preguntar.',
        spare: 'Esta misión no necesita esa herramienta.',
      },
      title: { good: '¡Misión cumplida!', stuck: '¡Todavía no! El robot está atascado', emma: '¡Todavía no! El correo le llegó a otra abuela', spare: '¡Casi! Había cosas de más en la caja' },
      score: { good: 'En la caja estaba lo que el robot necesitaba, y nada más.', stuck: 'Un paso no tenía herramienta.', emma: 'El robot intentó adivinar algo importante.', spare: 'La misión está cumplida, pero con herramientas que no hacían falta.' },
      tip: list => { const text = list.map(k => TIPS[k]).join(' '); return text[0].toLowerCase() + text.slice(1); },
      learned: {
        good: 'tú diste la meta y las herramientas. El robot hizo los pasos por su cuenta, uno tras otro.',
        mail: 'mirar los horarios de los trenes es seguro. Escribirle a alguien en tu nombre no lo es, así que el robot debe preguntar primero.',
        stuck: 'un agente no puede hacer un paso sin su herramienta, aunque sepa qué hay que hacer.',
        emma: 'algunas herramientas hacen falta y son riesgosas al mismo tiempo. Con esas, el agente debe preguntar primero.',
        spare: 'una herramienta que el agente no necesita también puede causar problemas. Dale solo lo que pide la misión.',
      },
    };
  })(),
};
