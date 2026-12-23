English | [Español](../es/lessons/create-your-own-agent.md)

# Create your own agent

You explain the job in plain words. Claude or Codex writes the code.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/create-your-own-agent-dark.svg">
  <img src="../assets/create-your-own-agent-light.svg" alt="You choose a small task, fill in a sheet with five questions, give it to Claude or Codex, and try the result with something small." width="100%">
</picture>

The same story, one step at a time:

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="../assets/create-your-own-agent-steps-tall-dark.svg">
  <source media="(max-width: 640px)" srcset="../assets/create-your-own-agent-steps-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="../assets/create-your-own-agent-steps-dark.svg">
  <img src="../assets/create-your-own-agent-steps-light.svg" alt="Four numbered comic panels. 1: choose a small task, tidy my notes. 2: fill in the sheet with five answers. 3: give it to Claude or Codex, which asks before it moves anything. 4: try it with 3 notes, check, and fix the sheet." width="100%">
</picture>

## What is happening?

Now it is your turn to be the boss of the robot. Start with a task that is small and a bit boring. "Plan world peace" is too big, and you could never tell if it is done. "Tidy my notes" is just right: you do it often, and you can see at once if it went well.

Then you write down five things about the task, and give them to Claude or Codex. The AI builds the agent. You decide what it may do, try it with a few notes, and correct your sheet when something is wrong. Your work is to explain and to check. The code is the AI's work.

## 1. Fill in the sheet

Think of explaining the task to a new helper on their first day. They are willing, but they don't know your things. This example is an agent that tidies notes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/agent-sheet-dark.svg">
  <img src="../assets/agent-sheet-light.svg" alt="1. The job: put each note in the right folder. 2. What it must know: my folders are Home, School and Ideas. 3. Its tools: read, name and move notes, only in this folder. 4. When it must ask me: before it moves anything; it never deletes. 5. How I check it: same number of notes as before, none is lost." width="100%">
</picture>

1. **The job** is the goal. Write what you want at the end, in one sentence. An [agent](what-is-an-agent.md) without a clear goal goes around in circles.
2. **What it must know** is what you put on [its desk](what-does-ai-remember.md). It can't guess the names of your folders.
3. **Its tools** are what it can touch. Give it only what the job needs. The less it can touch, the smaller a mistake is.
4. **When it must ask you** is a rule. AI can be [sure and wrong](why-does-ai-make-things-up.md) at the same time, so tell it to stop before anything that is hard to undo.
5. **How you check it** is [the teacher's list](how-do-we-know-it-did-well.md). Decide now what "well done" means, before you see the result.

## 2. Add a real lock

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/rule-or-lock-dark.svg">
  <img src="../assets/rule-or-lock-light.svg" alt="Two cookie jars. The first one has a note, please don't eat: it is a rule, and the robot can forget it. The second one has a padlock: it is a lock, and the robot can't open it alone." width="100%">
</picture>

Your sheet says "never delete". That is a rule, and a rule is only a request. The robot will usually follow it, but it can forget or misunderstand. A lock still works when the robot gets it wrong. You write the rule in the message. You set the lock in the app, and the message can't change it.

For this job, set these before you send anything:

1. **Use copies.** Make a new folder and put copies of a few notes in it. If something is lost, you still have the originals.
2. **Open only that folder.** In [Claude](https://code.claude.com/docs/en/desktop-quickstart), use the Code tab. In [ChatGPT](https://learn.chatgpt.com/docs/app), choose Codex.
3. **Choose who must say yes.** Both apps have a menu for this under the message box:
   - In Claude, choose [*Manual*](https://code.claude.com/docs/en/desktop#choose-a-permission-mode). It stops and asks you before it changes a file or runs a command.
   - In Codex, choose [*Ask for approval*](https://learn.chatgpt.com/codex/permission-modes). It asks before it changes files outside your folder or uses the internet. **Inside your folder it can make changes without asking**, so there your copies protect you.

A lock has limits too:

- **Your yes opens it.** If you accept a command in Claude, that command can also reach things outside the folder. Read it first.
- **It stays in the app.** If the AI builds a program and you start it by yourself, these locks are not there. Try it with copies first.
- **"Never delete" has no perfect switch.** Claude can [block some commands](https://code.claude.com/docs/en/permissions), but there are many ways to delete a file. Copies help with all of them.

## 3. Give it to the AI

Now send a message like this one. Copy it, and change the five answers to yours.

```text
Build a small agent for me. I don't program, so please
write everything and explain it in simple words.

1. The job: read each note in this folder and put it in
   the right subfolder, with a clear name.
2. What it must know: my subfolders are Home, School and
   Ideas. If a note fits none of them, leave it and tell me.
3. Its tools: read, rename and move notes. Only inside
   this folder. No internet.
4. When it must ask me: before it moves anything, show me
   the full list and wait for my yes. Never delete.
5. How I check it: the same number of notes before and
   after, and a list of every change.

Before you build, ask me about anything that is not clear,
and tell me the simplest way to do it.

Then try it with a small example, show me the result, and
tell me how to start it, stop it and undo what it did.
```

Why does the message say those things?

- **"I don't program"** tells the AI how to talk to you. Without it, you may get an answer full of technical words.
- **The five answers** are your sheet. This is the part that makes the agent yours.
- **"Ask me about anything that is not clear"** stops it from filling the gaps with guesses.
- **"The simplest way"** matters because some jobs don't need an agent. A small program may be enough, and it is easier to trust.
- **"Try it with a small example"** lets you see a mistake with three notes, and not with three hundred.
- **"Undo"** means that a mistake is not a disaster.

What should happen next? The AI may ask you some questions. If it follows your sheet, it then shows you a list, like "move *party.txt* to Home", and waits for your yes. If it moves something without asking, stop it and tell it to follow point 4.

## 4. Try it, then fix the sheet

- **Check with point 5.** Count the notes and open a few. Don't stop at "it looks good".
- **Something wrong?** Tell the AI what you expected and what you got. Often the sheet was missing a rule, so add it there too.
- **It works with three files?** Try ten. Then your real folder, with a copy saved somewhere else.

## Stay safe

- **Read before you say yes.** If you don't understand a question, ask "What will this change?"
- **Keep secrets out.** Don't write passwords or bank details in the message.

## Remember one thing

You don't need to write code. You need to explain the job clearly, and check the result.

---

[← How do we know it did well?](how-do-we-know-it-did-well.md) · [All questions](../README.md#the-path)
