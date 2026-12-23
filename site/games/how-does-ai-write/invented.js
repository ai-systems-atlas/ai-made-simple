// The Spanish examples. GPT-2 writes badly in Spanish, so these are invented, and the page says so.
// Same format as TREE and SURPRISE, which are real. site/invented.test.js checks them.
const INVENTED = (() => {
  // Each line has the options of one place, with their percentages. The last value is what comes after each option.
  // The words that agree in gender and number are together, so every path is a correct sentence.
  const step = (...options) => ({ o: options.map(([word, p]) => [word === '.' ? word : ` ${word}`, p]), c: options.map(([, , after]) => after ?? null) });
  const last = words => step(...Object.entries(words));
  const weather = last({ frío: 44, calor: 23, viento: 9, sol: 5 });
  const slept = step(
    ['y', 36, step(
      ['soñó', 27, step(
        ['con', 58, last({ peces: 27, ratones: 22, pájaros: 9, mariposas: 4 })],
        ['que', 21, last({ volaba: 24, corría: 15, comía: 12, nadaba: 5 })],
        ['como', 3, last({ nunca: 38, siempre: 26, yo: 2 })],
      )],
      ['no', 18, step(
        ['se', 36, last({ movió: 37, despertó: 29, levantó: 12 })],
        ['quiso', 21, last({ levantarse: 28, jugar: 17, cenar: 9, moverse: 6 })],
        ['pudo', 8, last({ cenar: 18, jugar: 14, despertarse: 7 })],
      )],
      ['despertó', 11, step(
        ['con', 29, last({ hambre: 41, frío: 17, sueño: 9 })],
        ['muy', 24, last({ tarde: 28, contento: 17, temprano: 12 })],
        ['de', 6, last({ noche: 39, madrugada: 14, día: 4 })],
      )],
      ['roncó', 5, step(
        ['muy', 31, last({ fuerte: 46, bajito: 14, raro: 3 })],
        ['sin', 12, last({ parar: 51, despertarse: 8, vergüenza: 3 })],
        ['como', 9, last({ siempre: 34, nunca: 19, yo: 3 })],
      )],
    )],
    ['.', 23],
    ['porque', 13, step(
      ['estaba', 39, step(
        ['muy', 37, last({ cansado: 52, cómodo: 11, lleno: 8, aburrido: 3 })],
        ['bastante', 6, last({ cansado: 47, lleno: 9, aburrido: 5 })],
        ['algo', 4, last({ cansado: 44, aburrido: 12, triste: 7 })],
      )],
      ['tenía', 25, step(
        ['mucho', 41, last({ sueño: 57, frío: 14, miedo: 5 })],
        ['mucha', 9, last({ pereza: 34, fiebre: 11, tos: 4 })],
        ['un', 5, last({ resfriado: 18, plan: 7, secreto: 3 })],
      )],
      ['hacía', 9, step(['mucho', 44, weather], ['demasiado', 7, weather], ['muchísimo', 4, weather])],
    )],
    ['mientras', 7, step(
      ['llovía', 28, step(
        ['sin', 22, last({ parar: 63, descanso: 8, pausa: 5 })],
        ['muy', 14, last({ fuerte: 48, suave: 12, poco: 6 })],
        ['allá', 5, last({ afuera: 61, arriba: 6, lejos: 5 })],
      )],
      ['yo', 22, step(
        ['leía', 19, last({ cuentos: 23, poemas: 9, revistas: 6 })],
        ['cocinaba', 14, last({ arroz: 18, sopa: 15, huevos: 7 })],
        ['veía', 11, last({ películas: 24, televisión: 19, caricaturas: 6 })],
        ['hacía', 8, last({ tareas: 17, ejercicio: 12, galletas: 5 })],
      )],
      ['todos', 9, step(
        ['jugaban', 17, last({ afuera: 26, fútbol: 15, juntos: 6 })],
        ['comían', 12, last({ pizza: 19, pastel: 14, helado: 7 })],
        ['veían', 10, last({ películas: 27, televisión: 21, fotos: 5 })],
      )],
    )],
  );
  const places = words => step(...Object.entries(words).map(([word, p]) => [word, p, slept]));
  const tree = step(
    ['la', 41, places({ cama: 38, silla: 17, cocina: 9, ventana: 6 })],
    ['el', 33, places({ sofá: 36, piso: 14, jardín: 11, sillón: 9 })],
    ['mi', 12, places({ cama: 44, cuarto: 13, silla: 8, mochila: 4 })],
    ['una', 5, places({ caja: 29, silla: 21, manta: 12, canasta: 7 })],
  );

  // The scores of four words, and 300 other words with a score of 0. The chances come from them with the real formula
  // of the temperature: e^(score / temperature), divided by the sum for all the words.
  const words = { ' pastel': 5, ' helado': 4.3, ' pedazo': 3.9, ' plato': 3.4 }, OTHERS = 300;
  const chances = heat => {
    if (!heat) return Object.keys(words).map((_, i) => (i ? 0 : 100));
    const each = Object.values(words).map(score => Math.exp(score / heat)), sum = each.reduce((a, b) => a + b) + OTHERS;
    return each.map(e => (e / sum) * 100);
  };
  const endings = {
    0: [' pastel enorme y bailaron hasta tarde.'],
    0.5: [
      ' pastel de chocolate y cantaron juntos.',
      ' helado de fresa y jugaron en el patio.',
      ' pedazo de pastel y tomaron limonada.',
      ' pastel con velas y pidieron un deseo.',
      ' plato de arroz con pollo.',
      ' helado y se rieron mucho.',
      ' pastel de zanahoria que hizo la abuela.',
      ' pedazo de pizza y siguieron bailando.',
      ' pastel con fresas y nadie quiso irse.',
      ' helado de vainilla con galletas.',
      ' plato de sopa antes de bailar.',
      ' pastel tan rico que pidieron más.',
    ],
    1: [
      ' taco gigante y después bailaron con el perro.',
      ' pastel con forma de dinosaurio.',
      ' mango y guardaron las semillas.',
      ' helado de maíz que nadie conocía.',
      ' sándwich tan alto que necesitaron una escalera.',
      ' plato de fideos al ritmo de la música.',
      ' pastel verde y adivinaron el sabor.',
      ' queso muy fuerte y brindaron con jugo de pera.',
      ' pedazo de sandía y contaron chistes de robots.',
      ' caldo caliente, aunque era verano.',
      ' pan con miel y saludaron a las abejas.',
      ' huevo frito con sombrero de tomate.',
    ],
    1.5: [
      ' paraguas de sopa que cantaba los lunes.',
      ' pastel con ruedas y la luna pidió cambio.',
      ' zapato dulce porque la escalera tenía sueño.',
      ' reloj con mantequilla y siete nubes aplaudieron.',
      ' tambor relleno de martes y mucha ventana.',
      ' helado cuadrado que estudiaba para pez.',
      ' semáforo maduro, pero el río ya tenía calcetines.',
      ' calendario frito y después doblaron el viento.',
      ' plato de botones con salsa de elefante azul.',
      ' silencio crujiente y el sofá ganó la carrera.',
      ' lápiz al horno mientras la pared bostezaba.',
      ' globo salado que hablaba en escaleras.',
    ],
    2: [
      ' lunes tornillo nadando queso arriba violín casi.',
      ' de ventana jugo trece peine sin volar nunca azul.',
      ' cucharón teléfono lluvia pato pato brújula ocho.',
      ' nube que si calcetín eléctrico tortuga martillo.',
      ' botón flan kilómetro aunque pez de escoba gris.',
      ' cinco arriba mermelada tren orejas plim.',
      ' zanahoria cuando pared entre sí luna pedal.',
      ' grillo matemático puerta sopa sopa hacia ayer.',
      ' tambor jirafa y y correo dulce sótano.',
      ' imán de cosquillas nueve planeta cuchara ruido.',
      ' plátano mapa lento sin ajedrez trueno no.',
      ' espejo rueda papel tos mantel galaxia uf.',
    ],
  };
  const surprise = { start: 'En la fiesta, todos comieron un', words: Object.keys(words), dial: [0, 0.5, 1, 1.5, 2].map(heat => ({ heat, chance: chances(heat), endings: endings[heat] })) };
  return { es: { tree, surprise } };
})();
