[English](../../lessons/what-is-an-embedding.md) | Español

# ¿Qué es un embedding?

Es la dirección de una palabra en un mapa donde las palabras parecidas viven cerca.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-an-embedding-dark.svg">
  <img src="../../assets/es/what-is-an-embedding-light.svg" alt="Un mapa de palabras: gato y perro están cerca, los vehículos están en otra esquina, la comida en una tercera, y cachorro llega junto a perro." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/what-is-an-embedding-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/what-is-an-embedding-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-an-embedding-steps-dark.svg">
  <img src="../../assets/es/what-is-an-embedding-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: gato recibe un lugar en el mapa. 2: perro y cachorro viven cerca de gato; auto y camión viven lejos. 3: la dirección de gato es una lista de números. 4: con números, la IA puede medir que gato y perro están cerca, y que gato y auto están lejos." width="100%">
</picture>

## ¿Qué está pasando?

El número de un [token](what-is-a-token.md) es solo una etiqueta. No dice que "gato" y "perro" se parecen. La IA necesita algo mejor: un lugar en un mapa.

Imagina que cada palabra tiene una casa ahí. Gato y perro viven en la misma calle. Los autos, los camiones y los buses viven en otra esquina, y la comida tiene la suya. Cuando llega "cachorro", recibe una casa junto a "perro".

¿Cómo sabe la IA dónde ponerlas? Mientras practica con mucho texto, las palabras que aparecen en oraciones parecidas terminan cerca. La dirección de una palabra se llama *embedding*, y es una lista de números. Esta tiene 768, y la de "gato" empieza con 0.010, 0.037, 0.164. Con números, una computadora puede medir qué tan cerca están dos palabras.

Las distancias y los números son reales. Los medimos con las palabras en inglés, y aquí las ves traducidas.

## Te toca

¿Qué palabra vive más cerca de "feliz"?

- sonrisa
- triste
- cachorro
- pastel

Elige una y piensa por qué. Esto es lo que dice el mapa.

### La respuesta

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/near-happy-dark.svg">
  <img src="../../assets/es/near-happy-light.svg" alt="Cercanía a feliz: triste 0.55, sonrisa 0.45, cachorro 0.33, pastel 0.31." width="100%">
</picture>

**¡Triste!** Es una sorpresa, porque significa lo contrario. Una barra más larga es un vecino más cercano.

Piensa en cómo usamos las dos palabras: "me siento feliz", "me siento triste", "un final feliz", "un final triste". Puedes cambiar una por la otra y la oración sigue funcionando. El mapa se hace con las oraciones que rodean a cada palabra. Por eso, las palabras que comparten oraciones viven cerca, aunque signifiquen lo contrario.

## Dónde deja de funcionar el mapa

- **Cerca no quiere decir igual.** Quiere decir "se usa de una manera parecida". Los contrarios pueden ser vecinos.
- **El mapa real no es plano.** Este tiene 768 direcciones. Lo aplastamos en dos para dibujarlo, así que algunas distancias cambiaron.
- **Nadie lo dibuja a mano.** Esos números también son perillas, y se mueven mientras la máquina [aprende](how-does-a-machine-learn.md).
- **Algunas palabras tienen dos vidas.** Un "banco" sirve para sentarse o para guardar dinero, pero empieza con una sola dirección. La [siguiente pregunta](what-does-a-transformer-do.md) muestra cómo ayuda la oración.

## Recuerda una cosa

Un embedding convierte una palabra en números, y las palabras parecidas reciben números parecidos.

<sub>El mapa y los números son reales. Vienen de GPT-2, un modelo de lenguaje pequeño publicado en 2019, y se midieron con las palabras en inglés: *happy*, *sad*, *cat* y las demás. 1.00 quiere decir la misma dirección. [Mira cómo los obtuvimos](../../data/README.md) (en inglés).</sub>

---

[← ¿Cómo escribe la IA?](how-does-ai-write.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Qué hace un transformer? →](what-does-a-transformer-do.md)
