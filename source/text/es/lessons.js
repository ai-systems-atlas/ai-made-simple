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
};
