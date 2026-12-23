// The text of the home page. pages.js puts the drawings, the links and the list of lessons in their places.
module.exports = {
  cover: 'AI Made Simple. Complex concepts. Simple explanations.',
  map: 'A dotted path with twelve small drawings and a robot at the end, one for each question in the list below.',
  all: 'All questions',
  // the heading of the list, as it is written in a link
  path: 'the-path',
  stages: ['How AI learns', 'How AI uses words', 'What AI gets wrong', 'AI that helps you'],
  page: ({ cover, map, link, list, issues }) => `<h1 align="center">
${cover}
</h1>

AI is often explained with difficult words. Here, each idea is explained with something you already know: a cat photo, a toy brick, a messy desk.

**Is it for you?** Yes, if you are curious. You may work in technology and want a simpler explanation, or you may be starting from zero. You don't need math or programming.

**At the end, you will be able to:**

- explain in your own words how AI works
- notice when its answer needs a second look
- create your own agent, a helper that does a task for you

## The path

${map}

The robot starts from zero, like you. In each lesson it picks up something new, and at the end it is ready to work for you.

**Where to start?**

- **New to AI?** Start with question 1 and follow the path.
- **Do you use ChatGPT or Claude?** Read ${link('how-does-ai-write')} and ${link('why-does-ai-make-things-up')}
- **Do you want your own agent?** Read ${link('what-is-an-agent')} and then ${link('create-your-own-agent', 'create one')}.

${list}

## What is in a lesson?

1. **A drawing** that moves, and a comic with the same story, to read at your own pace.
2. **What is happening?** The same idea in a few words.
3. **Your turn.** A question for you, with the answer explained.
4. **Where it stops working.** Comparisons help, but they are not perfect. We say where they fail.
5. **One thing to remember.**

## Did something confuse you?

Then we can explain it better. [Tell us](${issues}) which part was not clear, or which question you would like to see here.

## Can you use it?

Yes. Share and change the lessons and the drawings, and say that they come from AI Made Simple ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The code is free to use too, with the [MIT license](https://opensource.org/license/mit).

<sub>Part of AI Systems Atlas.</sub>
`,
};
