English | [Español](../es/lessons/what-is-a-token.md)

# What is a token?

It is a piece of text, like a toy brick. AI reads and writes with these pieces.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-a-token-dark.svg">
  <img src="../assets/what-is-a-token-light.svg" alt="The word jellyfish is split into two bricks, jelly and fish. Each brick has a number, and the same bricks build other words." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/what-is-a-token-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/what-is-a-token-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-a-token-steps-dark.svg">
  <img src="../assets/what-is-a-token-steps-light.svg" alt="Four numbered comic panels. 1: you write jellyfish. 2: it is split into two bricks, jelly and fish. 3: each brick has a number, 27644 and 11084. 4: the same bricks build new words, starfish and jellybean." width="100%">
</picture>

## What is happening?

The [team of helpers](what-is-a-neural-network.md) only works with numbers, so words must become numbers first. AI does it in two steps. It splits "jellyfish" into pieces it knows, "jelly" and "fish". Then it changes each piece for its number: 27644 and 11084. Each piece is called a *token*.

Why not give a number to every word? Because the list would never end: there are always new names, new words and typing mistakes. With pieces, a box of about 50,000 bricks is enough to build any word. Very common words, like "I" and "like", have a brick of their own.

## Your turn

How many pieces does each word have? Say a number for each one before you look at the next drawing.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/guess-the-pieces-dark.svg">
  <img src="../assets/guess-the-pieces-light.svg" alt="Four words: cat, butterfly, snowman, hippopotamus." width="100%">
</picture>

### The answer

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/the-pieces-dark.svg">
  <img src="../assets/the-pieces-light.svg" alt="cat 1 piece, butterfly 1 piece, snowman 2 pieces, hippopotamus 3 pieces: hipp, opot, amus." width="100%">
</picture>

Did you think that long words have more pieces? What matters most is how common a word is. "Butterfly" is long, but people write it often, so it has its own brick. "Snowman" and "hippopotamus" are less common, so they are built from smaller ones.

**Did you try it and get other pieces?** Look at the space. These are the pieces of a word in the middle of a sentence, with a space before it. Without that space, "butterfly" becomes three pieces: "but", "ter" and "fly". For GPT-2, the space is part of the brick.

## Where the bricks stop working

- **The cuts can look strange.** "Hipp", "opot" and "amus" mean nothing alone. Nobody chose them. A program counted which letters often appear together, and glued them.
- **It doesn't see letters.** It gets the number of the brick, not what is written on it. That is one reason why AI can fail when you ask how many letters a word has.
- **Each AI has its own box of bricks.** The same word can have two pieces in one and three in another.
- **A small change can change the cuts.** A space, a capital letter or a typing mistake can give you other bricks.

## Remember one thing

AI does not read words or letters. It reads numbered pieces called tokens.

<sub>The pieces and numbers are real. They come from GPT-2, a small language model released in 2019, for words in the middle of a sentence. [See how we got them](../data/README.md).</sub>

---

[← What is a neural network?](what-is-a-neural-network.md) · [All questions](../README.md#the-path) · [How does AI write? →](how-does-ai-write.md)
