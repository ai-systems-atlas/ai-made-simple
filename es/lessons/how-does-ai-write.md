[English](../../lessons/how-does-ai-write.md) | Español

# ¿Cómo escribe la IA?

Juega a "completa la oración", una palabra a la vez.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/how-ai-writes-dark.svg">
  <img src="../../assets/es/how-ai-writes-light.svg" alt="Un robot completa una oración: lee, adivina la siguiente palabra, agrega una sola palabra y lee todo otra vez." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/how-ai-writes-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/how-ai-writes-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/how-ai-writes-steps-dark.svg">
  <img src="../../assets/es/how-ai-writes-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: el robot lee: Me gusta el pan con mantequilla y. 2: adivina qué palabra sigue: mermelada 52% o miel 14%. 3: agrega una palabra, mermelada. 4: lee todo otra vez y vuelve al paso 2." width="100%">
</picture>

## ¿Qué está pasando?

El robot lee "Me gusta el pan con mantequilla y", y les da un puntaje a las palabras que podrían seguir. "Mermelada" recibe 52%, mucho más que "miel", con 14%, porque la gente suele escribir juntas esas palabras. Entonces agrega "mermelada".

Luego lee todo otra vez, ahora con la palabra nueva, y vuelve a adivinar. Esta vez hay casi un empate entre un punto, una coma y "de", y un poco de suerte decide. Una respuesta larga es solo este paso pequeño, repetido muchas veces. Completar un texto así tiene un nombre en inglés: *completion*.

¿Cómo aprendió esos puntajes? Con [práctica](how-does-a-machine-learn.md). Leyó una cantidad enorme de texto, adivinando la siguiente palabra una y otra vez, y sus perillas giraron un poco cada vez.

Esta oración y sus porcentajes son un ejemplo inventado, para que lo veas en español.

## Te toca

Completa esta oración en voz alta:

> La capital de Australia es la ciudad de \_\_\_\_\_\_

¿Ya tienes tu palabra? Esto es lo que dijo un robot de verdad, GPT-2. Se lo preguntamos en inglés.

### La respuesta

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/capital-of-australia-dark.svg">
  <img src="../../assets/es/capital-of-australia-light.svg" alt="Sídney 22%, Melbourne 8%, Brisbane 6%, Perth 5%, Canberra 4%. Canberra es la respuesta correcta." width="100%">
</picture>

**La capital es Canberra**, pero la favorita del robot fue Sídney. ¿Por qué? Sídney es más famosa, así que es probable que aparezca más veces junto a "Australia" en los textos que leyó. El robot eligió lo que *suena* bien, no lo que es correcto.

Los modelos más nuevos ya saben esta, pero todavía pueden equivocarse de la misma manera.

## Dónde deja de funcionar la comparación

- **Tú puedes comprobar si una oración es verdad.** El robot solo adivina qué suena probable.
- **Usa [tokens](what-is-a-token.md), no palabras.** Una palabra larga puede escribirse en dos o tres pedazos.
- **No siempre elige su favorita.** Hay un poco de suerte en la mezcla, así que puedes recibir una respuesta distinta cada vez. Una perilla llamada *temperatura* decide cuánta. Cuando está baja, el robot elige su favorita casi siempre. Cuando está muy alta, entran palabras raras y el texto deja de tener sentido.
- **Los asistentes de chat tuvieron más lecciones.** También los entrenaron para responder preguntas y seguir instrucciones.

## Recuerda una cosa

La IA escribe un pedacito a la vez, y cada vez adivina qué sigue.

<sub>La oración del pan y los juegos son ejemplos inventados en español. Los porcentajes de Australia son reales: vienen de GPT-2, un modelo de lenguaje pequeño publicado en 2019, y se lo preguntamos en inglés. [Mira cómo los obtuvimos](../../data/README.md) (en inglés).</sub>

---

[← ¿Qué es un token?](what-is-a-token.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Qué es un embedding? →](what-is-an-embedding.md)
