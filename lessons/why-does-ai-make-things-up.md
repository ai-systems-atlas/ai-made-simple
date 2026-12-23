English | [Español](../es/lessons/why-does-ai-make-things-up.md)

# Why does AI make things up?

Its game is to continue the sentence, not to check if it is true.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/why-does-ai-make-things-up-dark.svg">
  <img src="../assets/why-does-ai-make-things-up-light.svg" alt="Nobody has walked on Mars, but the robot continues the sentence and writes that it was a man named John Glenn. It is false." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/why-does-ai-make-things-up-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/why-does-ai-make-things-up-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/why-does-ai-make-things-up-steps-dark.svg">
  <img src="../assets/why-does-ai-make-things-up-steps-light.svg" alt="Four numbered comic panels. 1: nobody has walked on Mars. 2: the sentence, the first person to walk on Mars was, needs an end. 3: the robot adds what sounds right, a man named John Glenn. 4: it is false. I don't know would be better." width="100%">
</picture>

## What is happening?

Nobody has walked on Mars. But give the robot the start of a sentence, "The first person to walk on Mars was", and it does what it always does: it looks for words that fit. After a sentence like that one, a name fits.

It chose John Glenn. He was a real astronaut, and that is why it sounds right. But he never went to Mars. The robot did not notice, because its game is [finishing sentences](how-does-ai-write.md), and nothing in that game checks the facts. A better answer would be "Nobody has", or "I don't know".

When AI makes something up and says it as if it were true, people call it a *hallucination*.

## Your turn

One of these is false. Can you find it only by how it *sounds*?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/one-is-false-dark.svg">
  <img src="../assets/one-is-false-light.svg" alt="A. Octopuses have three hearts. B. You can see the Great Wall of China from the Moon. C. Bees can see colors that you cannot." width="100%">
</picture>

### The answer

**B is false.** It is a famous story, but [the wall is hard to see even from low orbit](https://www.nasa.gov/image-article/great-wall), and the Moon is much farther away.

A and C are true. If you found B, it was because you already knew something about it, not because it sounded different. All three sentences are short, clear and sure of themselves.

Made-up answers are like that. The voice doesn't change when the fact is wrong, so the only way to know is to check.

## Where the student stops working

- **It is not lying.** To lie, you must know the truth and hide it. The robot is only guessing.
- **It was rewarded for guessing.** In many tests a blank gives zero points and a guess may give one. [Researchers think](https://arxiv.org/abs/2509.04664) this is one reason why AI keeps guessing.
- **Rare things are riskier.** It has read about the Moon landing many times. It has probably read very little about your street.
- **You can lower the risk.** Give it the right page to read ([question 9](what-is-rag.md)), ask for its sources and open them, and tell it that "I don't know" is fine.

## Remember one thing

Sounding sure and being right are two different things.

<sub>The Mars sentence is real. It is what GPT-2, a small language model released in 2019, writes when it always picks its favorite piece. Newer models make this mistake less often. [See how we got it](../data/README.md).</sub>

---

[← What does a transformer do?](what-does-a-transformer-do.md) · [All questions](../README.md#the-path) · [What does AI remember? →](what-does-ai-remember.md)
