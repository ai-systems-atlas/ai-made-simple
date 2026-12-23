[English](../../lessons/what-does-ai-remember.md) | Español

# ¿Qué recuerda la IA?

Solo lo que cabe en su escritorio en este momento.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-does-ai-remember-dark.svg">
  <img src="../../assets/es/what-does-ai-remember-light.svg" alt="Un escritorio donde caben cuatro notas. Cuando llega la quinta, se cae la primera, la que tiene el nombre Ana." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/what-does-ai-remember-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/what-does-ai-remember-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-does-ai-remember-steps-dark.svg">
  <img src="../../assets/es/what-does-ai-remember-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: tu mensaje, soy Ana, va al escritorio. 2: las respuestas del robot también van ahí. 3: el escritorio está lleno, así que cuando llega una nota nueva, la de soy Ana se cae. 4: el robot ya no puede ver tu nombre." width="100%">
</picture>

## ¿Qué está pasando?

Cuando chateas con una IA, todo va a su escritorio: lo que escribes y lo que ella responde. Cada vez que contesta, vuelve a leer el escritorio completo. Por eso parece que recuerda.

Pero el escritorio tiene un límite. Aquí caben cuatro notas. Cuando preguntas "¿Cómo me llamo?", tu pregunta necesita un lugar, y la nota más vieja se cae. Esa nota decía "Soy Ana". El robot no es maleducado: tu nombre ya no está frente a él.

¿Por qué no usar un escritorio sin límites? Porque [cada palabra mira a las demás](what-does-a-transformer-do.md). Con el doble de palabras, hay mucho más que el doble de miradas.

## Te toca

Leo escribe cinco notas, en este orden. En el escritorio solo caben las últimas tres. ¿Qué podría salir mal con el pastel?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/full-desk-dark.svg">
  <img src="../../assets/es/full-desk-light.svg" alt="1. Soy Leo. 2. Nada de nueces. 3. Me gusta el azul. 4. Cumplo 8 años. 5. Planea mi pastel." width="100%">
</picture>

### La respuesta

**¡El pastel puede llevar nueces!** El escritorio guarda las últimas tres notas: el azul, los 8 años y el pastel. La nota 2, "Nada de nueces", ya no está ahí. El robot va a planear un lindo pastel azul para alguien que cumple ocho años, y no le va a avisar a Leo, porque no sabe que falta algo.

La solución es sencilla: repite lo importante cuando hagas tu pedido. "Planea mi pastel. Recuerda: nada de nueces."

## Dónde deja de funcionar la comparación

- **Su nombre real es *ventana de contexto*.** Se mide en [tokens](what-is-a-token.md), los pedacitos en que la IA corta el texto. En muchos escritorios de hoy cabe un libro entero.
- **No todas las aplicaciones tiran la nota más vieja.** Algunas escriben un resumen corto, y otras se detienen y te avisan que el chat es demasiado largo.
- **Un escritorio grande puede ser un desorden.** Los modelos pueden [pasar por alto lo que está en medio](https://aclanthology.org/2024.tacl-1.9/) de un texto largo (el estudio está en inglés).
- **Un chat nuevo es un escritorio vacío.** Algunas aplicaciones guardan notas sobre ti y las vuelven a poner en el escritorio. A eso le llaman "memoria".
- **Conversar no gira las perillas.** Las perillas de la [pregunta 1](how-does-a-machine-learn.md) se quedan igual mientras chateas.

## Recuerda una cosa

Si es importante, asegúrate de que esté en el escritorio.

---

[← ¿Por qué la IA inventa cosas?](why-does-ai-make-things-up.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Qué es RAG? →](what-is-rag.md)
