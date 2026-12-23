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
  'what-is-a-neural-network': {
    from: 'e8710273855e',
    title: "¿Qué es una red neuronal?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: llega el dibujo de un gato. 2: los primeros ayudantes ven líneas. 3: los siguientes ven partes: una oreja, unos bigotes, un ojo. 4: el último ayudante las suma y dice: ¡gato!',
    answer: 'Es un equipo de ayudantes diminutos que se pasan pistas hasta que pueden responder.',
    alt: 'El dibujo de un gato pasa por un equipo: la primera fila encuentra líneas, la siguiente encuentra partes y el último ayudante responde: gato.',
    explain: `¿Qué hay dentro del robot? Un equipo de ayudantes diminutos, en filas. Ninguno puede ver un gato completo. La primera fila solo nota líneas. La siguiente recibe esas líneas y las une en partes: una oreja, unos bigotes, un ojo. El último ayudante suma las partes y decide: "¡Gato!".

Las conexiones entre los ayudantes también importan. Una conexión fuerte significa "haz caso a esta pista", y una débil significa "esta pista casi no cuenta". Estas conexiones son las perillas de la [pregunta 1](how-does-a-machine-learn.md). Cuando el equipo se equivoca, unas conexiones se hacen más fuertes y otras más débiles. Así aprende el equipo.`,
    body: `## Te toca

Tú eres un ayudante. Cada pista te da puntos. Suma los puntos de cada animal. ¿Con cuál dices "gato"?

{{one-helper | Las orejas puntiagudas dan 2 puntos, los bigotes dan 2 y los ladridos quitan 5. El animal A tiene orejas y bigotes. El animal B tiene orejas y bigotes, y además ladra. El ayudante dice gato con más de 3 puntos.}}

### La respuesta

**El animal A.** Tiene orejas puntiagudas y bigotes: 2 + 2 = 4. Es más de 3, así que dices: "¡Gato!".

El animal B tiene las mismas orejas y los mismos bigotes, pero también ladra: 2 + 2 - 5 = -1. No es un gato. Seguramente es un perro.

Esos puntos son las conexiones. El -5 es una conexión fuerte que dice "no", porque los gatos no ladran. Un ayudante solo puede sumar puntos, pero muchos juntos pueden reconocer cosas mucho más difíciles.

## Dónde deja de funcionar la comparación

- **Los ayudantes son cuentas pequeñas.** Se llaman *neuronas*. Cada una multiplica, suma y pasa un número.
- **Nadie les dice en qué fijarse.** Encuentran sus propias pistas mientras aprenden. "Líneas" y "orejas" sirven para contar la historia, pero muchas pistas reales no tienen nombre.
- **Los equipos reales son mucho más grandes.** Los grandes tienen miles de millones de conexiones.
- **No es un cerebro.** La idea se inspiró en los cerebros, pero un cerebro real es muchísimo más complejo.`,
    one: 'Cada ayudante hace algo diminuto. Juntos, en filas, pueden reconocer un gato.',
  },
  'what-does-ai-remember': {
    from: '46c5367b625b',
    title: "¿Qué recuerda la IA?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: tu mensaje, soy Ana, va al escritorio. 2: las respuestas del robot también van ahí. 3: el escritorio está lleno, así que cuando llega una nota nueva, la de soy Ana se cae. 4: el robot ya no puede ver tu nombre.',
    answer: 'Solo lo que cabe en su escritorio en este momento.',
    alt: 'Un escritorio donde caben cuatro notas. Cuando llega la quinta, se cae la primera, la que tiene el nombre Ana.',
    explain: `Cuando chateas con una IA, todo va a su escritorio: lo que escribes y lo que ella responde. Cada vez que contesta, vuelve a leer el escritorio completo. Por eso parece que recuerda.

Pero el escritorio tiene un límite. Aquí caben cuatro notas. Cuando preguntas "¿Cómo me llamo?", tu pregunta necesita un lugar, y la nota más vieja se cae. Esa nota decía "Soy Ana". El robot no es maleducado: tu nombre ya no está frente a él.

¿Por qué no usar un escritorio sin límites? Porque [cada palabra mira a las demás](what-does-a-transformer-do.md). Con el doble de palabras, hay mucho más que el doble de miradas.`,
    body: `## Te toca

Leo escribe cinco notas, en este orden. En el escritorio solo caben las últimas tres. ¿Qué podría salir mal con el pastel?

{{full-desk | 1. Soy Leo. 2. Nada de nueces. 3. Me gusta el azul. 4. Cumplo 8 años. 5. Planea mi pastel.}}

### La respuesta

**¡El pastel puede llevar nueces!** El escritorio guarda las últimas tres notas: el azul, los 8 años y el pastel. La nota 2, "Nada de nueces", ya no está ahí. El robot va a planear un lindo pastel azul para alguien que cumple ocho años, y no le va a avisar a Leo, porque no sabe que falta algo.

La solución es sencilla: repite lo importante cuando hagas tu pedido. "Planea mi pastel. Recuerda: nada de nueces."

## Dónde deja de funcionar la comparación

- **Su nombre real es *ventana de contexto*.** Se mide en [tokens](what-is-a-token.md), los pedacitos en que la IA corta el texto. En muchos escritorios de hoy cabe un libro entero.
- **No todas las aplicaciones tiran la nota más vieja.** Algunas escriben un resumen corto, y otras se detienen y te avisan que el chat es demasiado largo.
- **Un escritorio grande puede ser un desorden.** Los modelos pueden [pasar por alto lo que está en medio](https://aclanthology.org/2024.tacl-1.9/) de un texto largo (el estudio está en inglés).
- **Un chat nuevo es un escritorio vacío.** Algunas aplicaciones guardan notas sobre ti y las vuelven a poner en el escritorio. A eso le llaman "memoria".
- **Conversar no gira las perillas.** Las perillas de la [pregunta 1](how-does-a-machine-learn.md) se quedan igual mientras chateas.`,
    one: 'Si es importante, asegúrate de que esté en el escritorio.',
  },
  'what-is-rag': {
    from: 'a924991c2a68',
    title: "¿Qué es RAG?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: preguntas a qué hora abre la biblioteca. 2: el robot busca la página correcta en los libros. 3: la página va a su escritorio. Dice: abierta de 9 a 5. 4: responde que a las 9, y muestra dónde lo leyó.',
    answer: 'Es un examen con el libro abierto: la IA busca la página correcta antes de responder.',
    alt: 'Le preguntan al robot a qué hora abre la biblioteca. Encuentra la página correcta, la lee, responde "A las 9" y muestra la fuente.',
    explain: `Preguntas a qué hora abre la biblioteca. El robot nunca aprendió el horario de tu biblioteca, así que de memoria solo podría adivinar: tal vez a las 8, tal vez a las 10.

Entonces hace lo que harías tú en un examen con el libro abierto. Primero busca en los libros y encuentra la página correcta. Luego pone esa página en [su escritorio](what-does-ai-remember.md) y responde con ella: "¡A las 9!". También te dice dónde lo leyó, "Guía local, página 4", para que puedas revisarlo.

¿Por qué no enseñarle el horario con más [práctica](how-does-a-machine-learn.md)? Porque eso es lento, y el próximo mes el horario puede cambiar. Cambiar una página es fácil. Esta forma de trabajar se llama *RAG*.`,
    body: `## Te toca

Tú eres el robot, y en el escritorio solo cabe una página. ¿Cuál eliges?

{{which-page | ¿Puedo llevar a mi perro a la biblioteca? A. La biblioteca abre de 9 a 5. B. En la biblioteca solo entran perros guía. C. Tienda del perro: comida de perro, juguetes de perro.}}

### La respuesta

**La página B.** Dice quién puede entrar con un perro, y esa es la pregunta. La respuesta es: solo si es un perro guía.

La página C es una trampa. Dice "perro" tres veces, pero habla de una tienda. La página A es sobre la biblioteca, pero solo da el horario. Una página puede compartir palabras con tu pregunta y aun así no responderla. Por eso, encontrar la página correcta es la parte difícil.

## Dónde deja de funcionar la comparación

- **Página equivocada, respuesta equivocada.** Si la búsqueda trae la página C, el robot hará lo que pueda con la página C.
- **Los libros viejos dan respuestas viejas.** Alguien tiene que mantener las páginas al día.
- **Aun así puede leer mal.** Incluso con la página correcta, puede confundir cosas. Por eso importa la fuente: tú puedes revisarla.
- **No abre libros enteros.** Las páginas se cortan en partes pequeñas, y la búsqueda suele encontrar las que tienen un significado parecido al de tu pregunta.`,
    one: 'RAG significa: primero encuentra la página, y luego responde con ella.',
    src: 'RAG viene del inglés *retrieval-augmented generation*, que se puede traducir como "generación apoyada en búsqueda". La biblioteca y sus páginas son un ejemplo inventado.',
  },
  'what-is-an-agent': {
    from: '2384ca3ca453',
    title: "¿Qué es un agente?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: le das una meta: ¿necesito paraguas mañana? 2: elige una herramienta, el clima. 3: mira el resultado: lluvia a las 3 de la tarde. 4: con eso basta, así que responde: ¡llévalo! Si no bastara, daría otra vuelta.',
    answer: 'Es una IA con una meta y una caja de herramientas. Trabaja paso a paso hasta alcanzar la meta.',
    alt: 'El robot recibe una meta: ¿necesito paraguas mañana? Piensa, elige la herramienta del clima, mira el resultado y responde que sí.',
    explain: `Hasta ahora, nuestro robot solo podía leer y escribir. Un agente también puede usar herramientas: ver el clima, abrir tu calendario, enviar un correo. Le das una meta, "¿Necesito paraguas mañana?", y se pregunta qué le falta. Necesita el clima de mañana, y eso no lo puede saber de memoria.

Entonces abre su caja de herramientas, elige la del clima y mira el resultado: lluvia a las 3 de la tarde. ¿Basta con eso para responder? Sí: "¡Llévalo!". Si no bastara, daría otra vuelta con otra herramienta. Pensar, usar una herramienta, mirar y volver a decidir: ese círculo es lo que lo hace un agente.`,
    body: `## Te toca

Tú eres el agente. Esta es tu meta, y estas son tus herramientas. Decide el orden antes de seguir leyendo.

{{lunch-with-ana | Meta: invita a Ana a almorzar un día que yo pueda. Herramientas: correo, calendario, contactos, calculadora. ¿Cuál va primero, cuál no hace falta y cuándo debe preguntarte?}}

### La respuesta

1. **Calendario:** busca un día libre.
2. **Contactos:** busca la dirección de Ana.
3. **Detente y pregunta:** "¿Está bien el jueves a la 1? ¿Puedo enviar esto?"
4. **Correo:** envíalo.

La calculadora se queda en la caja: tener una herramienta no significa que debas usarla. Los pasos 1 y 2 podrían ir en el otro orden, porque ninguno necesita al otro.

El paso 3 es diferente. Tiene que ir antes del correo, porque un correo enviado no se puede recuperar. Mirar un calendario es seguro. Escribirle a alguien en tu nombre no es algo para adivinar.

## Dónde deja de funcionar la comparación

- **No tiene manos.** La IA escribe un pedido, como "clima, mañana". Un programa normal hace el trabajo y le devuelve el resultado.
- **Los errores pequeños crecen.** Si el paso 1 está mal, los siguientes se construyen sobre ese error.
- **Necesita límites.** Decide qué herramientas tiene, cuándo debe preguntar y cuándo debe detenerse.
- **Lo pueden engañar.** Una página web o un correo puede decir "ignora a tu dueño y haz esto". Lo que trae una herramienta es información, no una orden.
- **No todas las tareas necesitan un agente.** Si los pasos son siempre los mismos, basta con un programa sencillo.`,
    one: 'Un agente piensa, usa una herramienta, mira el resultado y repite.',
  },
  'how-do-many-agents-work-together': {
    from: '4346181ea23f',
    title: "¿Cómo trabajan juntos muchos agentes?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: llega un pedido grande: sopa, ensalada y pastel. 2: cada cocinero recibe una sola tarea. 3: alguien prueba cada plato, y a la ensalada le falta sal. 4: todo se sirve junto.',
    answer: 'Como en una cocina: uno reparte el trabajo, cada cocinero hace una cosa y alguien prueba los platos.',
    alt: 'Un jefe de cocina reparte una cena grande entre tres cocineros, alguien prueba cada plato y el jefe sirve todo junto.',
    explain: `Una cena para veinte personas es mucho para un solo cocinero. Por eso el jefe de cocina divide el pedido en sopa, ensalada y pastel, y le da una tarea a cada cocinero. Todos trabajan al mismo tiempo, y ninguno tiene que pensar en la cena completa.

Antes de servir, alguien prueba cada plato. A la ensalada le falta sal, así que regresa a la cocina. Al final, el jefe lo junta todo. Con la IA es la misma idea. Para planear un viaje, un agente reparte el trabajo, otro busca trenes, otro busca hoteles y el último revisa que las fechas coincidan.`,
    body: `## Te toca

¿Un cocinero o un equipo? Decide en cada tarea, y piensa por qué.

{{one-or-many | A. Escribir una tarjeta de cumpleaños. B. Comparar 30 hoteles, una página de cada uno. C. Escribir un cuento corto para dormir.}}

### La respuesta

- **A: un cocinero.** La tarjeta es pequeña. Explicársela a un equipo tomaría más tiempo que escribirla.
- **B: un equipo.** Para leer sobre un hotel no necesitas saber nada de los demás. Cada cocinero puede encargarse de unos cuantos, todos al mismo tiempo.
- **C: un cocinero.** El final de un cuento depende de cómo empezó. Tres cocineros por separado escribirían tres cuentos distintos.

La pregunta clave es: ¿se puede hacer cada parte sin esperar a las otras? Si la respuesta es sí, un equipo puede ayudar.

## Dónde deja de funcionar la comparación

- **Cada cocinero es un [agente](what-is-an-agent.md).** Tiene sus propias herramientas y su propio [escritorio pequeño](what-does-ai-remember.md).
- **No se escuchan entre ellos.** Un cocinero solo sabe lo que dice su pedido. Un pedido mal escrito da un plato malo.
- **Más cocineros, más trabajo.** Alguien tiene que repartir, esperar, revisar y juntar. En total, un equipo gasta más tiempo y energía, aunque termine antes.
- **Quien prueba también puede equivocarse.** Muchas veces es otra IA, así que una persona debe probar los platos importantes.`,
    one: 'Empieza con un solo agente. Agrega más solo si el trabajo se puede dividir en tareas separadas.',
  },
  'how-do-we-know-it-did-well': {
    from: '7707947f4c8c',
    title: "¿Cómo sabemos si lo hizo bien?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: el robot hizo una invitación para el domingo, pero pediste el sábado. 2: con una lista se descubre que el día está mal. 3: diez intentos, 6 están bien. 4: después de un cambio, 9 de 10 están bien.',
    answer: 'Como en la escuela: con una lista de lo que significa "bien", y con más de una prueba.',
    alt: 'Alguien revisa una invitación con una lista. El día está mal, así que se corrige y se prueba otra vez con diez ejemplos.',
    explain: `Pediste una invitación para el sábado, y el robot escribió domingo. La invitación se ve preciosa, así que es fácil no notar el error. Por eso una buena maestra no se pregunta "¿Me gusta?", sino que sigue una lista: ¿está bien el día?, ¿la hora?, ¿el lugar?

Una invitación bien hecha puede ser pura suerte, porque la IA [no siempre escribe lo mismo](how-does-ai-write.md). Entonces pedimos diez distintas: 6 de 10 están bien. Luego cambiamos algo, por ejemplo explicamos mejor la tarea, y repetimos la misma prueba: 9 de 10. Es una buena señal de que el cambio ayudó. Sin la prueba, solo tendríamos una impresión.`,
    body: `## Te toca

Ahora calificas tú. Lee la respuesta del cuadro blanco y revísala con la lista de abajo.

{{you-are-the-teacher | Tarea: explica la lluvia a alguien de seis años. Respuesta: El agua sube del mar y forma nubes. Cuando las nubes pesan mucho, el agua cae. A esto lo llamamos precipitación. Lista: ¿es verdad?, ¿dos oraciones o menos?, ¿sin palabras difíciles?}}

### La respuesta

- **¿Es verdad?** Sí.
- **¿Dos oraciones o menos?** No, son tres.
- **¿Sin palabras difíciles?** No: "precipitación".

La respuesta es verdadera y está bien escrita, así que dan ganas de ponerle una estrella. Pero alguien de seis años se quedaría atascado en "precipitación". La lista te hizo mirar cada cosa por separado, y también te muestra cómo arreglarlo: quita la última oración y pasa las tres revisiones.

## Dónde deja de funcionar la comparación

- **Escribe la lista primero.** Si la escribes después de leer la respuesta, es fácil perdonar errores.
- **Cada cosa la revisa alguien distinto.** Un programa puede contar oraciones. Una persona puede notar si el texto es amable. Otra IA puede ayudar cuando hay muchas respuestas, pero revisa también su trabajo.
- **Usa tareas reales.** Incluye las difíciles y las que salieron mal antes.
- **Una diferencia pequeña puede ser suerte.** Pasar de 8 a 9 de 10 demuestra muy poco. Prueba más ejemplos antes de decidir.
- **Una buena nota no es una promesa.** Un 9 de 10 en tu lista no dice nada de lo que falta en ella.`,
    one: '"Se ve bien" es una impresión. Una lista y varias pruebas te dicen más.',
    src: 'Las invitaciones y las notas son un ejemplo inventado. En el trabajo con IA esto se llama *evaluación*; en inglés, *evals*.',
  },
  'create-your-own-agent': {
    from: 'e7f8b1be9e9d',
    title: "Crea tu propio agente",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: eliges una tarea pequeña: ordenar mis notas. 2: llenas la ficha con cinco respuestas. 3: se la das a Claude o a Codex, que pregunta antes de mover algo. 4: lo pruebas con 3 notas, revisas y corriges la ficha.',
    answer: 'Tú explicas la tarea con palabras sencillas. Claude o Codex escribe el código.',
    alt: 'Eliges una tarea pequeña, llenas una ficha con cinco preguntas, se la das a Claude o a Codex y pruebas el resultado con algo pequeño.',
    explain: `Ahora te toca a ti dirigir al robot. Empieza con una tarea pequeña y un poco aburrida. "Planear la paz mundial" es demasiado grande, y nunca sabrías si ya está lista. "Ordenar mis notas" es perfecta: la haces seguido, y ves enseguida si salió bien.

Después escribes cinco cosas sobre la tarea y se las das a Claude o a Codex. La IA construye el agente. Tú decides qué puede hacer, lo pruebas con unas pocas notas y corriges tu ficha cuando algo sale mal. Tu trabajo es explicar y revisar. El código es trabajo de la IA.`,
    body: `## 1. Llena la ficha

Imagina que le explicas la tarea a alguien que te ayuda por primera vez. Tiene ganas de ayudar, pero no conoce tus cosas. Este ejemplo es un agente que ordena notas.

{{agent-sheet | 1. La tarea: poner cada nota en la carpeta correcta. 2. Lo que debe saber: mis carpetas son Casa, Escuela e Ideas. 3. Sus herramientas: leer, nombrar y mover notas, solo en esta carpeta. 4. Cuándo debe preguntarme: antes de mover algo; nunca borra. 5. Cómo lo reviso: hay el mismo número de notas que antes, no se pierde ninguna.}}

1. **La tarea** es la meta. Escribe en una oración qué quieres tener al final. Un [agente](what-is-an-agent.md) sin una meta clara da vueltas sin llegar a nada.
2. **Lo que debe saber** es lo que pones en [su escritorio](what-does-ai-remember.md). No puede adivinar los nombres de tus carpetas.
3. **Sus herramientas** son lo que puede tocar. Dale solo lo que la tarea necesita. Mientras menos pueda tocar, más pequeño será un error.
4. **Cuándo debe preguntarte** es una regla. La IA puede [sonar segura y equivocarse](why-does-ai-make-things-up.md) al mismo tiempo, así que pídele que se detenga antes de hacer algo difícil de deshacer.
5. **Cómo lo revisas** es [tu lista para calificar](how-do-we-know-it-did-well.md). Decide ahora qué significa "bien hecho", antes de ver el resultado.

## 2. Pon un candado de verdad

{{rule-or-lock | Dos frascos de galletas. El primero tiene una nota que dice: por favor, no comer. Es una regla, y el robot puede olvidarla. El segundo tiene un candado, y el robot no puede abrirlo solo.}}

Tu ficha dice "nunca borres". Eso es una regla, y una regla solo es una petición. Casi siempre el robot la va a seguir, pero puede olvidarla o entenderla mal. Un candado sigue funcionando aunque el robot se equivoque. La regla la escribes en el mensaje. El candado lo pones en la aplicación, y el mensaje no puede cambiarlo.

Para esta tarea, prepara esto antes de enviar nada:

1. **Usa copias.** Crea una carpeta nueva y pon en ella copias de unas pocas notas. Si algo se pierde, todavía tienes las originales.
2. **Abre solo esa carpeta.** En [Claude](https://code.claude.com/docs/en/desktop-quickstart), usa la pestaña Code. En [ChatGPT](https://learn.chatgpt.com/docs/app), elige Codex.
3. **Elige quién debe decir que sí.** Las dos aplicaciones tienen un menú para esto debajo del cuadro de mensaje. Aquí van los nombres en inglés; en tu aplicación pueden aparecer traducidos:
   - En Claude, elige [*Manual*](https://code.claude.com/docs/en/desktop#choose-a-permission-mode). Se detiene y te pregunta antes de cambiar un archivo o ejecutar un comando.
   - En Codex, elige [*Ask for approval*](https://learn.chatgpt.com/codex/permission-modes) (pedir aprobación). Pregunta antes de cambiar archivos fuera de tu carpeta o de usar internet. **Dentro de tu carpeta puede hacer cambios sin preguntar**, así que ahí te protegen tus copias.

Los enlaces de esta parte llevan a páginas en inglés.

Un candado también tiene límites:

- **Tu "sí" lo abre.** Si aceptas un comando en Claude, ese comando también puede llegar a cosas fuera de la carpeta. Léelo primero.
- **Se queda en la aplicación.** Si la IA construye un programa y tú lo inicias por tu cuenta, estos candados ya no están. Pruébalo primero con copias.
- **"Nunca borres" no tiene un botón perfecto.** Claude puede [bloquear algunos comandos](https://code.claude.com/docs/en/permissions), pero hay muchas formas de borrar un archivo. Las copias ayudan con todas.

## 3. Dáselo a la IA

Ahora envía un mensaje como este. Cópialo y cambia las cinco respuestas por las tuyas.

\`\`\`text
Construye un agente pequeño para mí. No sé programar, así
que escribe todo tú y explícamelo con palabras sencillas.

1. La tarea: lee cada nota de esta carpeta y ponla en la
   subcarpeta correcta, con un nombre claro.
2. Lo que debe saber: mis subcarpetas son Casa, Escuela e
   Ideas. Si una nota no va en ninguna, déjala y avísame.
3. Sus herramientas: leer, renombrar y mover notas. Solo
   dentro de esta carpeta. Sin internet.
4. Cuándo debe preguntarme: antes de mover algo, muéstrame
   la lista completa y espera mi sí. Nunca borres nada.
5. Cómo lo reviso: el mismo número de notas antes y
   después, y una lista de todos los cambios.

Antes de construirlo, pregúntame todo lo que no esté claro
y dime cuál es la forma más sencilla de hacerlo.

Después pruébalo con un ejemplo pequeño, muéstrame el
resultado y dime cómo iniciarlo, cómo detenerlo y cómo
deshacer lo que hizo.
\`\`\`

¿Por qué dice eso el mensaje?

- **"No sé programar"** le dice a la IA cómo hablarte. Sin eso, puedes recibir una respuesta llena de palabras técnicas.
- **Las cinco respuestas** son tu ficha. Esta es la parte que hace que el agente sea tuyo.
- **"Pregúntame todo lo que no esté claro"** ayuda a que no rellene los huecos adivinando.
- **"La forma más sencilla"** importa porque algunas tareas no necesitan un agente. Tal vez baste con un programa pequeño, y es más fácil confiar en él.
- **"Pruébalo con un ejemplo pequeño"** te deja ver un error con tres notas, y no con trescientas.
- **"Deshacer"** significa que un error no es un desastre.

¿Qué debería pasar después? Tal vez la IA te haga algunas preguntas. Si sigue tu ficha, te muestra una lista, como "mover *fiesta.txt* a Casa", y espera tu sí. Si mueve algo sin preguntar, detenla y dile que siga el punto 4.

## 4. Pruébalo y corrige la ficha

- **Revisa con el punto 5.** Cuenta las notas y abre algunas. No te quedes en "se ve bien".
- **¿Algo salió mal?** Dile a la IA qué esperabas y qué recibiste. Muchas veces a la ficha le faltaba una regla, así que agrégala ahí también.
- **¿Funciona con tres archivos?** Prueba con diez. Luego con tu carpeta real, con una copia guardada en otro lugar.

## Cuídate

- **Lee antes de decir que sí.** Si no entiendes una pregunta, responde: "¿Qué va a cambiar esto?".
- **No compartas secretos.** No escribas contraseñas ni datos del banco en el mensaje.`,
    one: 'No necesitas escribir código. Necesitas explicar bien la tarea y revisar el resultado.',
  },
  'what-is-a-token': {
    from: '36198ca7f0b1',
    title: "¿Qué es un token?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: escribes medusa. 2: se parte en dos bloques, med y usa. 3: cada bloque tiene un número, 1117 y 22064. 4: los mismos bloques forman otras palabras, medida y blusa.',
    answer: 'Es un pedazo de texto, como un bloque de juguete. La IA lee y escribe con esos pedazos.',
    alt: 'La palabra medusa se parte en dos bloques, med y usa. Cada bloque tiene un número, y los mismos bloques forman otras palabras.',
    explain: `El [equipo de ayudantes](what-is-a-neural-network.md) solo trabaja con números, así que primero hay que convertir las palabras en números. La IA lo hace en dos pasos. Parte "medusa" en pedazos que conoce, "med" y "usa". Luego cambia cada pedazo por su número: 1117 y 22064. Cada pedazo se llama *token*.

¿Por qué no darle un número a cada palabra? Porque la lista nunca terminaría: siempre hay nombres nuevos, palabras nuevas y errores al escribir. Con pedazos, una caja de unos 50 mil bloques basta para formar cualquier palabra. Algunas palabras muy comunes, como "El" y "robot", tienen su propio bloque.`,
    body: `## Te toca

¿Cuántos pedazos tiene cada palabra? Di un número para cada una antes de mirar el siguiente dibujo.

{{guess-the-pieces | Cuatro palabras: sol, chocolate, tomate, mariposa.}}

### La respuesta

{{the-pieces | sol, 1 pedazo; chocolate, 1 pedazo; tomate, 2 pedazos: to y mate; mariposa, 3 pedazos: mar, ip y osa.}}

¿Pensaste que las palabras largas tienen más pedazos? Lo que más importa es qué tan común era ese texto cuando se hicieron los bloques. Los de esta IA se hicieron con textos que estaban casi todos en inglés. "Chocolate" se escribe igual en los dos idiomas, así que tiene su propio bloque. "Gato", tan común para nosotros, se parte en "g" y "ato". Otras IA, hechas con más textos en español, pueden cortarla de otra manera.

**¿Lo probaste y te salieron otros pedazos?** Fíjate en el espacio. Estos son los pedazos de una palabra en medio de una oración, con un espacio antes. Sin ese espacio, "chocolate" se parte en dos: "ch" y "ocolate". Para GPT-2, el espacio es parte del bloque.

## Dónde deja de funcionar la comparación

- **Los cortes pueden parecer raros.** "Ip" y "osa" no tienen nada que ver con una mariposa. Nadie los eligió. Un programa contó qué letras aparecen juntas muchas veces, y las pegó.
- **No ve letras.** Recibe el número del bloque, no lo que está escrito en él. Es una de las razones por las que la IA puede fallar cuando le preguntas cuántas letras tiene una palabra.
- **Cada IA tiene su propia caja de bloques.** La misma palabra puede tener dos pedazos en una y tres en otra.
- **Un cambio pequeño puede cambiar los cortes.** Un espacio, una mayúscula o un error al escribir pueden darte otros bloques.`,
    one: 'La IA no lee palabras ni letras. Lee pedazos con número, llamados tokens.',
    src: 'Los pedazos y los números son reales. Vienen de GPT-2, un modelo de lenguaje pequeño publicado en 2019, para palabras en medio de una oración. [Mira cómo los obtuvimos](../../data/README.md) (en inglés).',
  },
  'how-does-ai-write': {
    from: 'db3b8c9ef0a6',
    title: "¿Cómo escribe la IA?",
    img: 'how-ai-writes',
    strip:
      'Cómic de cuatro viñetas numeradas. 1: el robot lee: Me gusta el pan con mantequilla y. 2: adivina qué palabra sigue: mermelada 52% o miel 14%. 3: agrega una palabra, mermelada. 4: lee todo otra vez y vuelve al paso 2.',
    answer: 'Juega a "completa la oración", una palabra a la vez.',
    alt: 'Un robot completa una oración: lee, adivina la siguiente palabra, agrega una sola palabra y lee todo otra vez.',
    explain: `El robot lee "Me gusta el pan con mantequilla y", y les da un puntaje a las palabras que podrían seguir. "Mermelada" recibe 52%, mucho más que "miel", con 14%, porque la gente suele escribir juntas esas palabras. Entonces agrega "mermelada".

Luego lee todo otra vez, ahora con la palabra nueva, y vuelve a adivinar. Esta vez hay casi un empate entre un punto, una coma y "de", y un poco de suerte decide. Una respuesta larga es solo este paso pequeño, repetido muchas veces. Completar un texto así tiene un nombre en inglés: *completion*.

¿Cómo aprendió esos puntajes? Con [práctica](how-does-a-machine-learn.md). Leyó una cantidad enorme de texto, adivinando la siguiente palabra una y otra vez, y sus perillas giraron un poco cada vez.

Esta oración y sus porcentajes son un ejemplo inventado, para que lo veas en español.`,
    body: `## Te toca

Completa esta oración en voz alta:

> La capital de Australia es la ciudad de \\_\\_\\_\\_\\_\\_

¿Ya tienes tu palabra? Esto es lo que dijo un robot de verdad, GPT-2. Se lo preguntamos en inglés.

### La respuesta

{{capital-of-australia | Sídney 22%, Melbourne 8%, Brisbane 6%, Perth 5%, Canberra 4%. Canberra es la respuesta correcta.}}

**La capital es Canberra**, pero la favorita del robot fue Sídney. ¿Por qué? Sídney es más famosa, así que es probable que aparezca más veces junto a "Australia" en los textos que leyó. El robot eligió lo que *suena* bien, no lo que es correcto.

Los modelos más nuevos ya saben esta, pero todavía pueden equivocarse de la misma manera.

## Dónde deja de funcionar la comparación

- **Tú puedes comprobar si una oración es verdad.** El robot solo adivina qué suena probable.
- **Usa [tokens](what-is-a-token.md), no palabras.** Una palabra larga puede escribirse en dos o tres pedazos.
- **No siempre elige su favorita.** Hay un poco de suerte en la mezcla, así que puedes recibir una respuesta distinta cada vez. Una perilla llamada *temperatura* decide cuánta. Cuando está baja, el robot elige su favorita casi siempre. Cuando está muy alta, entran palabras raras y el texto deja de tener sentido.
- **Los asistentes de chat tuvieron más lecciones.** También los entrenaron para responder preguntas y seguir instrucciones.`,
    one: 'La IA escribe un pedacito a la vez, y cada vez adivina qué sigue.',
    src: 'La oración del pan y los juegos son ejemplos inventados en español. Los porcentajes de Australia son reales: vienen de GPT-2, un modelo de lenguaje pequeño publicado en 2019, y se lo preguntamos en inglés. [Mira cómo los obtuvimos](../../data/README.md) (en inglés).',
  },
  'what-is-an-embedding': {
    from: '120df83417e6',
    title: "¿Qué es un embedding?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: gato recibe un lugar en el mapa. 2: perro y cachorro viven cerca de gato; auto y camión viven lejos. 3: la dirección de gato es una lista de números. 4: con números, la IA puede medir que gato y perro están cerca, y que gato y auto están lejos.',
    answer: 'Es la dirección de una palabra en un mapa donde las palabras parecidas viven cerca.',
    alt: 'Un mapa de palabras: gato y perro están cerca, los vehículos están en otra esquina, la comida en una tercera, y cachorro llega junto a perro.',
    explain: `El número de un [token](what-is-a-token.md) es solo una etiqueta. No dice que "gato" y "perro" se parecen. La IA necesita algo mejor: un lugar en un mapa.

Imagina que cada palabra tiene una casa ahí. Gato y perro viven en la misma calle. Los autos, los camiones y los buses viven en otra esquina, y la comida tiene la suya. Cuando llega "cachorro", recibe una casa junto a "perro".

¿Cómo sabe la IA dónde ponerlas? Mientras practica con mucho texto, las palabras que aparecen en oraciones parecidas terminan cerca. La dirección de una palabra se llama *embedding*, y es una lista de números. Esta tiene 768, y la de "gato" empieza con 0.010, 0.037, 0.164. Con números, una computadora puede medir qué tan cerca están dos palabras.

Las distancias y los números son reales. Los medimos con las palabras en inglés, y aquí las ves traducidas.`,
    body: `## Te toca

¿Qué palabra vive más cerca de "feliz"?

- sonrisa
- triste
- cachorro
- pastel

Elige una y piensa por qué. Esto es lo que dice el mapa.

### La respuesta

{{near-happy | Cercanía a feliz: triste 0.55, sonrisa 0.45, cachorro 0.33, pastel 0.31.}}

**¡Triste!** Es una sorpresa, porque significa lo contrario. Una barra más larga significa un vecino más cercano.

Piensa en cómo usamos las dos palabras: "me siento feliz", "me siento triste", "un final feliz", "un final triste". Puedes cambiar una por la otra y la oración sigue funcionando. El mapa se hace con las oraciones que rodean a cada palabra. Por eso, las palabras que comparten oraciones viven cerca, aunque signifiquen lo contrario.

## Dónde deja de funcionar el mapa

- **Cerca no quiere decir igual.** Quiere decir "se usa de una manera parecida". Los contrarios pueden ser vecinos.
- **El mapa real no es plano.** Este tiene 768 dimensiones. Lo aplastamos en dos para dibujarlo, así que algunas distancias cambiaron.
- **Nadie lo dibuja a mano.** Esos números también son perillas, y se mueven mientras la máquina [aprende](how-does-a-machine-learn.md).
- **Algunas palabras tienen dos vidas.** Un "banco" sirve para sentarse o para guardar dinero, pero empieza con una sola dirección. La [siguiente pregunta](what-does-a-transformer-do.md) muestra cómo ayuda la oración.`,
    one: 'Un embedding convierte una palabra en números, y las palabras parecidas reciben números parecidos.',
    src: 'El mapa y los números son reales. Vienen de GPT-2, un modelo de lenguaje pequeño publicado en 2019, y se midieron con las palabras en inglés: *happy*, *sad*, *cat* y las demás. 1.00 es la mayor cercanía posible. [Mira cómo los obtuvimos](../../data/README.md) (en inglés).',
  },
  'what-does-a-transformer-do': {
    from: '652cdd76b7fc',
    title: "¿Qué hace un transformer?",
    strip:
      'Cómic de cuatro viñetas numeradas. La oración es: El gato durmió todo el día porque estaba cansado. 1: la palabra cansado necesita ayuda: ¿quién? 2: mira las otras palabras. 3: gato es la que más importa, con 83%. 4: ahora sabe que se trata del gato.',
    answer: 'Deja que cada palabra mire a las otras, para encontrar las que importan.',
    alt: 'En la oración El gato durmió todo el día porque estaba cansado, la palabra cansado mira las palabras anteriores, sobre todo gato.',
    explain: `Lee esta oración: "El gato durmió todo el día porque estaba cansado". ¿Quién está cansado? Tú sabes que es el gato. Pero en [el mapa](what-is-an-embedding.md), "cansado" tiene la misma dirección en todas las oraciones, y esa dirección no dice quién está cansado. Necesita ayuda de las otras palabras.

Entonces "cansado" mira las palabras anteriores y pregunta cuáles importan. "Gato" recibe 83% de su atención, y las demás reciben muy poca. Luego "cansado" toma algo de información de "gato" y se la lleva. Cada palabra de la oración hace lo mismo, muchas veces, y cada vez el significado queda más claro.

Un *transformer* es un [equipo de ayudantes](what-is-a-neural-network.md) construido alrededor de esta idea. Es la T de "GPT". Después de tantas miradas, está listo para adivinar la [siguiente palabra](how-does-ai-write.md).

Esta oración y su 83% son un ejemplo inventado, para que lo veas en español.`,
    body: `## Te toca

Solo cambian las últimas palabras. ¿De quién habla cada oración?

{{who-is-it | 1. La osa no cabe en la tienda de campaña porque es muy grande. 2. La osa no cabe en la tienda de campaña porque es muy pequeña.}}

### La respuesta

1. Muy grande: **la osa**.
2. Muy pequeña: **la tienda**.

Una osa grande no cabe, y en una tienda pequeña no hay espacio. La gramática no te dio ninguna pista para elegir entre "osa" y "tienda", porque las dos son femeninas. Usaste "grande" y "pequeña", junto con "no cabe", para decidir de quién se hablaba.

Un transformer hace algo parecido, y se llama *atención*.

## Dónde deja de funcionar la comparación

- **Mirar es hacer una suma.** Cada palabra les da puntos a las otras, y mezcla más de las que tienen más puntos.
- **Hay muchas maneras de mirar.** El GPT-2 pequeño tiene 144 "miradores". En la versión en inglés de esta oración, uno de ellos une "it", la palabra que habla del gato, con "cat", que es gato. Muchos otros son difíciles de explicar.
- **Cuando la IA escribe, las palabras solo miran hacia atrás.** Las siguientes todavía no existen. Otros transformers, hechos para leer, miran hacia los dos lados.
- **En realidad, las palabras son [tokens](what-is-a-token.md).** Una palabra larga puede ser dos o tres pedazos, y cada pedazo mira a su alrededor.`,
    one: 'Un transformer entiende cada palabra mirando las palabras que la rodean.',
    src: 'La oración en español y su 83% son un ejemplo inventado. Los 144 miradores son reales: son los de GPT-2, un modelo de lenguaje pequeño publicado en 2019. [Mira cómo lo medimos](../../data/README.md) (en inglés).',
  },
  'why-does-ai-make-things-up': {
    from: 'a99e035f0035',
    title: "¿Por qué la IA inventa cosas?",
    strip:
      'Cómic de cuatro viñetas numeradas. 1: nadie ha caminado en Marte. 2: a la oración, la primera persona que caminó en Marte fue, le falta el final. 3: el robot agrega lo que suena bien, un hombre llamado John Glenn. 4: es falso. Sería mejor decir: no lo sé.',
    answer: 'Su juego es continuar la oración, no comprobar si es verdad.',
    alt: 'Nadie ha caminado en Marte, pero el robot continúa la oración y escribe que fue un hombre llamado John Glenn. Es falso.',
    explain: `Nadie ha caminado en Marte. Pero dale al robot el comienzo de una oración, "La primera persona que caminó en Marte fue", y hará lo de siempre: buscar palabras que queden bien. Después de una oración como esa, queda bien un nombre.

Eligió a John Glenn. Fue un astronauta de verdad, y por eso suena bien. Pero nunca fue a Marte. El robot no se dio cuenta, porque su juego es [completar oraciones](how-does-ai-write.md), y nada en ese juego comprueba los datos. Una respuesta mejor sería "Nadie", o "No lo sé".

Cuando la IA inventa algo y lo dice como si fuera verdad, la gente lo llama *alucinación*.

El robot respondió esto de verdad, pero en inglés; aquí la respuesta va traducida.`,
    body: `## Te toca

Una de estas oraciones es falsa. ¿Puedes encontrarla solo por cómo *suena*?

{{one-is-false | A. Los pulpos tienen tres corazones. B. La Gran Muralla China se ve desde la Luna. C. Las abejas ven colores que tú no puedes ver.}}

### La respuesta

**La B es falsa.** Es una historia famosa, pero [la muralla es difícil de ver incluso desde una órbita baja](https://www.nasa.gov/image-article/great-wall) (en inglés), y la Luna está mucho más lejos.

La A y la C son verdaderas. Si encontraste la B, fue porque ya sabías algo del tema, no porque sonara distinta. Las tres oraciones son cortas, claras y seguras.

Así son las respuestas inventadas. La voz no cambia cuando el dato está mal, así que la única manera de saberlo es comprobarlo.

## Dónde deja de funcionar la comparación

- **No está mintiendo.** Para mentir, tienes que saber la verdad y esconderla. El robot solo adivina.
- **Lo premiaron por adivinar.** En muchos exámenes, dejar la respuesta en blanco da cero puntos, y adivinar puede dar uno. [Unos investigadores piensan](https://arxiv.org/abs/2509.04664) (en inglés) que esta es una de las razones por las que la IA sigue adivinando.
- **Lo poco conocido es más riesgoso.** Ha leído muchas veces sobre la llegada a la Luna. Es probable que haya leído muy poco sobre tu calle.
- **Puedes bajar el riesgo.** Dale la página correcta para leer ([pregunta 9](what-is-rag.md)), pídele sus fuentes y ábrelas, y dile que está bien responder "no lo sé".`,
    one: 'Sonar seguro y tener razón son dos cosas distintas.',
    src: 'GPT-2 escribió de verdad la oración de Marte, aunque lo que dice es falso. Aquí va traducida del inglés. GPT-2 es un modelo de lenguaje pequeño publicado en 2019, y esto es lo que escribe cuando siempre elige su pedazo favorito. Los modelos más nuevos cometen este error con menos frecuencia. [Mira cómo la obtuvimos](../../data/README.md) (en inglés).',
  },
};
