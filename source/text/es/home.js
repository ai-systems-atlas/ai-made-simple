// The home page in Spanish. `from` is the English text that it was made from: `npm run generate` warns if that one changes.
module.exports = {
  from: '8f82b4d59d80',
  cover: 'AI Made Simple. Conceptos complejos. Explicaciones simples.',
  map: 'Un camino de puntos con doce dibujos pequeños y un robot al final, uno para cada pregunta de la lista de abajo.',
  all: 'Todas las preguntas',
  path: 'el-camino',
  stages: ['Cómo aprende la IA', 'Cómo usa la IA las palabras', 'En qué falla la IA', 'IA que te ayuda'],
  captions: {
    'how-does-a-machine-learn': 'Le muestras muchas fotos de gatos',
    'what-is-a-neural-network': 'Un equipo que se pasa pistas',
    'what-is-a-token': 'Palabras partidas en bloques de juguete',
    'how-does-ai-write': 'Un juego de completar la oración',
    'what-is-an-embedding': 'Un mapa donde las palabras parecidas son vecinas',
    'what-does-a-transformer-do': 'Una clase donde las palabras se miran entre ellas',
    'why-does-ai-make-things-up': 'Un estudiante que responde sin saber',
    'what-does-ai-remember': 'Un escritorio pequeño que se llena',
    'what-is-rag': 'Un examen con el libro abierto',
    'what-is-an-agent': 'Un ayudante con una caja de herramientas',
    'how-do-many-agents-work-together': 'Una cocina donde cada quien tiene su trabajo',
    'how-do-we-know-it-did-well': 'Un maestro con una lista para revisar',
    'create-your-own-agent': 'Tú explicas el trabajo, la IA escribe el código',
  },
  page: ({ cover, map, link, list, issues }) => `<h1 align="center">
${cover}
</h1>

La IA se suele explicar con palabras difíciles. Aquí, cada idea se explica con algo que ya conoces: la foto de un gato, un bloque de juguete, un escritorio desordenado.

**¿Es para ti?** Sí, si tienes curiosidad. Tal vez trabajas en tecnología y quieres una explicación más simple, o tal vez empiezas desde cero. No necesitas saber matemáticas ni programar.

**Al final, vas a poder:**

- explicar con tus propias palabras cómo funciona la IA
- darte cuenta de cuándo hay que revisar bien su respuesta
- crear tu propio agente, un ayudante que hace una tarea por ti

## El camino

${map}

El robot empieza desde cero, como tú. En cada lección recoge algo nuevo, y al final está listo para trabajar para ti.

**¿Por dónde empiezas?**

- **¿La IA es nueva para ti?** Empieza con la pregunta 1 y sigue el camino.
- **¿Usas ChatGPT o Claude?** Lee ${link('how-does-ai-write')} y ${link('why-does-ai-make-things-up')}
- **¿Quieres tu propio agente?** Lee ${link('what-is-an-agent')} y luego ${link('create-your-own-agent', 'crea uno')}.

${list}

## ¿Qué hay en una lección?

1. **Un dibujo** que se mueve, y un cómic con la misma historia, para leer a tu ritmo.
2. **¿Qué está pasando?** La misma idea en pocas palabras.
3. **Te toca.** Una pregunta para ti, con la respuesta explicada.
4. **Dónde deja de funcionar.** Las comparaciones ayudan, pero no son perfectas. Decimos en qué fallan.
5. **Una cosa para recordar.**

## ¿Algo te confundió?

Entonces podemos explicarlo mejor. [Cuéntanos](${issues}) qué parte no quedó clara, o qué pregunta te gustaría ver aquí.

## ¿Puedes usarlo?

Sí. Comparte y cambia las lecciones y los dibujos, y di que vienen de AI Made Simple ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)). El código también es de uso libre, con la [licencia MIT](https://opensource.org/license/mit) (en inglés).

<sub>Parte de AI Systems Atlas.</sub>
`,
};
