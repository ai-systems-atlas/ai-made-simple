[English](../../lessons/what-is-a-token.md) | Español

# ¿Qué es un token?

Es un pedazo de texto, como un bloque de juguete. La IA lee y escribe con esos pedazos.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-a-token-dark.svg">
  <img src="../../assets/es/what-is-a-token-light.svg" alt="La palabra medusa se parte en dos bloques, med y usa. Cada bloque tiene un número, y los mismos bloques forman otras palabras." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/what-is-a-token-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/what-is-a-token-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-a-token-steps-dark.svg">
  <img src="../../assets/es/what-is-a-token-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: escribes medusa. 2: se parte en dos bloques, med y usa. 3: cada bloque tiene un número, 1117 y 22064. 4: los mismos bloques forman otras palabras, medida y blusa." width="100%">
</picture>

## ¿Qué está pasando?

El [equipo de ayudantes](what-is-a-neural-network.md) solo trabaja con números, así que primero hay que convertir las palabras en números. La IA lo hace en dos pasos. Parte "medusa" en pedazos que conoce, "med" y "usa". Luego cambia cada pedazo por su número: 1117 y 22064. Cada pedazo se llama *token*.

¿Por qué no darle un número a cada palabra? Porque la lista nunca terminaría: siempre hay nombres nuevos, palabras nuevas y errores al escribir. Con pedazos, una caja de unos 50 mil bloques basta para formar cualquier palabra. Algunas palabras muy comunes, como "El" y "robot", tienen su propio bloque.

## Te toca

¿Cuántos pedazos tiene cada palabra? Di un número para cada una antes de mirar el siguiente dibujo.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/guess-the-pieces-dark.svg">
  <img src="../../assets/es/guess-the-pieces-light.svg" alt="Cuatro palabras: sol, chocolate, tomate, mariposa." width="100%">
</picture>

### La respuesta

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/the-pieces-dark.svg">
  <img src="../../assets/es/the-pieces-light.svg" alt="sol, 1 pedazo; chocolate, 1 pedazo; tomate, 2 pedazos: to y mate; mariposa, 3 pedazos: mar, ip y osa." width="100%">
</picture>

¿Pensaste que las palabras largas tienen más pedazos? Lo que más importa es qué tan común era ese texto cuando se hicieron los bloques. Los de esta IA se hicieron con textos que estaban casi todos en inglés. "Chocolate" se escribe igual en los dos idiomas, así que tiene su propio bloque. "Gato", tan común para nosotros, se parte en "g" y "ato". Otras IA, hechas con más textos en español, pueden cortarla de otra manera.

**¿Lo probaste y te salieron otros pedazos?** Fíjate en el espacio. Estos son los pedazos de una palabra en medio de una oración, con un espacio antes. Sin ese espacio, "chocolate" se parte en dos: "ch" y "ocolate". Para GPT-2, el espacio es parte del bloque.

## Dónde deja de funcionar la comparación

- **Los cortes pueden parecer raros.** "Ip" y "osa" no tienen nada que ver con una mariposa. Nadie los eligió. Un programa contó qué letras aparecen juntas muchas veces, y las pegó.
- **No ve letras.** Recibe el número del bloque, no lo que está escrito en él. Es una de las razones por las que la IA puede fallar cuando le preguntas cuántas letras tiene una palabra.
- **Cada IA tiene su propia caja de bloques.** La misma palabra puede tener dos pedazos en una y tres en otra.
- **Un cambio pequeño puede cambiar los cortes.** Un espacio, una mayúscula o un error al escribir pueden darte otros bloques.

## Recuerda una cosa

La IA no lee palabras ni letras. Lee pedazos con número, llamados tokens.

<sub>Los pedazos y los números son reales. Vienen de GPT-2, un modelo de lenguaje pequeño publicado en 2019, para palabras en medio de una oración. [Mira cómo los obtuvimos](../../data/README.md) (en inglés).</sub>

---

[← ¿Qué es una red neuronal?](what-is-a-neural-network.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Cómo escribe la IA? →](how-does-ai-write.md)
