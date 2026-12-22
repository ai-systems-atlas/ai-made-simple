exports.text = {
  'how-does-a-machine-learn': {
    strip:
      'Four numbered comic panels. 1: you show the robot a photo of a cat. 2: it guesses, dog? 3: wrong, so its dials turn a little. 4: after many photos it sees a new cat and says, cat!',
    answer: 'Like you learned to spot a cat: it sees many examples, guesses, and gets corrected.',
    alt: 'A robot looks at a cat photo and guesses dog. It is corrected, its dials turn, and after many photos it recognizes a new cat.',
    explain: `In these drawings, the robot is the AI. Inside it there are little dials, like the volume knob on a radio. Where they point decides what it answers.

At first the dials point anywhere, so the robot can only guess. You show it a photo and it says: "Dog?" You tell it the right answer, and the dials turn a bit, so that next time its guess is closer.

One photo changes very little. But after many photos of cats and dogs, the dials end up in a good position. That is why it can recognize a cat it has never seen: the dials now hold what cats have in common. This practice is called *training*.`,
    body: `## Your turn

Now you are the machine. Nobody will tell you the rule. Look at the examples, make your guess, and then read on.

{{blips | Three blips and three shapes that are not blips. Is the new blue square with a curly tail a blip?}}

### The answer

**Yes, it is a blip.** All the blips have a curly tail, and none of the others do. Color can't be the rule, because there is a yellow blip and a yellow shape that is not one. Shape can't be the rule either: there are round, square and triangular ones on both sides.

You had never seen a blue one, and nobody gave you the rule. You found it by comparing examples. A machine does the same, but it can't say the rule in words. It only has the position of its dials.

## Where the photo game stops working

- **The dials are numbers.** Learning means changing those numbers until the guesses get better. The [next question](what-is-a-neural-network.md) shows where they are.
- **It only knows its examples.** If every cat it saw was orange, a black cat may confuse it.
- **It needs many more examples than you do.** A child can learn "cat" from a few.
- **Some machines learn without a teacher's answers.** They look for groups, or try to guess a hidden part, like the next word of a sentence.`,
    one: 'A machine learns by guessing, checking and adjusting, again and again.',
  },
  'how-does-ai-write': {
    img: 'how-ai-writes',
    strip:
      'Four numbered comic panels. 1: the robot reads I like peanut butter and. 2: it guesses what fits next, jelly 52% or chocolate 3%. 3: it adds one word, jelly. 4: it reads everything again and goes back to step 2.',
    answer: 'It plays "finish the sentence", one word at a time.',
    alt: 'A robot finishes a sentence: it reads, guesses the next word, adds one word, and reads everything again.',
    explain: `The robot reads "I like peanut butter and" and gives a score to the words that could come next. "Jelly" gets 52%, far more than "chocolate" with 3%, because people often write those words together. So it adds "jelly".

Then it reads everything again, now with the new word, and guesses once more. This time it is almost a tie between "sandwiches", a comma and a period, and a little chance decides. A long answer is just this small step, repeated many times. Finishing a text like this has a name: *completion*.

How did it learn those scores? By [practice](how-does-a-machine-learn.md). It read a huge amount of text, guessing the next word again and again, and its dials turned a little each time.`,
    body: `## Your turn

Finish this sentence out loud:

> The capital of Australia is the city of \\_\\_\\_\\_\\_\\_

Do you have your word? This is what the robot said.

### The answer

{{capital-of-australia | Sydney 22%, Melbourne 8%, Brisbane 6%, Perth 5%, Canberra 4%. Canberra is the right answer.}}

**The capital is Canberra**, but the robot's favorite was Sydney. Why? Sydney is more famous, so it probably appears more often next to "Australia" in the texts it read. The robot chose what *sounds* right, not what is right.

Newer models know this one, but they can still slip in the same way.

## Where the sentence game stops working

- **You can check if a sentence is true.** The robot only guesses what sounds likely.
- **It uses [tokens](what-is-a-token.md), not words.** A long word may be written in two or three pieces.
- **It doesn't always pick its favorite.** A little chance is mixed in, so you can get a new answer each time. A dial called *temperature* decides how much. When it is low, the robot picks its favorite almost every time. When it is very high, rare words get in, and the text stops making sense.
- **Chat assistants had more lessons.** They were also trained to answer questions and follow instructions.`,
    one: 'AI writes one small piece at a time, and each time it guesses what comes next.',
    src: 'The percentages are real. They come from GPT-2, a small language model released in 2019. [See how we got them](../data/README.md).',
  },

  'what-is-a-neural-network': {
    strip:
      'Four numbered comic panels. 1: a cat drawing arrives. 2: the first helpers see lines. 3: the next ones see parts: an ear, whiskers, an eye. 4: the last helper adds them up and says, cat!',
    answer: 'It is a team of tiny helpers that pass clues to each other until they can answer.',
    alt: 'A cat drawing passes through a team: the first row finds lines, the next finds parts, and the last helper answers cat.',
    explain: `What is inside the robot? A team of tiny helpers, in rows. No helper can see a whole cat. The first row only notices lines. The next row receives those lines and joins them into parts: an ear, some whiskers, an eye. The last helper adds up the parts and decides: "Cat!"

The links between helpers matter too. A strong link means "listen to this clue", and a weak one means "don't worry about it". These links are the dials from [question 1](how-does-a-machine-learn.md). When the team gets it wrong, some links become stronger and others weaker. That is how the team learns.`,
    body: `## Your turn

You are one helper. Each clue gives you points. Add the points of each animal. Which one makes you say "cat"?

{{one-helper | Pointed ears give 2 points, whiskers give 2, barking takes away 5. Animal A has ears and whiskers. Animal B has ears, whiskers and it barks. The helper says cat above 3 points.}}

### The answer

**Animal A.** It has pointed ears and whiskers: 2 + 2 = 4. That is more than 3, so you say "Cat!"

Animal B has the same ears and whiskers, but it also barks: 2 + 2 - 5 = -1. Not a cat. It is probably a dog.

Those points are the links. The -5 is a strong link that says "no", because a cat doesn't bark. One helper can only add points, but many of them together can recognize much harder things.

## Where the team stops working

- **The helpers are small sums.** They are called *neurons*. Each one multiplies, adds and passes a number on.
- **Nobody tells them what to look for.** They find their own clues while they learn. "Lines" and "ears" make a tidy story, but many real clues have no name.
- **Real teams are much bigger.** Large ones have billions of links.
- **It is not a brain.** The idea came from brains, but a real brain is far more complex.`,
    one: 'Each helper does something tiny. Together, in rows, they can recognize a cat.',
  },
  'what-is-a-token': {
    strip:
      'Four numbered comic panels. 1: you write jellyfish. 2: it is split into two bricks, jelly and fish. 3: each brick has a number, 27644 and 11084. 4: the same bricks build new words, starfish and jellybean.',
    answer: 'It is a piece of text, like a toy brick. AI reads and writes with these pieces.',
    alt: 'The word jellyfish is split into two bricks, jelly and fish. Each brick has a number, and the same bricks build other words.',
    explain: `The [team of helpers](what-is-a-neural-network.md) only works with numbers, so words must become numbers first. AI does it in two steps. It splits "jellyfish" into pieces it knows, "jelly" and "fish". Then it changes each piece for its number: 27644 and 11084. Each piece is called a *token*.

Why not give a number to every word? Because the list would never end: there are always new names, new words and typing mistakes. With pieces, a box of about 50,000 bricks is enough to build any word. Very common words, like "I" and "like", have a brick of their own.`,
    body: `## Your turn

How many pieces does each word have? Say a number for each one before you look at the next drawing.

{{guess-the-pieces | Four words: cat, butterfly, snowman, hippopotamus.}}

### The answer

{{the-pieces | cat 1 piece, butterfly 1 piece, snowman 2 pieces, hippopotamus 3 pieces: hipp, opot, amus.}}

Did you think that long words have more pieces? What matters most is how common a word is. "Butterfly" is long, but people write it often, so it has its own brick. "Snowman" and "hippopotamus" are less common, so they are built from smaller ones.

**Did you try it and get other pieces?** Look at the space. These are the pieces of a word in the middle of a sentence, with a space before it. Without that space, "butterfly" becomes three pieces: "but", "ter" and "fly". For GPT-2, the space is part of the brick.

## Where the bricks stop working

- **The cuts can look strange.** "Hipp", "opot" and "amus" mean nothing alone. Nobody chose them. A program counted which letters often appear together, and glued them.
- **It doesn't see letters.** It gets the number of the brick, not what is written on it. That is one reason why AI can fail when you ask how many letters a word has.
- **Each AI has its own box of bricks.** The same word can have two pieces in one and three in another.
- **A small change can change the cuts.** A space, a capital letter or a typing mistake can give you other bricks.`,
    one: 'AI does not read words or letters. It reads numbered pieces called tokens.',
    src: 'The pieces and numbers are real. They come from GPT-2, a small language model released in 2019, for words in the middle of a sentence. [See how we got them](../data/README.md).',
  },
  'what-is-an-embedding': {
    strip:
      'Four numbered comic panels. 1: cat gets a place on the map. 2: dog and puppy live close to cat, car and truck live far away. 3: the address of cat is a list of numbers. 4: with numbers, AI can measure that cat and dog are close, and cat and car are far.',
    answer: 'It is the address of a word on a map where similar words live close together.',
    alt: 'A map of words: cat and dog are close, vehicles are in another corner, food in a third one, and puppy lands next to dog.',
    explain: `The number of a [token](what-is-a-token.md) is only a label. It doesn't say that "cat" and "dog" are alike. AI needs something better: a place on a map.

Imagine that every word has a house there. Cat and dog live on the same street. Cars, trucks and buses live in another corner, and food has its own. When "puppy" arrives, it gets a house next to "dog".

How does AI know where to put them? While it practices with a lot of text, words that appear in similar sentences end up close together. The address of a word is called an *embedding*, and it is a list of numbers. This one has 768 of them, and for "cat" it starts with 0.010, 0.037, 0.164. With numbers, a computer can measure how close two words are.`,
    body: `## Your turn

Which word lives closest to "happy"?

- smile
- sad
- puppy
- cake

Choose one, and think why. This is what the map says.

### The answer

{{near-happy | Closeness to happy: sad 0.55, smile 0.45, puppy 0.33, cake 0.31.}}

**Sad!** It is a surprise, because it means the opposite. A longer bar means a closer neighbor.

Think about how we use the two words: "I feel happy", "I feel sad", "a happy ending", "a sad ending". You can swap one for the other and the sentence still works. The map is made from the sentences around each word, so words that share sentences live close, even when they mean opposite things.

## Where the map stops working

- **Close does not mean equal.** It means "used in a similar way". Opposites can be neighbors.
- **The real map is not flat.** This one has 768 directions. We squeezed it into two to draw it, so some distances changed.
- **Nobody draws it by hand.** The addresses are also dials, and they move while the machine [learns](how-does-a-machine-learn.md).
- **Some words have two lives.** A "bat" can fly or hit a ball, but it starts with one address. The [next question](what-does-a-transformer-do.md) shows how the sentence helps.`,
    one: 'An embedding turns a word into numbers, so that similar words get similar numbers.',
    src: 'The map and the numbers are real. They come from GPT-2, a small language model released in 2019. 1.00 means the same direction. [See how we got them](../data/README.md).',
  },
  'what-does-a-transformer-do': {
    strip:
      'Four numbered comic panels. The sentence is: The cat slept all day because it was tired. 1: the word it asks, who am I? 2: it looks at the words before. 3: cat matters most, with 83%. 4: now it knows about the cat.',
    answer: 'It lets every word look at the other words, to find the ones that matter.',
    alt: 'In the sentence The cat slept all day because it was tired, the word it looks at the words before it, mostly at cat.',
    explain: `Read this sentence: "The cat slept all day because it was tired." You know that "it" is the cat. But on [the map](what-is-an-embedding.md), "it" has the same address in every sentence, and that address says nothing about a cat. It needs help from the other words.

So "it" looks at the words that came before and asks which ones matter. "Cat" gets 83% of its attention, and the rest get very little. Then "it" takes some information from "cat" and carries it along. Every word in the sentence does the same, many times, and each time the meaning gets clearer.

A *transformer* is a [team of helpers](what-is-a-neural-network.md) built around this idea. It is the T in "GPT". After all that looking, it is ready to guess the [next word](how-does-ai-write.md).`,
    body: `## Your turn

Only the last word changes. Who is "it" in each sentence?

{{who-is-it | 1. The bear did not fit in the tent because it was too big. 2. The bear did not fit in the tent because it was too small.}}

### The answer

1. Too big: **the bear**.
2. Too small: **the tent**.

A big bear doesn't fit, and a small tent has no room. You used "big" and "small", together with "fit", to decide who "it" was. The word "it" was the same in both sentences: its meaning came from the others.

A transformer does something similar, and it is called *attention*.

## Where the class stops working

- **Looking is a sum.** Each word gives points to the others, and mixes in more of the ones with more points.
- **There are many ways to look.** GPT-2 small has 144 "lookers". This drawing shows one that links "it" to "cat". Many others are hard to explain.
- **When AI writes, words only look back.** The next words don't exist yet. Other transformers, made for reading, look both ways.
- **The words are really [tokens](what-is-a-token.md).** A long word is two or three pieces, and each piece looks around.`,
    one: 'A transformer makes sense of each word by looking at the words around it.',
    src: 'The 83% is real. It comes from one attention head (layer 5, head 4, counting from 1) of GPT-2, a small language model released in 2019. [See how we got it](../data/README.md).',
  },

  'why-does-ai-make-things-up': {
    strip:
      "Four numbered comic panels. 1: nobody has walked on Mars. 2: the sentence, the first person to walk on Mars was, needs an end. 3: the robot adds what sounds right, a man named John Glenn. 4: it is false. I don't know would be better.",
    answer: 'Its game is to continue the sentence, not to check if it is true.',
    alt: 'Nobody has walked on Mars, but the robot continues the sentence and writes that it was a man named John Glenn. It is false.',
    explain: `Nobody has walked on Mars. But give the robot the start of a sentence, "The first person to walk on Mars was", and it does what it always does: it looks for words that fit. After a sentence like that one, a name fits.

It chose John Glenn. He was a real astronaut, and that is why it sounds right. But he never went to Mars. The robot did not notice, because its game is [finishing sentences](how-does-ai-write.md), and nothing in that game checks the facts. A better answer would be "Nobody has", or "I don't know".

When AI makes something up and says it as if it were true, people call it a *hallucination*.`,
    body: `## Your turn

One of these is false. Can you find it only by how it *sounds*?

{{one-is-false | A. Octopuses have three hearts. B. You can see the Great Wall of China from the Moon. C. Bees can see colors that you cannot.}}

### The answer

**B is false.** It is a famous story, but [the wall is hard to see even from low orbit](https://www.nasa.gov/image-article/great-wall), and the Moon is much farther away.

A and C are true. If you found B, it was because you already knew something about it, not because it sounded different. All three sentences are short, clear and sure of themselves.

Made-up answers are like that. The voice doesn't change when the fact is wrong, so the only way to know is to check.

## Where the student stops working

- **It is not lying.** To lie, you must know the truth and hide it. The robot is only guessing.
- **It was rewarded for guessing.** In many tests a blank gives zero points and a guess may give one. [Researchers think](https://arxiv.org/abs/2509.04664) this is one reason why AI keeps guessing.
- **Rare things are riskier.** It has read about the Moon landing many times. It has probably read very little about your street.
- **You can lower the risk.** Give it the right page to read ([question 9](what-is-rag.md)), ask for its sources and open them, and tell it that "I don't know" is fine.`,
    one: 'Sounding sure and being right are two different things.',
    src: 'The Mars sentence is real. It is what GPT-2, a small language model released in 2019, writes when it always picks its favorite piece. Newer models make this mistake less often. [See how we got it](../data/README.md).',
  },
  'what-does-ai-remember': {
    strip:
      "Four numbered comic panels. 1: your message, I'm Ana, goes on the desk. 2: the robot's answers go there too. 3: the desk is full, so when a new note arrives, I'm Ana falls off. 4: the robot can't see your name any more.",
    answer: 'Only what fits on its desk right now.',
    alt: 'A desk with room for four notes. When a fifth note arrives, the first one, with the name Ana, falls off.',
    explain: `When you chat with AI, everything goes on its desk: what you write and what it answers. Each time it replies, it reads the whole desk again. That is why it seems to remember.

But the desk has a limit. Here it holds four notes. When you ask "What is my name?", your question needs a place, and the oldest note falls off. That note said "I'm Ana". The robot is not being rude: your name is simply not in front of it any more.

Why not a desk without limits? Because [every word looks at the others](what-does-a-transformer-do.md). With twice as many words, there is much more than twice as much looking to do.`,
    body: `## Your turn

Leo writes five notes, in this order. The desk only has room for the last three. What could go wrong with the cake?

{{full-desk | 1. I am Leo. 2. I can't eat nuts. 3. I like blue. 4. I turn 8. 5. Plan my cake.}}

### The answer

**The cake may have nuts!** The desk keeps the last three notes: blue, 8 years old, and the cake. Note 2, "I can't eat nuts", is not there any more. The robot will plan a nice blue cake for an eight-year-old, and it won't warn Leo, because it doesn't know that something is missing.

The solution is simple: say the important things again when you ask. "Plan my cake. Remember, no nuts."

## Where the desk stops working

- **Its real name is *context window*.** It is measured in [tokens](what-is-a-token.md). Many desks today are big enough for a whole book.
- **Not every app drops the oldest note.** Some write a short summary, and some stop and tell you that the chat is too long.
- **A big desk can be messy.** Models can [miss things in the middle](https://aclanthology.org/2024.tacl-1.9/) of a long text.
- **A new chat is an empty desk.** Some apps save notes about you and put them back on the desk. That is what they call "memory".
- **Talking doesn't turn the dials.** The dials from [question 1](how-does-a-machine-learn.md) stay the same while you chat.`,
    one: 'If it matters, make sure it is on the desk.',
  },
  'what-is-rag': {
    strip:
      'Four numbered comic panels. 1: you ask when the library opens. 2: the robot looks for the right page in the books. 3: the page goes on its desk. It says, open 9 to 5. 4: it answers, at 9, and shows where it read it.',
    answer: 'It is an open-book exam: AI looks for the right page before it answers.',
    alt: 'The robot is asked when the library opens. It finds the right page, reads it, answers "At 9" and shows the source.',
    explain: `You ask when the library opens. The robot never learned the hours of your library, so from memory it could only guess: maybe 8, maybe 10.

So it does what you would do in an open-book exam. First it searches the books and finds the right page. Then it puts that page on [its desk](what-does-ai-remember.md) and answers from it: "At 9!" It also tells you where it read it, "Town guide, page 4", so you can look for yourself.

Why not teach it the hours with more [practice](how-does-a-machine-learn.md)? Because that is slow, and next month the hours may change. Changing a page is easy. This way of working is called *RAG*.`,
    body: `## Your turn

You are the robot, and only one page fits on the desk. Which one do you choose?

{{which-page | Can I bring my dog to the library? A. Library hours: 9 to 5. B. Library rules: only guide dogs can come in. C. Dog shop: dog food, dog toys.}}

### The answer

**Page B.** It says who can come in with a dog, and that is the question. The answer is: only if it is a guide dog.

Page C is a trap. It says "dog" three times, but it talks about a shop. Page A is about the library, but it only gives the hours. A page can share words with your question and still not answer it. That is why finding the right page is the hard part.

## Where the open book stops working

- **Wrong page, wrong answer.** If the search brings page C, the robot will do its best with page C.
- **Old books give old answers.** Someone has to keep the pages up to date.
- **It can still read badly.** Even with the right page, it may mix things up. That is why the source matters: you can check.
- **It doesn't open whole books.** Pages are cut into small parts, and the search often uses the map from [question 5](what-is-an-embedding.md) to find parts with a similar meaning.`,
    one: 'RAG means: first find the page, then answer from it.',
    src: 'RAG is short for *retrieval-augmented generation*. The library and its pages are an invented example.',
  },

  'what-is-an-agent': {
    strip:
      'Four numbered comic panels. 1: you give it a goal, do I need an umbrella tomorrow? 2: it picks a tool, the weather. 3: it looks at the result, rain at 3 pm. 4: that is enough, so it answers, yes, take it. If not, it would go around again.',
    answer: 'It is an AI with a goal and a toolbox. It works step by step until the goal is reached.',
    alt: 'The robot gets a goal: do I need an umbrella tomorrow? It thinks, picks the weather tool, looks at the result and answers yes.',
    explain: `So far, our robot could only read and write. An agent can also use tools: look at the weather, open your calendar, send a mail. You give it a goal, "Do I need an umbrella tomorrow?", and it asks itself what is missing. It needs tomorrow's weather, and that is not something it can know from memory.

So it opens its toolbox, chooses the weather tool and looks at the result: rain at 3 pm. Is that enough to answer? Yes: "Take it!" If not, it would go around again with another tool. Think, use a tool, look, and decide again: that circle is what makes it an agent.`,
    body: `## Your turn

You are the agent. This is your goal, and these are your tools. Decide the order before you read on.

{{lunch-with-ana | Goal: invite Ana to lunch on a day I am free. Tools: mail, calendar, contacts, calculator. Which goes first, which is not needed, and when should it ask you?}}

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
- **Not every task needs an agent.** If the steps are always the same, a simple program is enough.`,
    one: 'An agent thinks, uses a tool, looks at the result, and repeats.',
  },
  'how-do-many-agents-work-together': {
    strip:
      'Four numbered comic panels. 1: a big order arrives, soup, salad and cake. 2: each cook gets one job. 3: a taster checks every dish, and the salad needs more salt. 4: everything is served together.',
    answer: 'Like a kitchen: one splits the work, each cook does one job, and someone tastes it.',
    alt: 'A head chef splits a big dinner between three cooks, a taster checks every dish, and the chef serves it all together.',
    explain: `Dinner for twenty is a lot for one cook. So the head chef splits the order into soup, salad and cake, and gives one job to each cook. They all work at the same time, and nobody has to think about the whole dinner.

Before serving, a taster tries every dish. The salad needs more salt, so it goes back. In the end the head chef puts everything together. With AI it is the same idea. To plan a trip, one agent splits the work, another reads about trains, another about hotels, and the last one checks that the dates match.`,
    body: `## Your turn

One cook or a team? Decide for each task, and think why.

{{one-or-many | A. Write a birthday card. B. Compare 30 hotels, one page each. C. Write a short bedtime story.}}

### The answer

- **A: one cook.** The card is small. Explaining it to a team would take longer than writing it.
- **B: a team.** To read about one hotel, you don't need to know anything about the others. Each cook can take a few, all at the same time.
- **C: one cook.** The end of a story depends on how it began. Three cooks working apart would write three different stories.

The question to ask is: can each part be done without waiting for the others? If yes, a team can help.

## Where the kitchen stops working

- **Each cook is an [agent](what-is-an-agent.md).** It has its own tools and its own [small desk](what-does-ai-remember.md).
- **They don't hear each other.** A cook only knows what is written in its order. A bad order gives a bad dish.
- **More cooks, more work.** Someone has to split, wait, check and join. A team uses more time and energy in total, even when it finishes sooner.
- **The taster can be wrong too.** It is often another AI, so a person should still try the important dishes.`,
    one: 'Start with one agent. Add more only when the work splits into separate jobs.',
  },
  'how-do-we-know-it-did-well': {
    strip:
      'Four numbered comic panels. 1: the robot made an invitation for Sunday, but you asked for Saturday. 2: the teacher uses a list and finds the wrong day. 3: ten tries, 6 are right. 4: after a change, 9 of 10 are right.',
    answer: 'Like a teacher: with a list of what "good" means, and more than one test.',
    alt: 'A teacher checks a party invitation with a list. The day is wrong, so it is fixed and tested again with ten examples.',
    explain: `You asked for an invitation for Saturday, and the robot wrote Sunday. The invitation looks lovely, so the mistake is easy to miss. That is why the teacher doesn't ask "Do I like it?" but goes through a list: right day? right time? right place?

One good invitation could be luck, because AI [doesn't always write the same](how-does-ai-write.md). So we ask for ten different ones: 6 of 10 are right. Then we change something, for example we explain the task better, and repeat the same test: 9 of 10. That is a good sign that the change helped. Without the test, we would only have a feeling.`,
    body: `## Your turn

You are the teacher. Read the answer in the white box, and check it with the list below it.

{{you-are-the-teacher | Task: explain rain to a six-year-old. Answer: Water goes up from the sea and makes clouds. When the clouds get heavy, water falls down. We call this precipitation. List: is it true? two sentences or fewer? no hard words?}}

### The answer

- **Is it true?** Yes.
- **Two sentences or fewer?** No, there are three.
- **No hard words?** No: "precipitation".

The answer is true and well written, so it is tempting to give it a star. But a six-year-old would stop at "precipitation". The list made you look at each thing separately, and it also shows how to fix it: take away the last sentence, and it passes all three checks.

## Where the teacher stops working

- **Write the list first.** If you write it after reading the answer, it is easy to forgive mistakes.
- **Different checks, different teachers.** A program can count sentences. A person can tell if it is kind. Another AI can help with many answers, but check that teacher too.
- **Use real tasks.** Include the difficult ones, and the ones that failed before.
- **A small difference can be luck.** From 8 to 9 of 10 proves very little. Try more examples before you decide.
- **A good grade is not a promise.** 9 of 10 on your list says nothing about what is not on your list.`,
    one: '"It looks good" is a feeling. A list and several tests tell you more.',
    src: 'The invitations and the grades are an invented example. In AI work this is called *evaluation*, or "evals".',
  },
  'create-your-own-agent': {
    strip:
      'Four numbered comic panels. 1: choose a small task, tidy my notes. 2: fill in the sheet with five answers. 3: give it to Claude or Codex, which asks before it moves anything. 4: try it with 3 notes, check, and fix the sheet.',
    answer: 'You explain the job in plain words. Claude or Codex writes the code.',
    alt: 'You choose a small task, fill in a sheet with five questions, give it to Claude or Codex, and try the result with something small.',
    explain: `Now it is your turn to be the boss of the robot. Start with a task that is small and a bit boring. "Plan world peace" is too big, and you could never tell if it is done. "Tidy my notes" is just right: you do it often, and you can see at once if it went well.

Then you write down five things about the task, and give them to Claude or Codex. The AI builds the agent. You decide what it may do, try it with a few notes, and correct your sheet when something is wrong. Your work is to explain and to check. The code is the AI's work.`,
    body: `## 1. Fill in the sheet

Think of explaining the task to a new helper on their first day. They are willing, but they don't know your things. This example is an agent that tidies notes.

{{agent-sheet | 1. The job: put each note in the right folder. 2. What it must know: my folders are Home, School and Ideas. 3. Its tools: read, name and move notes, only in this folder. 4. When it must ask me: before it moves anything; it never deletes. 5. How I check it: same number of notes as before, none is lost.}}

1. **The job** is the goal. Write what you want at the end, in one sentence. An [agent](what-is-an-agent.md) without a clear goal goes around in circles.
2. **What it must know** is what you put on [its desk](what-does-ai-remember.md). It can't guess the names of your folders.
3. **Its tools** are what it can touch. Give it only what the job needs. The less it can touch, the smaller a mistake is.
4. **When it must ask you** is a rule. AI can be [sure and wrong](why-does-ai-make-things-up.md) at the same time, so tell it to stop before anything that is hard to undo.
5. **How you check it** is [the teacher's list](how-do-we-know-it-did-well.md). Decide now what "well done" means, before you see the result.

## 2. Add a real lock

{{rule-or-lock | Two cookie jars. The first one has a note, please don't eat: it is a rule, and the robot can forget it. The second one has a padlock: it is a lock, and the robot can't open it alone.}}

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

\`\`\`text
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
\`\`\`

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
- **Keep secrets out.** Don't write passwords or bank details in the message.`,
    one: "You don't need to write code. You need to explain the job clearly, and check the result.",
  },
};
