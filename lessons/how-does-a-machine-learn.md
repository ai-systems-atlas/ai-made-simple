English | [Español](../es/lessons/how-does-a-machine-learn.md)

# How does a machine learn?

Like you learned to spot a cat: it sees many examples, guesses, and gets corrected.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/how-does-a-machine-learn-dark.svg">
  <img src="../assets/how-does-a-machine-learn-light.svg" alt="A robot looks at a cat photo and guesses dog. It is corrected, its dials turn, and after many photos it recognizes a new cat." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/how-does-a-machine-learn-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/how-does-a-machine-learn-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/how-does-a-machine-learn-steps-dark.svg">
  <img src="../assets/how-does-a-machine-learn-steps-light.svg" alt="Four numbered comic panels. 1: you show the robot a photo of a cat. 2: it guesses, dog? 3: wrong, so its dials turn a little. 4: after many photos it sees a new cat and says, cat!" width="100%">
</picture>

## What is happening?

In these drawings, the robot is the AI. Inside it there are little dials, like the volume knob on a radio. Where they point decides what it answers.

At first the dials point anywhere, so the robot can only guess. You show it a photo and it says: "Dog?" You tell it the right answer, and the dials turn a bit, so that next time its guess is closer.

One photo changes very little. But after many photos of cats and dogs, the dials end up in a good position. That is why it can recognize a cat it has never seen: the dials now hold what cats have in common. This practice is called *training*.

## Your turn

Now you are the machine. Nobody will tell you the rule. Look at the examples, make your guess, and then read on.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/blips-dark.svg">
  <img src="../assets/blips-light.svg" alt="Three blips and three shapes that are not blips. Is the new blue square with a curly tail a blip?" width="100%">
</picture>

### The answer

**Yes, it is a blip.** All the blips have a curly tail, and none of the others do. Color can't be the rule, because there is a yellow blip and a yellow shape that is not one. Shape can't be the rule either: there are round, square and triangular ones on both sides.

You had never seen a blue one, and nobody gave you the rule. You found it by comparing examples. A machine does the same, but it can't say the rule in words. It only has the position of its dials.

## Where the photo game stops working

- **The dials are numbers.** Learning means changing those numbers until the guesses get better. The [next question](what-is-a-neural-network.md) shows where they are.
- **It only knows its examples.** If every cat it saw was orange, a black cat may confuse it.
- **It needs many more examples than you do.** A child can learn "cat" from a few.
- **Some machines learn without a teacher's answers.** They look for groups, or try to guess a hidden part, like the next word of a sentence.

## Remember one thing

A machine learns by guessing, checking and adjusting, again and again.

---

[All questions](../README.md#the-path) · [What is a neural network? →](what-is-a-neural-network.md)
