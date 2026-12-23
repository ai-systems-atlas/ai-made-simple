[English](../../lessons/what-is-rag.md) | Español

# ¿Qué es RAG?

Es un examen con el libro abierto: la IA busca la página correcta antes de responder.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-rag-dark.svg">
  <img src="../../assets/es/what-is-rag-light.svg" alt="Le preguntan al robot a qué hora abre la biblioteca. Encuentra la página correcta, la lee, responde "A las 9" y muestra la fuente." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/what-is-rag-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/what-is-rag-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-rag-steps-dark.svg">
  <img src="../../assets/es/what-is-rag-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: preguntas a qué hora abre la biblioteca. 2: el robot busca la página correcta en los libros. 3: la página va a su escritorio. Dice: abierta de 9 a 5. 4: responde que a las 9, y muestra dónde lo leyó." width="100%">
</picture>

## ¿Qué está pasando?

Preguntas a qué hora abre la biblioteca. El robot nunca aprendió el horario de tu biblioteca, así que de memoria solo podría adivinar: tal vez a las 8, tal vez a las 10.

Entonces hace lo que harías tú en un examen con el libro abierto. Primero busca en los libros y encuentra la página correcta. Luego pone esa página en [su escritorio](what-does-ai-remember.md) y responde con ella: "¡A las 9!". También te dice dónde lo leyó, "Guía local, página 4", para que puedas revisarlo.

¿Por qué no enseñarle el horario con más [práctica](how-does-a-machine-learn.md)? Porque eso es lento, y el próximo mes el horario puede cambiar. Cambiar una página es fácil. Esta forma de trabajar se llama *RAG*.

## Te toca

Tú eres el robot, y en el escritorio solo cabe una página. ¿Cuál eliges?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/which-page-dark.svg">
  <img src="../../assets/es/which-page-light.svg" alt="¿Puedo llevar a mi perro a la biblioteca? A. La biblioteca abre de 9 a 5. B. En la biblioteca solo entran perros guía. C. Tienda del perro: comida de perro, juguetes de perro." width="100%">
</picture>

### La respuesta

**La página B.** Dice quién puede entrar con un perro, y esa es la pregunta. La respuesta es: solo si es un perro guía.

La página C es una trampa. Dice "perro" tres veces, pero habla de una tienda. La página A es sobre la biblioteca, pero solo da el horario. Una página puede compartir palabras con tu pregunta y aun así no responderla. Por eso, encontrar la página correcta es la parte difícil.

## Dónde deja de funcionar la comparación

- **Página equivocada, respuesta equivocada.** Si la búsqueda trae la página C, el robot hará lo que pueda con la página C.
- **Los libros viejos dan respuestas viejas.** Alguien tiene que mantener las páginas al día.
- **Aun así puede leer mal.** Incluso con la página correcta, puede confundir cosas. Por eso importa la fuente: tú puedes revisarla.
- **No abre libros enteros.** Las páginas se cortan en partes pequeñas, y la búsqueda suele encontrar las que tienen un significado parecido al de tu pregunta.

## Recuerda una cosa

RAG significa: primero encuentra la página, y luego responde con ella.

<sub>RAG viene del inglés *retrieval-augmented generation*, que se puede traducir como "generación apoyada en búsqueda". La biblioteca y sus páginas son un ejemplo inventado.</sub>

---

[← ¿Qué recuerda la IA?](what-does-ai-remember.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Qué es un agente? →](what-is-an-agent.md)
