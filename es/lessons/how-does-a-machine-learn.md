[English](../../lessons/how-does-a-machine-learn.md) | Español

# ¿Cómo aprende una máquina?

Como tú aprendiste a reconocer un gato: ve muchos ejemplos, intenta adivinar y alguien la corrige.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/how-does-a-machine-learn-dark.svg">
  <img src="../../assets/es/how-does-a-machine-learn-light.svg" alt="Un robot mira la foto de un gato y dice: ¿perro? Lo corrigen, sus perillas giran y, después de muchas fotos, reconoce un gato nuevo." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/how-does-a-machine-learn-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/how-does-a-machine-learn-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/how-does-a-machine-learn-steps-dark.svg">
  <img src="../../assets/es/how-does-a-machine-learn-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: le muestras al robot la foto de un gato. 2: intenta adivinar: ¿perro? 3: no es, y sus perillas giran un poco. 4: después de muchas fotos ve un gato nuevo y dice: ¡gato!" width="100%">
</picture>

## ¿Qué está pasando?

En estos dibujos, el robot es la IA. Por dentro tiene unas perillas pequeñas, como la del volumen de un radio. Lo que responde depende de hacia dónde apuntan.

Al principio apuntan a cualquier lado, así que el robot solo puede adivinar. Le muestras una foto y dice: "¿Perro?". Tú le dices la respuesta correcta, y las perillas giran un poco para que la próxima vez se acerque más.

Una sola foto cambia muy poco. Pero después de muchas fotos de gatos y perros, las perillas quedan en una buena posición. Por eso puede reconocer un gato que nunca ha visto: sus perillas ya guardan lo que los gatos tienen en común. Esta práctica se llama *entrenamiento*.

## Te toca

Ahora la máquina eres tú. Nadie te va a decir la regla. Mira los ejemplos, piensa tu respuesta y sigue leyendo.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/blips-dark.svg">
  <img src="../../assets/es/blips-light.svg" alt="Tres blips y tres figuras que no son blips. El nuevo cuadrado azul con la cola rizada, ¿es un blip?" width="100%">
</picture>

### La respuesta

**Sí, es un blip.** Todos los blips tienen la cola rizada, y las otras figuras no. El color no puede ser la regla, porque hay un blip amarillo y también una figura amarilla que no es un blip. La forma tampoco: en los dos grupos hay figuras redondas, cuadradas y triangulares.

Nunca habías visto uno azul, y nadie te dio la regla. La encontraste comparando ejemplos. Una máquina hace lo mismo, pero no puede decir la regla con palabras. Solo tiene la posición de sus perillas.

## Dónde deja de funcionar la comparación

- **Las perillas son números.** Aprender es cambiar esos números hasta que las respuestas mejoran.
- **Solo conoce sus ejemplos.** Si todos los gatos que vio eran anaranjados, un gato negro puede confundirla.
- **Necesita muchos más ejemplos que tú.** A un niño le bastan unos pocos para aprender qué es un gato.
- **Algunas máquinas aprenden sin que nadie les dé las respuestas.** Buscan grupos, o intentan adivinar una parte escondida, como la palabra que sigue en una oración.

## Recuerda una cosa

Una máquina aprende así: intenta, revisa y ajusta, una y otra vez.

---

[Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Qué es una red neuronal? →](what-is-a-neural-network.md)
