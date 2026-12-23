[English](../../lessons/create-your-own-agent.md) | Español

# Crea tu propio agente

Tú explicas la tarea con palabras sencillas. Claude o Codex escribe el código.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/create-your-own-agent-dark.svg">
  <img src="../../assets/es/create-your-own-agent-light.svg" alt="Eliges una tarea pequeña, llenas una ficha con cinco preguntas, se la das a Claude o a Codex y pruebas el resultado con algo pequeño." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/create-your-own-agent-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/create-your-own-agent-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/create-your-own-agent-steps-dark.svg">
  <img src="../../assets/es/create-your-own-agent-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: eliges una tarea pequeña: ordenar mis notas. 2: llenas la ficha con cinco respuestas. 3: se la das a Claude o a Codex, que pregunta antes de mover algo. 4: lo pruebas con 3 notas, revisas y corriges la ficha." width="100%">
</picture>

## ¿Qué está pasando?

Ahora te toca a ti dirigir al robot. Empieza con una tarea pequeña y un poco aburrida. "Planear la paz mundial" es demasiado grande, y nunca sabrías si ya está lista. "Ordenar mis notas" es perfecta: la haces seguido, y ves enseguida si salió bien.

Después escribes cinco cosas sobre la tarea y se las das a Claude o a Codex. La IA construye el agente. Tú decides qué puede hacer, lo pruebas con unas pocas notas y corriges tu ficha cuando algo sale mal. Tu trabajo es explicar y revisar. El código es trabajo de la IA.

## 1. Llena la ficha

Imagina que le explicas la tarea a alguien que te ayuda por primera vez. Tiene ganas de ayudar, pero no conoce tus cosas. Este ejemplo es un agente que ordena notas.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/agent-sheet-dark.svg">
  <img src="../../assets/es/agent-sheet-light.svg" alt="1. La tarea: poner cada nota en la carpeta correcta. 2. Lo que debe saber: mis carpetas son Casa, Escuela e Ideas. 3. Sus herramientas: leer, nombrar y mover notas, solo en esta carpeta. 4. Cuándo debe preguntarme: antes de mover algo; nunca borra. 5. Cómo lo reviso: hay el mismo número de notas que antes, no se pierde ninguna." width="100%">
</picture>

1. **La tarea** es la meta. Escribe en una oración qué quieres tener al final. Un [agente](what-is-an-agent.md) sin una meta clara da vueltas sin llegar a nada.
2. **Lo que debe saber** es lo que pones en [su escritorio](what-does-ai-remember.md). No puede adivinar los nombres de tus carpetas.
3. **Sus herramientas** son lo que puede tocar. Dale solo lo que la tarea necesita. Mientras menos pueda tocar, más pequeño será un error.
4. **Cuándo debe preguntarte** es una regla. La IA puede [sonar segura y equivocarse](why-does-ai-make-things-up.md) al mismo tiempo, así que pídele que se detenga antes de hacer algo difícil de deshacer.
5. **Cómo lo revisas** es [tu lista para calificar](how-do-we-know-it-did-well.md). Decide ahora qué significa "bien hecho", antes de ver el resultado.

## 2. Pon un candado de verdad

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/rule-or-lock-dark.svg">
  <img src="../../assets/es/rule-or-lock-light.svg" alt="Dos frascos de galletas. El primero tiene una nota que dice: por favor, no comer. Es una regla, y el robot puede olvidarla. El segundo tiene un candado, y el robot no puede abrirlo solo." width="100%">
</picture>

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

```text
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
```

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
- **No compartas secretos.** No escribas contraseñas ni datos del banco en el mensaje.

## Recuerda una cosa

No necesitas escribir código. Necesitas explicar bien la tarea y revisar el resultado.

---

[← ¿Cómo sabemos si lo hizo bien?](how-do-we-know-it-did-well.md) · [Todas las preguntas (en inglés)](../../README.md#the-path)
