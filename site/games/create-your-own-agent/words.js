// The words of this page, one table for each language. game.js has the only copy of the logic.
// The message itself is not here: it is in the lesson.
const WORDS = {
  en: {
    page: {
      title: 'Write your message here',
      intro: 'Change the five answers to yours. The message below changes with you. Then copy it and give it to Claude or Codex.',
      message: 'Your message', copy: 'Copy the message', reset: 'Bring back the example',
      note: 'What you write stays on this page. It is not saved or sent.',
    },
    empty: n => `Point ${n} is empty. Write it first.`,
    copied: 'Copied. Now paste it in Claude or Codex.',
    selected: 'The message is selected. Copy it with Ctrl+C, or Cmd+C on a Mac.',
  },
  es: {
    page: {
      title: 'Escribe aquí tu mensaje',
      intro: 'Cambia las cinco respuestas por las tuyas. El mensaje de abajo cambia contigo. Después cópialo y dáselo a Claude o a Codex.',
      message: 'Tu mensaje', copy: 'Copiar el mensaje', reset: 'Volver al ejemplo',
      note: 'Lo que escribes se queda en esta página. No se guarda ni se envía.',
    },
    empty: n => `El punto ${n} está vacío. Escríbelo primero.`,
    copied: 'Copiado. Ahora pégalo en Claude o en Codex.',
    selected: 'El mensaje está seleccionado. Cópialo con Ctrl+C, o con Cmd+C en una Mac.',
  },
};
