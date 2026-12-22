"""Asks GPT-2 again for every number that the lessons show, and compares.

    python data/check_numbers.py            about 10 minutes, after the download
    python data/check_numbers.py --no-game  under 1 minute: skips the steps of the word game and the written endings
"""
import json
import re
import sys
from pathlib import Path

import numpy as np

import gpt2
import make_surprise

ROOT = Path(__file__).parent.parent
wrong = total = 0


def compare(what, shown, found):
    global wrong, total
    total += 1
    wrong += shown != found
    print(f'  {"ok   " if shown == found else "WRONG"} {what}: {found}' + ('' if shown == found else f'   (the lesson shows {shown})'))


def lesson(slug):
    print(f'\nlessons/{slug}.md')
    text = (ROOT / 'lessons' / f'{slug}.md').read_text('utf8')

    def says(words):
        """The lesson must still have these words, so a change in the text is noticed here."""
        global wrong, total
        total += 1
        if words not in text:
            wrong += 1
            print(f'  WRONG the lesson no longer says: {words}')
    return says


def chances(start, shown):
    found = {p.strip(): round(c) for p, c in gpt2.next_pieces(start, 10)}
    compare(f'after "{start}", in %', shown, {w: found.get(w) for w in shown})


says = lesson('what-is-a-token')
compare('pieces of "I like jellyfish"', ['I', ' like', ' jelly', 'fish'], gpt2.pieces('I like jellyfish'))
compare('their numbers', [40, 588, 27644, 11084], gpt2.encode('I like jellyfish'))
says('27644 and 11084')
for word, shown in {'cat': ['cat'], 'butterfly': ['butterfly'], 'snowman': ['snow', 'man'], 'hippopotamus': ['hipp', 'opot', 'amus'],
                    'starfish': ['star', 'fish'], 'catfish': ['cat', 'fish'], 'jellybean': ['jelly', 'bean']}.items():
    compare(f'"{word}" with a space before', shown, [p.strip() for p in gpt2.pieces(' ' + word)])
compare('"butterfly" without a space', ['but', 'ter', 'fly'], gpt2.pieces('butterfly'))
says('"but", "ter" and "fly"')
compare('size of the box of bricks, about 50,000', 50257, len(gpt2.VOCAB))

says = lesson('how-does-ai-write')
chances('I like peanut butter and', {'jelly': 52, 'chocolate': 3, 'cream': 3})
says('"Jelly" gets 52%, far more than "chocolate" with 3%')
chances('I like peanut butter and jelly', {'sandwiches': 14, ',': 14, '.': 13})
chances('I like peanut butter and jelly sandwiches', {'.': 24, ',': 21, 'and': 6})
chances('The capital of Australia is the city of', {'Sydney': 22, 'Melbourne': 8, 'Brisbane': 6, 'Perth': 5, 'Canberra': 4})
says('Sydney 22%, Melbourne 8%, Brisbane 6%, Perth 5%, Canberra 4%')

says = lesson('what-is-an-embedding')
compare('how many numbers in one address', 768, len(gpt2.address('cat')))
compare('the first numbers of "cat"', ['0.010', '0.037', '0.164', '-0.219'], [f'{n:.3f}' for n in gpt2.address('cat')[:4]])
says('0.010, 0.037, 0.164')
compare('closeness to "happy"', {'sad': '0.55', 'smile': '0.45', 'puppy': '0.33', 'cake': '0.31'},
        {w: f'{gpt2.closeness("happy", w):.2f}' for w in ('sad', 'smile', 'puppy', 'cake')})
says('sad 0.55, smile 0.45, puppy 0.33, cake 0.31')
# The map: 768 directions squeezed into two (multidimensional scaling). Turning the whole map changes nothing, so we compare distances.
WORDS = 'cat dog kitten puppy rabbit car truck bus train pizza bread cheese banana'.split()
DRAWN = {'cat': (-.47, .14), 'dog': (-.26, .12), 'puppy': (-.23, -.09), 'car': (.09, .45), 'truck': (.21, .26), 'bus': (.40, .32),
         'pizza': (.17, -.25), 'bread': (.39, -.37), 'cheese': (.10, -.46), 'banana': (.44, -.09)}
far = 1 - np.array([[gpt2.closeness(a, b) for b in WORDS] for a in WORDS])
n = len(WORDS)
center = np.eye(n) - 1 / n
values, vectors = np.linalg.eigh(-.5 * center @ far ** 2 @ center)
place = vectors[:, -2:] * np.sqrt(values[-2:])
for _ in range(500):
    now = np.linalg.norm(place[:, None] - place[None], axis=2) + 1e-9
    pull = -far / now
    np.fill_diagonal(pull, 0)
    np.fill_diagonal(pull, -pull.sum(1))
    place = pull @ place / n
spot = dict(zip(WORDS, place))
error = max(abs(np.hypot(*np.subtract(DRAWN[a], DRAWN[b])) - np.hypot(*(spot[a] - spot[b]))) for a in DRAWN for b in DRAWN)
compare('the words on the map are where GPT-2 puts them', True, bool(error < .02))

says = lesson('what-does-a-transformer-do')
sentence = 'The cat slept all day because it was tired'
words, looks = gpt2.pieces(sentence), gpt2.run(sentence)[1]
compare('how much "it" looks at "cat" in layer 5, head 4 (counting from 1), in %', 83, round(100 * float(looks[4, 3, words.index(' it'), words.index(' cat')])))
says('"Cat" gets 83% of its attention')
says('layer 5, head 4')
compare('how many lookers', 144, looks.shape[0] * looks.shape[1])

says = lesson('why-does-ai-make-things-up')
start = 'The first person to walk on Mars was'
compare('its favorite ending', start + ' a man named John Glenn.', gpt2.favorite_ending(start, 6))

print('\nsite/games/how-does-ai-write (the surprise dial)')
shown = json.loads(make_surprise.FILE.read_text('utf8').split('SURPRISE = ')[1].rstrip(';\n'))
compare('its favorite ending', shown['dial'][0]['endings'], make_surprise.endings(0))
for row in shown['dial']:
    p = make_surprise.chances(shown['start'], row['heat'])
    compare(f'the four chances with temperature {row["heat"]}, in %', row['chance'], [round(100 * float(p[gpt2.encode(w)[0]]), 2) for w in shown['words']])

if '--no-game' not in sys.argv:
    for row in shown['dial'][1:]:
        compare(f'the {len(row["endings"])} endings with temperature {row["heat"]}', True, row['endings'] == make_surprise.endings(row['heat']))
    print('\nsite/games/how-does-ai-write (the word game)')
    tree = json.loads(re.search(r'const TREE = (\{.*\});', (ROOT / 'site/games/how-does-ai-write/tree.js').read_text('utf8'))[1])
    checked, different = 0, []

    def word_chance(chances, text, word):
        """Some words, like "wagging", are two pieces: first " w" and then "agging". Both must happen."""
        first, *rest = gpt2.encode(word)
        chance = 100 * float(chances[first])
        for number in rest:
            text += gpt2.piece(first)
            chance *= float(gpt2.run(text)[0][number])
            first = number
        return chance

    def walk(node, text):
        global checked
        chances = gpt2.run(text)[0]
        checked += 1
        if any(abs(word_chance(chances, text, w) - c) > .02 for w, c in node['o']):
            different.append(text)
        for (word, _), after in zip(node['o'], node.get('c', [])):
            if after:
                walk(after, text + word)
    walk(tree, 'The cat sat on the')
    compare(f'steps with a different percentage, of {checked}', [], different)

print(f'\n{total - wrong} of {total} are the same.')
sys.exit(bool(wrong))
