// The lessons in Spanish. Same names as in ../lessons.js, plus the title.
// `from` is the fingerprint of the English text this one was made from. If the English changes,
// `npm run generate` says so, and gives the new fingerprint to write here after reviewing the Spanish.
exports.text = {
  'how-does-a-machine-learn': {
    from: '5b20076dd48c',
    title: '¿Cómo aprende una máquina?',
    strip:
      'Cómic de cuatro viñetas numeradas. 1: le muestras al robot la foto de un gato. 2: intenta adivinar: ¿perro? 3: no es, y sus perillas giran un poco. 4: después de muchas fotos ve un gato nuevo y dice: ¡gato!',
    answer: 'Como tú aprendiste a reconocer un gato: ve muchos ejemplos, intenta adivinar y alguien la corrige.',
    alt: 'Un robot mira la foto de un gato y dice: ¿perro? Lo corrigen, sus perillas giran y, después de muchas fotos, reconoce un gato nuevo.',
    explain: `En estos dibujos, el robot es la IA. Por dentro tiene unas perillas pequeñas, como la del volumen de un radio. Lo que responde depende de hacia dónde apuntan.

Al principio apuntan a cualquier lado, así que el robot solo puede adivinar. Le muestras una foto y dice: "¿Perro?". Tú le dices la respuesta correcta, y las perillas giran un poco para que la próxima vez se acerque más.

Una sola foto cambia muy poco. Pero después de muchas fotos de gatos y perros, las perillas quedan en una buena posición. Por eso puede reconocer un gato que nunca ha visto: sus perillas ya guardan lo que los gatos tienen en común. Esta práctica se llama *entrenamiento*.`,
    body: `## Te toca

Ahora la máquina eres tú. Nadie te va a decir la regla. Mira los ejemplos, piensa tu respuesta y sigue leyendo.

{{blips | Tres blips y tres figuras que no son blips. El nuevo cuadrado azul con la cola rizada, ¿es un blip?}}

### La respuesta

**Sí, es un blip.** Todos los blips tienen la cola rizada, y las otras figuras no. El color no puede ser la regla, porque hay un blip amarillo y también una figura amarilla que no es un blip. La forma tampoco: en los dos grupos hay figuras redondas, cuadradas y triangulares.

Nunca habías visto uno azul, y nadie te dio la regla. La encontraste comparando ejemplos. Una máquina hace lo mismo, pero no puede decir la regla con palabras. Solo tiene la posición de sus perillas.

## Dónde deja de funcionar la comparación

- **Las perillas son números.** Aprender es cambiar esos números hasta que las respuestas mejoran.
- **Solo conoce sus ejemplos.** Si todos los gatos que vio eran anaranjados, un gato negro puede confundirla.
- **Necesita muchos más ejemplos que tú.** A un niño le bastan unos pocos para aprender qué es un gato.
- **Algunas máquinas aprenden sin que nadie les dé las respuestas.** Buscan grupos, o intentan adivinar una parte escondida, como la palabra que sigue en una oración.`,
    one: 'Una máquina aprende así: intenta, revisa y ajusta, una y otra vez.',
  },
  'what-is-a-neural-network': {
    from: 'e8710273855e',
    title: "¿Qué es una red neuronal?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: llega el dibujo de un gato. 2: los primeros ayudantes ven líneas. 3: los siguientes ven partes: una oreja, unos bigotes, un ojo. 4: el último ayudante las suma y dice: ¡gato!',
    answer: 'Es un equipo de ayudantes diminutos que se pasan pistas hasta que pueden responder.',
    alt: 'El dibujo de un gato pasa por un equipo: la primera fila encuentra líneas, la siguiente encuentra partes y el último ayudante responde: gato.',
    explain: `¿Qué hay dentro del robot? Un equipo de ayudantes diminutos, en filas. Ninguno puede ver un gato completo. La primera fila solo nota líneas. La siguiente recibe esas líneas y las une en partes: una oreja, unos bigotes, un ojo. El último ayudante suma las partes y decide: "¡Gato!".

Las conexiones entre los ayudantes también importan. Una conexión fuerte significa "haz caso a esta pista", y una débil significa "esta pista casi no cuenta". Estas conexiones son las perillas de la [pregunta 1](how-does-a-machine-learn.md). Cuando el equipo se equivoca, unas conexiones se hacen más fuertes y otras más débiles. Así aprende el equipo.`,
    body: `## Te toca

Tú eres un ayudante. Cada pista te da puntos. Suma los puntos de cada animal. ¿Con cuál dices "gato"?

{{one-helper | Las orejas puntiagudas dan 2 puntos, los bigotes dan 2 y los ladridos quitan 5. El animal A tiene orejas y bigotes. El animal B tiene orejas y bigotes, y además ladra. El ayudante dice gato con más de 3 puntos.}}

### La respuesta

**El animal A.** Tiene orejas puntiagudas y bigotes: 2 + 2 = 4. Es más de 3, así que dices: "¡Gato!".

El animal B tiene las mismas orejas y los mismos bigotes, pero también ladra: 2 + 2 - 5 = -1. No es un gato. Seguramente es un perro.

Esos puntos son las conexiones. El -5 es una conexión fuerte que dice "no", porque los gatos no ladran. Un ayudante solo puede sumar puntos, pero muchos juntos pueden reconocer cosas mucho más difíciles.

## Dónde deja de funcionar la comparación

- **Los ayudantes son cuentas pequeñas.** Se llaman *neuronas*. Cada una multiplica, suma y pasa un número.
- **Nadie les dice en qué fijarse.** Encuentran sus propias pistas mientras aprenden. "Líneas" y "orejas" sirven para contar la historia, pero muchas pistas reales no tienen nombre.
- **Los equipos reales son mucho más grandes.** Los grandes tienen miles de millones de conexiones.
- **No es un cerebro.** La idea se inspiró en los cerebros, pero un cerebro real es muchísimo más complejo.`,
    one: 'Cada ayudante hace algo diminuto. Juntos, en filas, pueden reconocer un gato.',
  },
};
