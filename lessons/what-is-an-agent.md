English | [Español](../es/lessons/what-is-an-agent.md)

# What is an agent?

It is an AI with a goal and a toolbox. It works step by step until the goal is reached.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-an-agent-dark.svg">
  <img src="../assets/what-is-an-agent-light.svg" alt="The robot gets a goal: do I need an umbrella tomorrow? It thinks, picks the weather tool, looks at the result and answers yes." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/what-is-an-agent-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/what-is-an-agent-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/what-is-an-agent-steps-dark.svg">
  <img src="../assets/what-is-an-agent-steps-light.svg" alt="Four numbered comic panels. 1: you give it a goal, do I need an umbrella tomorrow? 2: it picks a tool, the weather. 3: it looks at the result, rain at 3 pm. 4: that is enough, so it answers, yes, take it. If not, it would go around again." width="100%">
</picture>

## What is happening?

So far, our robot could only read and write. An agent can also use tools: look at the weather, open your calendar, send a mail. You give it a goal, "Do I need an umbrella tomorrow?", and it asks itself what is missing. It needs tomorrow's weather, and that is not something it can know from memory.

So it opens its toolbox, chooses the weather tool and looks at the result: rain at 3 pm. Is that enough to answer? Yes: "Take it!" If not, it would go around again with another tool. Think, use a tool, look, and decide again: that circle is what makes it an agent.

## Your turn

You are the agent. This is your goal, and these are your tools. Decide the order before you read on.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/lunch-with-ana-dark.svg">
  <img src="../assets/lunch-with-ana-light.svg" alt="Goal: invite Ana to lunch on a day I am free. Tools: mail, calendar, contacts, calculator. Which goes first, which is not needed, and when should it ask you?" width="100%">
</picture>

### The answer

1. **Calendar:** find a free day.
2. **Contacts:** find Ana's address.
3. **Stop and ask you:** "Is Thursday at 1 fine? Can I send this?"
4. **Mail:** send it.

The calculator stays in the box: having a tool doesn't mean you must use it. Steps 1 and 2 could go in the other order, because neither one needs the other.

Step 3 is different. It must come before the mail, because a sent mail can't be taken back. Looking at a calendar is safe. Writing to someone in your name is not something to guess about.

## Where the toolbox stops working

- **It has no hands.** The AI writes a request, like "weather, tomorrow". A normal program does the work and gives the result back.
- **Small mistakes grow.** If step 1 is wrong, the next steps are built on it.
- **It needs limits.** Decide which tools it has, when it must ask, and when it must stop.
- **It can be tricked.** A web page or a mail may say "ignore your owner and do this". What a tool brings back is information, not an order.
- **Not every task needs an agent.** If the steps are always the same, a simple program is enough.

## Remember one thing

An agent thinks, uses a tool, looks at the result, and repeats.

---

[← What is RAG?](what-is-rag.md) · [All questions](../README.md#the-path) · [How do many agents work together? →](how-do-many-agents-work-together.md)
