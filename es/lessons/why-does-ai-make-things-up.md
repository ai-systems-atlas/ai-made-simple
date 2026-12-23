[English](../../lessons/why-does-ai-make-things-up.md) | Español

# ¿Por qué la IA inventa cosas?

Su juego es continuar la oración, no comprobar si es verdad.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/why-does-ai-make-things-up-dark.svg">
  <img src="../../assets/es/why-does-ai-make-things-up-light.svg" alt="Nadie ha caminado en Marte, pero el robot continúa la oración y escribe que fue un hombre llamado John Glenn. Es falso." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/why-does-ai-make-things-up-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/why-does-ai-make-things-up-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/why-does-ai-make-things-up-steps-dark.svg">
  <img src="../../assets/es/why-does-ai-make-things-up-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: nadie ha caminado en Marte. 2: a la oración, la primera persona que caminó en Marte fue, le falta el final. 3: el robot agrega lo que suena bien, un hombre llamado John Glenn. 4: es falso. Sería mejor decir: no lo sé." width="100%">
</picture>

## ¿Qué está pasando?

Nadie ha caminado en Marte. Pero dale al robot el comienzo de una oración, "La primera persona que caminó en Marte fue", y hará lo de siempre: buscar palabras que queden bien. Después de una oración como esa, queda bien un nombre.

Eligió a John Glenn. Fue un astronauta de verdad, y por eso suena bien. Pero nunca fue a Marte. El robot no se dio cuenta, porque su juego es [completar oraciones](how-does-ai-write.md), y nada en ese juego comprueba los datos. Una respuesta mejor sería "Nadie", o "No lo sé".

Cuando la IA inventa algo y lo dice como si fuera verdad, la gente lo llama *alucinación*.

El robot respondió esto de verdad, pero en inglés; aquí la respuesta va traducida.

## Te toca

Una de estas oraciones es falsa. ¿Puedes encontrarla solo por cómo *suena*?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/one-is-false-dark.svg">
  <img src="../../assets/es/one-is-false-light.svg" alt="A. Los pulpos tienen tres corazones. B. La Gran Muralla China se ve desde la Luna. C. Las abejas ven colores que tú no puedes ver." width="100%">
</picture>

### La respuesta

**La B es falsa.** Es una historia famosa, pero [la muralla es difícil de ver incluso desde una órbita baja](https://www.nasa.gov/image-article/great-wall) (en inglés), y la Luna está mucho más lejos.

La A y la C son verdaderas. Si encontraste la B, fue porque ya sabías algo del tema, no porque sonara distinta. Las tres oraciones son cortas, claras y seguras.

Así son las respuestas inventadas. La voz no cambia cuando el dato está mal, así que la única manera de saberlo es comprobarlo.

## Dónde deja de funcionar la comparación

- **No está mintiendo.** Para mentir, tienes que saber la verdad y esconderla. El robot solo adivina.
- **Lo premiaron por adivinar.** En muchos exámenes, dejar la respuesta en blanco da cero puntos, y adivinar puede dar uno. [Unos investigadores piensan](https://arxiv.org/abs/2509.04664) (en inglés) que esta es una de las razones por las que la IA sigue adivinando.
- **Lo poco conocido es más riesgoso.** Ha leído muchas veces sobre la llegada a la Luna. Es probable que haya leído muy poco sobre tu calle.
- **Puedes bajar el riesgo.** Dale la página correcta para leer ([pregunta 9](what-is-rag.md)), pídele sus fuentes y ábrelas, y dile que está bien responder "no lo sé".

## Recuerda una cosa

Sonar seguro y tener razón son dos cosas distintas.

<sub>GPT-2 escribió de verdad la oración de Marte, aunque lo que dice es falso. Aquí va traducida del inglés. GPT-2 es un modelo de lenguaje pequeño publicado en 2019, y esto es lo que escribe cuando siempre elige su pedazo favorito. Los modelos más nuevos cometen este error con menos frecuencia. [Mira cómo la obtuvimos](../../data/README.md) (en inglés).</sub>

---

[← ¿Qué hace un transformer?](what-does-a-transformer-do.md) · [Todas las preguntas](../README.md#el-camino) · [¿Qué recuerda la IA? →](what-does-ai-remember.md)
