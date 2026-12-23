[English](../../lessons/what-is-an-agent.md) | Español

# ¿Qué es un agente?

Es una IA con una meta y una caja de herramientas. Trabaja paso a paso hasta alcanzar la meta.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-an-agent-dark.svg">
  <img src="../../assets/es/what-is-an-agent-light.svg" alt="El robot recibe una meta: ¿necesito paraguas mañana? Piensa, elige la herramienta del clima, mira el resultado y responde que sí." width="100%">
</picture>

La misma historia, paso a paso:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../../assets/es/what-is-an-agent-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../../assets/es/what-is-an-agent-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/what-is-an-agent-steps-dark.svg">
  <img src="../../assets/es/what-is-an-agent-steps-light.svg" alt="Cómic de cuatro viñetas numeradas. 1: le das una meta: ¿necesito paraguas mañana? 2: elige una herramienta, el clima. 3: mira el resultado: lluvia a las 3 de la tarde. 4: con eso basta, así que responde: ¡llévalo! Si no bastara, daría otra vuelta." width="100%">
</picture>

## ¿Qué está pasando?

Hasta ahora, nuestro robot solo podía leer y escribir. Un agente también puede usar herramientas: ver el clima, abrir tu calendario, enviar un correo. Le das una meta, "¿Necesito paraguas mañana?", y se pregunta qué le falta. Necesita el clima de mañana, y eso no lo puede saber de memoria.

Entonces abre su caja de herramientas, elige la del clima y mira el resultado: lluvia a las 3 de la tarde. ¿Basta con eso para responder? Sí: "¡Llévalo!". Si no bastara, daría otra vuelta con otra herramienta. Pensar, usar una herramienta, mirar y volver a decidir: ese círculo es lo que lo hace un agente.

## Te toca

Tú eres el agente. Esta es tu meta, y estas son tus herramientas. Decide el orden antes de seguir leyendo.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/es/lunch-with-ana-dark.svg">
  <img src="../../assets/es/lunch-with-ana-light.svg" alt="Meta: invita a Ana a almorzar un día que yo pueda. Herramientas: correo, calendario, contactos, calculadora. ¿Cuál va primero, cuál no hace falta y cuándo debe preguntarte?" width="100%">
</picture>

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
- **No todas las tareas necesitan un agente.** Si los pasos son siempre los mismos, basta con un programa sencillo.

## Recuerda una cosa

Un agente piensa, usa una herramienta, mira el resultado y repite.

---

[← ¿Qué es RAG?](what-is-rag.md) · [Todas las preguntas (en inglés)](../../README.md#the-path) · [¿Cómo trabajan juntos muchos agentes? →](how-do-many-agents-work-together.md)
