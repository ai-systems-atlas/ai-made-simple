English | [Español](../es/lessons/what-is-rag.md)

# What is RAG?

It is an open-book exam: AI looks for the right page before it answers.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-rag-dark.svg">
  <img src="../assets/what-is-rag-light.svg" alt="The robot is asked when the library opens. It finds the right page, reads it, answers "At 9" and shows the source." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/what-is-rag-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/what-is-rag-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-rag-steps-dark.svg">
  <img src="../assets/what-is-rag-steps-light.svg" alt="Four numbered comic panels. 1: you ask when the library opens. 2: the robot looks for the right page in the books. 3: the page goes on its desk. It says, open 9 to 5. 4: it answers, at 9, and shows where it read it." width="100%">
</picture>

## What is happening?

You ask when the library opens. The robot never learned the hours of your library, so from memory it could only guess: maybe 8, maybe 10.

So it does what you would do in an open-book exam. First it searches the books and finds the right page. Then it puts that page on [its desk](what-does-ai-remember.md) and answers from it: "At 9!" It also tells you where it read it, "Town guide, page 4", so you can look for yourself.

Why not teach it the hours with more [practice](how-does-a-machine-learn.md)? Because that is slow, and next month the hours may change. Changing a page is easy. This way of working is called *RAG*.

## Your turn

You are the robot, and only one page fits on the desk. Which one do you choose?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/which-page-dark.svg">
  <img src="../assets/which-page-light.svg" alt="Can I bring my dog to the library? A. Library hours: 9 to 5. B. Library rules: only guide dogs can come in. C. Dog shop: dog food, dog toys." width="100%">
</picture>

### The answer

**Page B.** It says who can come in with a dog, and that is the question. The answer is: only if it is a guide dog.

Page C is a trap. It says "dog" three times, but it talks about a shop. Page A is about the library, but it only gives the hours. A page can share words with your question and still not answer it. That is why finding the right page is the hard part.

## Where the open book stops working

- **Wrong page, wrong answer.** If the search brings page C, the robot will do its best with page C.
- **Old books give old answers.** Someone has to keep the pages up to date.
- **It can still read badly.** Even with the right page, it may mix things up. That is why the source matters: you can check.
- **It doesn't open whole books.** Pages are cut into small parts, and the search often uses the map from [question 5](what-is-an-embedding.md) to find parts with a similar meaning.

## Remember one thing

RAG means: first find the page, then answer from it.

<sub>RAG is short for *retrieval-augmented generation*. The library and its pages are an invented example.</sub>

---

[← What does AI remember?](what-does-ai-remember.md) · [All questions](../README.md#the-path) · [What is an agent? →](what-is-an-agent.md)
