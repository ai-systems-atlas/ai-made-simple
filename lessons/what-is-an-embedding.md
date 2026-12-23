English | [Español](../es/lessons/what-is-an-embedding.md)

# What is an embedding?

It is the address of a word on a map where similar words live close together.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-an-embedding-dark.svg">
  <img src="../assets/what-is-an-embedding-light.svg" alt="A map of words: cat and dog are close, vehicles are in another corner, food in a third one, and puppy lands next to dog." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/what-is-an-embedding-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/what-is-an-embedding-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-an-embedding-steps-dark.svg">
  <img src="../assets/what-is-an-embedding-steps-light.svg" alt="Four numbered comic panels. 1: cat gets a place on the map. 2: dog and puppy live close to cat, car and truck live far away. 3: the address of cat is a list of numbers. 4: with numbers, AI can measure that cat and dog are close, and cat and car are far." width="100%">
</picture>

## What is happening?

The number of a [token](what-is-a-token.md) is only a label. It doesn't say that "cat" and "dog" are alike. AI needs something better: a place on a map.

Imagine that every word has a house there. Cat and dog live on the same street. Cars, trucks and buses live in another corner, and food has its own. When "puppy" arrives, it gets a house next to "dog".

How does AI know where to put them? While it practices with a lot of text, words that appear in similar sentences end up close together. The address of a word is called an *embedding*, and it is a list of numbers. This one has 768 of them, and for "cat" it starts with 0.010, 0.037, 0.164. With numbers, a computer can measure how close two words are.

## Your turn

Which word lives closest to "happy"?

- smile
- sad
- puppy
- cake

Choose one, and think why. This is what the map says.

### The answer

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/near-happy-dark.svg">
  <img src="../assets/near-happy-light.svg" alt="Closeness to happy: sad 0.55, smile 0.45, puppy 0.33, cake 0.31." width="100%">
</picture>

**Sad!** It is a surprise, because it means the opposite. A longer bar means a closer neighbor.

Think about how we use the two words: "I feel happy", "I feel sad", "a happy ending", "a sad ending". You can swap one for the other and the sentence still works. The map is made from the sentences around each word, so words that share sentences live close, even when they mean opposite things.

## Where the map stops working

- **Close does not mean equal.** It means "used in a similar way". Opposites can be neighbors.
- **The real map is not flat.** This one has 768 directions. We squeezed it into two to draw it, so some distances changed.
- **Nobody draws it by hand.** The addresses are also dials, and they move while the machine [learns](how-does-a-machine-learn.md).
- **Some words have two lives.** A "bat" can fly or hit a ball, but it starts with one address. The [next question](what-does-a-transformer-do.md) shows how the sentence helps.

## Remember one thing

An embedding turns a word into numbers, so that similar words get similar numbers.

<sub>The map and the numbers are real. They come from GPT-2, a small language model released in 2019. 1.00 means the same direction. [See how we got them](../data/README.md).</sub>

---

[← How does AI write?](how-does-ai-write.md) · [All questions](../README.md#the-path) · [What does a transformer do? →](what-does-a-transformer-do.md)
