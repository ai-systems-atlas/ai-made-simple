# Where the numbers come from

Some lessons show real numbers: pieces of words, percentages, a map. We didn't invent them. We asked GPT-2, a small language model released in 2019, and you can ask it again.

You don't need this to follow the lessons.

## See the answers

[results.txt](results.txt) has every number, the question behind it and the answer we got.

## Ask again

You need Python 3.11 or newer, and about 600 MB of space. The first time, it downloads the model. It doesn't need a graphics card.

```sh
pip install -r data/requirements.txt
python data/check_numbers.py
```

It compares each answer with the lesson, and ends with `WRONG` and an error if something is different.

## What is here

| File | What it does |
|---|---|
| [gpt2.py](gpt2.py) | Runs GPT-2 with only numpy, so you can read each step. |
| [check_numbers.py](check_numbers.py) | Asks the questions and compares. |
| [make_surprise.py](make_surprise.py) | Writes the endings for the surprise dial of lesson 4. |
| [results.txt](results.txt) | What it answered the last time. |

## The examples in Spanish

GPT-2 learned mostly from English text, so not every example works in Spanish. Each Spanish lesson says which kind it shows.

- **Lesson 3, tokens: real.** The pieces and numbers of the Spanish words come from the same tokenizer. You can cut them again in the game of that lesson, and `npm test --prefix site` checks them.
- **Lesson 4, writing: invented, except Australia.** The sentence of the drawing, the word game and the endings of the surprise dial were written by us. The dial does use the real formula. The answer about Australia is the real one, asked in English.
- **Lesson 5, embeddings: real.** The distances and the numbers were measured with the English words, and the page shows them translated.
- **Lesson 6, transformer: invented.** Spanish leaves out the word "it", so the lesson uses another sentence, and its 83% is an example. The 144 "lookers" of GPT-2 are real.
- **Lesson 7, making things up: real.** GPT-2 answered in English, and the page shows the answer translated.

## Good to know

- **The percentage is for a piece, not always for a word.** "Wagging" is two pieces, so we multiply the chance of each one.
- **The endings of the surprise dial are drawn by chance**, always with the same luck, so you get the same ones. We didn't pick the funny ones: we took the first twelve of each position. We only left out endings with words that are not for children, names of well-known people that we noticed, politics and strange symbols, and we cut them after 14 pieces.
- **We chose the examples.** We looked for sentences that explain the idea well. In the transformer lesson, we show 1 of 144 "lookers", the one that best links "it" to "cat" in that sentence.
- **The numbers are rounded.** Another computer can give a tiny difference after the last digit we show.
- **The model files** are the original GPT-2 small (124M) from OpenAI, in the copy that Hugging Face made for its library. The script checks their fingerprint after the download.
