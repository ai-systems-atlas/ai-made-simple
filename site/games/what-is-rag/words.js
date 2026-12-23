// The words of this game, one table for each language. game.js has the only copy of the logic.
// `page` has the words that are in game.html: the build writes them there.
// In `pool`, each page has: title, text, what the robot answers with it, and why that is wrong (no reason: it is the right page).
const WORDS = {
  en: {
    page: {
      title: 'Find the page for the robot',
      intro: "The robot has an exam about a town it doesn't know. It answers with the page that you put on its desk.",
      goal: 'Your goal', pages: 'Pages', desk: "On the robot's desk", exam: 'The exam',
      note: "The town, the pages and the robot's answers are an invented example.",
    },
    goal: n => `Help the robot get ${n} right answers of ${n}. For each question, only one page has the right answer.`,
    question: (i, n) => `Question ${i} of ${n}`,
    none: ['No page', 'Let it answer from memory.'],
    tried: 'This one was wrong', right: '(right)', wrong: '(wrong)',
    asks: { first: 'I have never been to this town. Can you give me a page?', next: 'Next! I don’t know this one. Is there a page?', better: 'This one was wrong. Is there a better page?' },
    thinks: 'No page? Hmm, let me think…', reads: 'Let me read this…', sure: 'I’m sure!', sureAll: 'I’m sure about all my answers!',
    now: {
      read: 'Read the pages. Drag the one that answers the question to the robot’s desk, or tap it.',
      watch: 'Watch the robot.',
      keep: 'It sounds sure. But is that the right page? Keep the answer, or give it another page.',
      grading: 'The teacher is looking at the exam.',
      won: 'You did it! Take a new exam, or try this one again.',
      lost: 'Fix only the wrong answers, or try again from the start.',
    },
    go: { hand: 'Hand in the exam', next: 'Next question', checking: 'Checking…', fresh: 'New exam', fix: 'Fix the wrong answers' },
    won: 'All right! Thank you for the pages!', lost: 'Wrong? But I was so sure!',
    wonTitle: 'A perfect exam!', lostTitle: (right, n) => `Not yet! ${right} of ${n} are right`,
    wonScore: 'You found the right page for every question.', lostScore: 'The robot sounded sure every time, also when it was wrong.',
    why: { none: 'It had no page. It never learned about this town, so it guessed.', page: title => `It read it in “${title}”.` },
    tip: 'Before you give a page, look at three things. Is it about the same place? Does it answer the question? Is it new?',
    learned: 'The robot doesn’t check if the page is the right one. It sounds just as sure with a good page, a bad page or no page at all. Its answer is only as good as the page it gets.',
    pool: [
      { ask: 'When does the pool close on Sunday?', memory: 'At 8!', pages: [
        ['Pool hours, this year', 'Monday to Friday: 9 to 8. Sunday: 10 to 2.', 'At 2!'],
        ['Pool hours, five years ago', 'Sunday: 10 to 6.', 'At 6!', 'The page was about the pool, but it was old.'],
        ['Library hours', 'Sunday: 10 to 4.', 'At 4!', 'That is when the library closes, not the pool.'],
      ] },
      { ask: 'Can I eat my lunch in the library?', memory: 'Yes, of course!', pages: [
        ['Library rules', 'Please don’t bring food. Water is fine.', 'No, only water!'],
        ['Café next to the library', 'Lunch: soup and bread, from 12 to 2.', 'Yes, soup and bread!', 'The page says “lunch” and “library”, but it is about the café.'],
        ['School rules', 'You can eat your lunch in the yard.', 'Yes, in the yard!', 'That is a rule of the school, not of the library.'],
      ] },
      { ask: 'How many days can I keep a library book?', memory: '30 days!', pages: [
        ['Your library card', 'Three books at a time. Bring them back after 21 days.', '21 days!'],
        ['Take care of a book', 'Keep it dry, and it can last 100 years.', '100 years!', 'That is how long a book can last, not how long you can keep it.'],
        ['Toy library', 'You can keep a toy for 7 days.', '7 days!', 'That is for toys, not for books.'],
      ] },
      { ask: 'Which bus goes to the beach?', memory: 'Bus 1!', pages: [
        ['Buses, this year', 'Bus 7: beach. Bus 3: hospital.', 'Bus 7!'],
        ['Buses, before the new road', 'Bus 3: beach.', 'Bus 3!', 'The page was about buses, but it was old. Now bus 3 goes to the hospital.'],
        ['Beach Hotel', 'Bus 5 stops at our door, in the center of town.', 'Bus 5!', 'The page says “beach” and “bus”, but that is only the name of a hotel.'],
      ] },
      { ask: 'When does the market open on Saturday?', memory: 'At 7!', pages: [
        ['The market', 'Fruit and flowers, every Saturday from 8 to 1.', 'At 8!'],
        ['Supermarket', 'Open every day from 9 to 9.', 'At 9!', 'That is the supermarket, not the market.'],
        ['Music next to the market', 'Every Saturday at 11.', 'At 11!', 'That is when the music starts.'],
      ] },
      { ask: 'What do I need to ride a horse at the farm?', memory: 'A big hat!', pages: [
        ['Horses at the farm', 'Come with long pants. We give you a helmet.', 'Long pants!'],
        ['Bikes at the farm', 'Bring your own helmet to ride.', 'My own helmet!', 'That is for the bikes. For the horses, they give you a helmet.'],
        ['What does a horse need?', 'Water, grass and a place to run.', 'Water and grass!', 'That is what the horse needs, not what you need.'],
      ] },
    ],
  },
  es: {
    page: {
      title: 'Encuentra la página para el robot',
      intro: 'El robot tiene un examen sobre un pueblo que no conoce. Responde con la página que pones en su escritorio.',
      goal: 'Tu meta', pages: 'Páginas', desk: 'En el escritorio del robot', exam: 'El examen',
      note: 'El pueblo, las páginas y las respuestas del robot son un ejemplo inventado.',
    },
    goal: n => `Ayuda al robot a tener ${n} respuestas correctas de ${n}. En cada pregunta, solo una página tiene la respuesta correcta.`,
    question: (i, n) => `Pregunta ${i} de ${n}`,
    none: ['Sin página', 'Que responda de memoria.'],
    tried: 'Esta no era', right: '(bien)', wrong: '(mal)',
    asks: { first: 'Nunca he estado en este pueblo. ¿Me das una página?', next: '¡La siguiente! Esta no la sé. ¿Hay una página?', better: 'Esta respuesta estaba mal. ¿Hay una página mejor?' },
    thinks: '¿Sin página? Mmm, déjame pensar…', reads: 'Déjame leer esto…', sure: '¡Estoy seguro!', sureAll: '¡Estoy seguro de todas mis respuestas!',
    now: {
      read: 'Lee las páginas. Arrastra al escritorio del robot la que responde la pregunta, o tócala.',
      watch: 'Mira al robot.',
      keep: 'Suena seguro. Pero ¿es la página correcta? Quédate con la respuesta, o dale otra página.',
      grading: 'La maestra está revisando el examen.',
      won: '¡Lo lograste! Haz un examen nuevo, o intenta este otra vez.',
      lost: 'Corrige solo las respuestas equivocadas, o intenta otra vez desde el principio.',
    },
    go: { hand: 'Entregar el examen', next: 'Siguiente pregunta', checking: 'Revisando…', fresh: 'Examen nuevo', fix: 'Corregir las respuestas' },
    won: '¡Todo bien! ¡Gracias por las páginas!', lost: '¿Mal? ¡Pero si estaba muy seguro!',
    wonTitle: '¡Un examen perfecto!', lostTitle: (right, n) => `¡Todavía no! ${right} de ${n} ${right === 1 ? 'está' : 'están'} bien`,
    wonScore: 'Encontraste la página correcta para cada pregunta.', lostScore: 'El robot sonó seguro todas las veces, también cuando se equivocó.',
    why: { none: 'No tenía página. Nunca aprendió nada de este pueblo, así que intentó adivinar.', page: title => `Lo leyó en “${title}”.` },
    tip: 'antes de dar una página, fíjate en tres cosas. ¿Habla del mismo lugar? ¿Responde la pregunta? ¿Está al día?',
    learned: 'el robot no revisa si la página es la correcta. Suena igual de seguro con una página buena, con una mala o sin ninguna. Su respuesta es tan buena como la página que recibe.',
    pool: [
      { ask: '¿A qué hora cierra la piscina el domingo?', memory: '¡A las 8!', pages: [
        ['Horario de la piscina, este año', 'Lunes a viernes: de 9 a 8. Domingo: de 10 a 2.', '¡A las 2!'],
        ['Horario de la piscina, hace cinco años', 'Domingo: de 10 a 6.', '¡A las 6!', 'La página era sobre la piscina, pero era vieja.'],
        ['Horario de la biblioteca', 'Domingo: de 10 a 4.', '¡A las 4!', 'A esa hora cierra la biblioteca, no la piscina.'],
      ] },
      { ask: '¿Puedo almorzar en la biblioteca?', memory: '¡Sí, claro!', pages: [
        ['Reglas de la biblioteca', 'Por favor, no traigas comida. El agua sí se permite.', '¡No, solo agua!'],
        ['Café junto a la biblioteca', 'Almuerzo: sopa y pan, de 12 a 2.', '¡Sí, sopa y pan!', 'La página dice “almuerzo” y “biblioteca”, pero habla del café.'],
        ['Reglas de la escuela', 'Puedes almorzar en el patio.', '¡Sí, en el patio!', 'Esa regla es de la escuela, no de la biblioteca.'],
      ] },
      { ask: '¿Por cuántos días me prestan un libro?', memory: '¡30 días!', pages: [
        ['Tu tarjeta de la biblioteca', 'Te prestamos tres libros a la vez, por 21 días.', '¡21 días!'],
        ['Cómo cuidar un libro', 'Mantenlo seco, y puede durar 100 años.', '¡100 años!', 'Eso es lo que puede durar un libro, no lo que dura el préstamo.'],
        ['Préstamo de juguetes', 'Puedes llevarte un juguete por 7 días.', '¡7 días!', 'Eso es para los juguetes, no para los libros.'],
      ] },
      { ask: '¿Qué autobús va a la playa?', memory: '¡El 1!', pages: [
        ['Autobuses, este año', 'Autobús 7: playa. Autobús 3: hospital.', '¡El 7!'],
        ['Autobuses, antes del camino nuevo', 'Autobús 3: playa.', '¡El 3!', 'La página era sobre autobuses, pero era vieja. Ahora el autobús 3 va al hospital.'],
        ['Hotel Playa', 'El autobús 5 para en nuestra puerta, en el centro del pueblo.', '¡El 5!', 'La página dice “playa” y “autobús”, pero ese es solo el nombre de un hotel.'],
      ] },
      { ask: '¿A qué hora abre el mercado el sábado?', memory: '¡A las 7!', pages: [
        ['El mercado', 'Fruta y flores, todos los sábados de 8 a 1.', '¡A las 8!'],
        ['Supermercado', 'Abierto todos los días de 9 a 9.', '¡A las 9!', 'Ese es el supermercado, no el mercado.'],
        ['Música junto al mercado', 'Todos los sábados a las 11.', '¡A las 11!', 'A esa hora empieza la música.'],
      ] },
      { ask: '¿Qué necesito para montar a caballo en la granja?', memory: '¡Un sombrero grande!', pages: [
        ['Caballos en la granja', 'Ven con pantalón largo. Nosotros te damos el casco.', '¡Pantalón largo!'],
        ['Bicicletas en la granja', 'Trae tu propio casco para pasear.', '¡Mi propio casco!', 'Eso es para las bicicletas. Para los caballos, ahí te dan el casco.'],
        ['¿Qué necesita un caballo?', 'Agua, pasto y un lugar para correr.', '¡Agua y pasto!', 'Eso es lo que necesita el caballo, no lo que necesitas tú.'],
      ] },
    ],
  },
};
