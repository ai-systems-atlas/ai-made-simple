English | [Español](../es/lessons/what-does-a-transformer-do.md)

# What does a transformer do?

It lets every word look at the other words, to find the ones that matter.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-does-a-transformer-do-dark.svg">
  <img src="../assets/what-does-a-transformer-do-light.svg" alt="In the sentence The cat slept all day because it was tired, the word it looks at the words before it, mostly at cat." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/what-does-a-transformer-do-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/what-does-a-transformer-do-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-does-a-transformer-do-steps-dark.svg">
  <img src="../assets/what-does-a-transformer-do-steps-light.svg" alt="Four numbered comic panels. The sentence is: The cat slept all day because it was tired. 1: the word it asks, who am I? 2: it looks at the words before. 3: cat matters most, with 83%. 4: now it knows about the cat." width="100%">
</picture>

## What is happening?

Read this sentence: "The cat slept all day because it was tired." You know that "it" is the cat. But on [the map](what-is-an-embedding.md), "it" has the same address in every sentence, and that address says nothing about a cat. It needs help from the other words.

So "it" looks at the words that came before and asks which ones matter. "Cat" gets 83% of its attention, and the rest get very little. Then "it" takes some information from "cat" and carries it along. Every word in the sentence does the same, many times, and each time the meaning gets clearer.

A *transformer* is a [team of helpers](what-is-a-neural-network.md) built around this idea. It is the T in "GPT". After all that looking, it is ready to guess the [next word](how-does-ai-write.md).

## Your turn

Only the last word changes. Who is "it" in each sentence?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/who-is-it-dark.svg">
  <img src="../assets/who-is-it-light.svg" alt="1. The bear did not fit in the tent because it was too big. 2. The bear did not fit in the tent because it was too small." width="100%">
</picture>

### The answer

1. Too big: **the bear**.
2. Too small: **the tent**.

A big bear doesn't fit, and a small tent has no room. You used "big" and "small", together with "fit", to decide who "it" was. The word "it" was the same in both sentences: its meaning came from the others.

A transformer does something similar, and it is called *attention*.

## Where the class stops working

- **Looking is a sum.** Each word gives points to the others, and mixes in more of the ones with more points.
- **There are many ways to look.** GPT-2 small has 144 "lookers". This drawing shows one that links "it" to "cat". Many others are hard to explain.
- **When AI writes, words only look back.** The next words don't exist yet. Other transformers, made for reading, look both ways.
- **The words are really [tokens](what-is-a-token.md).** A long word is two or three pieces, and each piece looks around.

## Remember one thing

A transformer makes sense of each word by looking at the words around it.

<sub>The 83% is real. It comes from one attention head (layer 5, head 4, counting from 1) of GPT-2, a small language model released in 2019. [See how we got it](../data/README.md).</sub>

---

[← What is an embedding?](what-is-an-embedding.md) · [All questions](../README.md#the-path) · [Why does AI make things up? →](why-does-ai-make-things-up.md)
