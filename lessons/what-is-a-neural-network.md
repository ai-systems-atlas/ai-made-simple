English | [Español](../es/lessons/what-is-a-neural-network.md)

# What is a neural network?

It is a team of tiny helpers that pass clues to each other until they can answer.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-a-neural-network-dark.svg">
  <img src="../assets/what-is-a-neural-network-light.svg" alt="A cat drawing passes through a team: the first row finds lines, the next finds parts, and the last helper answers cat." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/what-is-a-neural-network-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/what-is-a-neural-network-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-a-neural-network-steps-dark.svg">
  <img src="../assets/what-is-a-neural-network-steps-light.svg" alt="Four numbered comic panels. 1: a cat drawing arrives. 2: the first helpers see lines. 3: the next ones see parts: an ear, whiskers, an eye. 4: the last helper adds them up and says, cat!" width="100%">
</picture>

## What is happening?

What is inside the robot? A team of tiny helpers, in rows. No helper can see a whole cat. The first row only notices lines. The next row receives those lines and joins them into parts: an ear, some whiskers, an eye. The last helper adds up the parts and decides: "Cat!"

The links between helpers matter too. A strong link means "listen to this clue", and a weak one means "don't worry about it". These links are the dials from [question 1](how-does-a-machine-learn.md). When the team gets it wrong, some links become stronger and others weaker. That is how the team learns.

## Your turn

You are one helper. Each clue gives you points. Add the points of each animal. Which one makes you say "cat"?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/one-helper-dark.svg">
  <img src="../assets/one-helper-light.svg" alt="Pointed ears give 2 points, whiskers give 2, barking takes away 5. Animal A has ears and whiskers. Animal B has ears, whiskers and it barks. The helper says cat above 3 points." width="100%">
</picture>

### The answer

**Animal A.** It has pointed ears and whiskers: 2 + 2 = 4. That is more than 3, so you say "Cat!"

Animal B has the same ears and whiskers, but it also barks: 2 + 2 - 5 = -1. Not a cat. It is probably a dog.

Those points are the links. The -5 is a strong link that says "no", because a cat doesn't bark. One helper can only add points, but many of them together can recognize much harder things.

## Where the team stops working

- **The helpers are small sums.** They are called *neurons*. Each one multiplies, adds and passes a number on.
- **Nobody tells them what to look for.** They find their own clues while they learn. "Lines" and "ears" make a tidy story, but many real clues have no name.
- **Real teams are much bigger.** Large ones have billions of links.
- **It is not a brain.** The idea came from brains, but a real brain is far more complex.

## Remember one thing

Each helper does something tiny. Together, in rows, they can recognize a cat.

---

[← How does a machine learn?](how-does-a-machine-learn.md) · [All questions](../README.md#the-path) · [What is a token? →](what-is-a-token.md)
