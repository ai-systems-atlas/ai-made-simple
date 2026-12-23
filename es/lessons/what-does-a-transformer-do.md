[English](../../lessons/what-does-a-transformer-do.md) | Español

# ¿Qué hace un transformer?

Deja que cada palabra mire a las otras, para encontrar las que importan.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-does-a-transformer-do-dark.svg">
  <img src="../../assets/es/what-does-a-transformer-do-light.svg" alt="En la oración El gato durmió todo el día porque estaba cansado, la palabra cansado mira las palabras anteriores, sobre todo gato." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/what-does-a-transformer-do-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/what-does-a-transformer-do-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-does-a-transformer-do-steps-dark.svg">
  <img src="../../assets/es/what-does-a-transformer-do-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. La oración es: El gato durmió todo el día porque estaba cansado. 1: la palabra cansado necesita ayuda: ¿quién? 2: mira las otras palabras. 3: gato es la que más importa, con 83%. 4: ahora sabe que se trata del gato." width="100%">
</picture>

## ¿Qué está pasando?

Lee esta oración: "El gato durmió todo el día porque estaba cansado". ¿Quién está cansado? Tú sabes que es el gato. Pero en [el mapa](what-is-an-embedding.md), "cansado" tiene la misma dirección en todas las oraciones, y esa dirección no dice quién está cansado. Necesita ayuda de las otras palabras.

Entonces "cansado" mira las palabras anteriores y pregunta cuáles importan. "Gato" recibe 83% de su atención, y las demás reciben muy poca. Luego "cansado" toma algo de información de "gato" y se la lleva. Cada palabra de la oración hace lo mismo, muchas veces, y cada vez el significado queda más claro.

Un *transformer* es un [equipo de ayudantes](what-is-a-neural-network.md) construido alrededor de esta idea. Es la T de "GPT". Después de tantas miradas, está listo para adivinar la [siguiente palabra](how-does-ai-write.md).

Esta oración y su 83% son un ejemplo inventado, para que lo veas en español.

## Te toca

Solo cambian las últimas palabras. ¿De quién habla cada oración?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/who-is-it-dark.svg">
  <img src="../../assets/es/who-is-it-light.svg" alt="1. La osa no cabe en la tienda de campaña porque es muy grande. 2. La osa no cabe en la tienda de campaña porque es muy pequeña." width="100%">
</picture>

### La respuesta

1. Muy grande: **la osa**.
2. Muy pequeña: **la tienda**.

Una osa grande no cabe, y en una tienda pequeña no hay espacio. La gramática no te dio ninguna pista, porque "osa" y "tienda" son femeninas las dos. Usaste "grande" y "pequeña", junto con "no cabe", para decidir de quién se hablaba.

Un transformer hace algo parecido, y se llama *atención*.

## Dónde deja de funcionar la comparación

- **Mirar es hacer una suma.** Cada palabra les da puntos a las otras, y mezcla más de las que tienen más puntos.
- **Hay muchas maneras de mirar.** El GPT-2 pequeño tiene 144 "miradores". En la versión en inglés de esta oración, uno de ellos une "it", la palabra que habla del gato, con "cat", que es gato. Muchos otros son difíciles de explicar.
- **Cuando la IA escribe, las palabras solo miran hacia atrás.** Las siguientes todavía no existen. Otros transformers, hechos para leer, miran hacia los dos lados.
- **En realidad, las palabras son [tokens](what-is-a-token.md).** Una palabra larga puede ser dos o tres pedazos, y cada pedazo mira a su alrededor.

## Recuerda una cosa

Un transformer entiende cada palabra mirando las palabras que la rodean.

<sub>La oración en español y su 83% son un ejemplo inventado. Los 144 miradores son reales: son los de GPT-2, un modelo de lenguaje pequeño publicado en 2019. [Mira cómo lo medimos en inglés](../../data/README.md) (en inglés).</sub>

---

[← ¿Qué es un embedding?](what-is-an-embedding.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Por qué la IA inventa cosas? →](why-does-ai-make-things-up.md)
