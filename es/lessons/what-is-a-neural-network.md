[English](../../lessons/what-is-a-neural-network.md) | Español

# ¿Qué es una red neuronal?

Es un equipo de ayudantes diminutos que se pasan pistas hasta que pueden responder.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-a-neural-network-dark.svg">
  <img src="../../assets/es/what-is-a-neural-network-light.svg" alt="El dibujo de un gato pasa por un equipo: la primera fila encuentra líneas, la siguiente encuentra partes y el último ayudante responde: gato." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/what-is-a-neural-network-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/what-is-a-neural-network-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-a-neural-network-steps-dark.svg">
  <img src="../../assets/es/what-is-a-neural-network-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: llega el dibujo de un gato. 2: los primeros ayudantes ven líneas. 3: los siguientes ven partes: una oreja, unos bigotes, un ojo. 4: el último ayudante las suma y dice: ¡gato!" width="100%">
</picture>

## ¿Qué está pasando?

¿Qué hay dentro del robot? Un equipo de ayudantes diminutos, en filas. Ninguno puede ver un gato completo. La primera fila solo nota líneas. La siguiente recibe esas líneas y las une en partes: una oreja, unos bigotes, un ojo. El último ayudante suma las partes y decide: "¡Gato!".

Las conexiones entre los ayudantes también importan. Una conexión fuerte significa "haz caso a esta pista", y una débil significa "esta pista casi no cuenta". Estas conexiones son las perillas de la [pregunta 1](how-does-a-machine-learn.md). Cuando el equipo se equivoca, unas conexiones se hacen más fuertes y otras más débiles. Así aprende el equipo.

## Te toca

Tú eres un ayudante. Cada pista te da puntos. Suma los puntos de cada animal. ¿Con cuál dices "gato"?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/one-helper-dark.svg">
  <img src="../../assets/es/one-helper-light.svg" alt="Las orejas puntiagudas dan 2 puntos, los bigotes dan 2 y los ladridos quitan 5. El animal A tiene orejas y bigotes. El animal B tiene orejas y bigotes, y además ladra. El ayudante dice gato con más de 3 puntos." width="100%">
</picture>

### La respuesta

**El animal A.** Tiene orejas puntiagudas y bigotes: 2 + 2 = 4. Es más de 3, así que dices: "¡Gato!".

El animal B tiene las mismas orejas y los mismos bigotes, pero también ladra: 2 + 2 - 5 = -1. No es un gato. Seguramente es un perro.

Esos puntos son las conexiones. El -5 es una conexión fuerte que dice "no", porque los gatos no ladran. Un ayudante solo puede sumar puntos, pero muchos juntos pueden reconocer cosas mucho más difíciles.

## Dónde deja de funcionar la comparación

- **Los ayudantes son cuentas pequeñas.** Se llaman *neuronas*. Cada una multiplica, suma y pasa un número.
- **Nadie les dice en qué fijarse.** Encuentran sus propias pistas mientras aprenden. "Líneas" y "orejas" sirven para contar la historia, pero muchas pistas reales no tienen nombre.
- **Los equipos reales son mucho más grandes.** Los grandes tienen miles de millones de conexiones.
- **No es un cerebro.** La idea se inspiró en los cerebros, pero un cerebro real es muchísimo más complejo.

## Recuerda una cosa

Cada ayudante hace algo diminuto. Juntos, en filas, pueden reconocer un gato.

---

[← ¿Cómo aprende una máquina?](how-does-a-machine-learn.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Qué es un token? →](what-is-a-token.md)
