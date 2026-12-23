English | [Español](../es/lessons/what-does-ai-remember.md)

# What does AI remember?

Only what fits on its desk right now.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-does-ai-remember-dark.svg">
  <img src="../assets/what-does-ai-remember-light.svg" alt="A desk with room for four notes. When a fifth note arrives, the first one, with the name Ana, falls off." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/what-does-ai-remember-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/what-does-ai-remember-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-does-ai-remember-steps-dark.svg">
  <img src="../assets/what-does-ai-remember-steps-light.svg" alt="Four numbered comic panels. 1: your message, I'm Ana, goes on the desk. 2: the robot's answers go there too. 3: the desk is full, so when a new note arrives, I'm Ana falls off. 4: the robot can't see your name any more." width="100%">
</picture>

## What is happening?

When you chat with AI, everything goes on its desk: what you write and what it answers. Each time it replies, it reads the whole desk again. That is why it seems to remember.

But the desk has a limit. Here it holds four notes. When you ask "What is my name?", your question needs a place, and the oldest note falls off. That note said "I'm Ana". The robot is not being rude: your name is simply not in front of it any more.

Why not a desk without limits? Because [every word looks at the others](what-does-a-transformer-do.md). With twice as many words, there is much more than twice as much looking to do.

## Your turn

Leo writes five notes, in this order. The desk only has room for the last three. What could go wrong with the cake?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/full-desk-dark.svg">
  <img src="../assets/full-desk-light.svg" alt="1. I am Leo. 2. I can't eat nuts. 3. I like blue. 4. I turn 8. 5. Plan my cake." width="100%">
</picture>

### The answer

**The cake may have nuts!** The desk keeps the last three notes: blue, 8 years old, and the cake. Note 2, "I can't eat nuts", is not there any more. The robot will plan a nice blue cake for an eight-year-old, and it won't warn Leo, because it doesn't know that something is missing.

The solution is simple: say the important things again when you ask. "Plan my cake. Remember, no nuts."

## Where the desk stops working

- **Its real name is *context window*.** It is measured in [tokens](what-is-a-token.md). Many desks today are big enough for a whole book.
- **Not every app drops the oldest note.** Some write a short summary, and some stop and tell you that the chat is too long.
- **A big desk can be messy.** Models can [miss things in the middle](https://aclanthology.org/2024.tacl-1.9/) of a long text.
- **A new chat is an empty desk.** Some apps save notes about you and put them back on the desk. That is what they call "memory".
- **Talking doesn't turn the dials.** The dials from [question 1](how-does-a-machine-learn.md) stay the same while you chat.

## Remember one thing

If it matters, make sure it is on the desk.

---

[← Why does AI make things up?](why-does-ai-make-things-up.md) · [All questions](../README.md#the-path) · [What is RAG? →](what-is-rag.md)
