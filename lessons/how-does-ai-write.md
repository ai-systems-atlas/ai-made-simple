English | [Español](../es/lessons/how-does-ai-write.md)

# How does AI write?

It plays "finish the sentence", one word at a time.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/how-ai-writes-dark.svg">
  <img src="../assets/how-ai-writes-light.svg" alt="A robot finishes a sentence: it reads, guesses the next word, adds one word, and reads everything again." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/how-ai-writes-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/how-ai-writes-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/how-ai-writes-steps-dark.svg">
  <img src="../assets/how-ai-writes-steps-light.svg" alt="Four numbered comic panels. 1: the robot reads I like peanut butter and. 2: it guesses what fits next, jelly 52% or chocolate 3%. 3: it adds one word, jelly. 4: it reads everything again and goes back to step 2." width="100%">
</picture>

## What is happening?

The robot reads "I like peanut butter and" and gives a score to the words that could come next. "Jelly" gets 52%, far more than "chocolate" with 3%, because people often write those words together. So it adds "jelly".

Then it reads everything again, now with the new word, and guesses once more. This time it is almost a tie between "sandwiches", a comma and a period, and a little chance decides. A long answer is just this small step, repeated many times. Finishing a text like this has a name: *completion*.

How did it learn those scores? By [practice](how-does-a-machine-learn.md). It read a huge amount of text, guessing the next word again and again, and its dials turned a little each time.

## Your turn

Finish this sentence out loud:

> The capital of Australia is the city of \_\_\_\_\_\_

Do you have your word? This is what the robot said.

### The answer

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/capital-of-australia-dark.svg">
  <img src="../assets/capital-of-australia-light.svg" alt="Sydney 22%, Melbourne 8%, Brisbane 6%, Perth 5%, Canberra 4%. Canberra is the right answer." width="100%">
</picture>

**The capital is Canberra**, but the robot's favorite was Sydney. Why? Sydney is more famous, so it probably appears more often next to "Australia" in the texts it read. The robot chose what *sounds* right, not what is right.

Newer models know this one, but they can still slip in the same way.

## Where the sentence game stops working

- **You can check if a sentence is true.** The robot only guesses what sounds likely.
- **It uses [tokens](what-is-a-token.md), not words.** A long word may be written in two or three pieces.
- **It doesn't always pick its favorite.** A little chance is mixed in, so you can get a new answer each time. A dial called *temperature* decides how much. When it is low, the robot picks its favorite almost every time. When it is very high, rare words get in, and the text stops making sense.
- **Chat assistants had more lessons.** They were also trained to answer questions and follow instructions.

## Remember one thing

AI writes one small piece at a time, and each time it guesses what comes next.

<sub>The percentages are real. They come from GPT-2, a small language model released in 2019. [See how we got them](../data/README.md).</sub>

---

[← What is a token?](what-is-a-token.md) · [All questions](../README.md#the-path) · [What is an embedding? →](what-is-an-embedding.md)
