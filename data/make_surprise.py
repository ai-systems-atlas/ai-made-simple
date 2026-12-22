"""Makes the file for the surprise dial of lesson 4: what GPT-2 writes with more or less chance.

    python data/make_surprise.py      writes site/games/how-does-ai-write/surprise.js

The dial is called temperature. Each score is divided by it before a piece is chosen:
a low temperature makes the favorite even stronger, and a high one gives rare pieces a chance.
"""
import json
import re
from pathlib import Path

import numpy as np

import gpt2

FILE = Path(__file__).parent.parent / 'site/games/how-does-ai-write/surprise.js'
START = 'At the party, everyone ate a big'
DIAL = [0, .5, 1, 1.5, 2]
ENDINGS, LONGEST = 12, 14
# This page is also for children, so we leave out endings with these words, and names of real people or politics that appeared.
# We also leave out strange symbols.
NOT_HERE = r"blood|bod(y|ies)|corpse|dead|death|die|kill|gun|weapon|knife|murder|naked|nude|sex|breast|drug|beer|bomb|soldier|skull|hell|damn|god|shot|shoot|rape|penis|ass\b|whor|bitch|fuck|shit|prostitut|slave|nazi|terror|suicid|hang|wound|attack|bullet|girl|woman|boy\b" \
           r"|stein|nunes|norris|davis|jennifer|freeman|vote|immigra|snp|politic|president|trump|obama|clinton|stupid|sod\b|ale\b|\bbar\b|wine|drunk|alcohol|weight"


def chances(text, heat):
    p = gpt2.run(text)[0]
    if not heat:
        return (np.arange(len(p)) == p.argmax()).astype(float)
    p = p ** (1 / heat)
    return p / p.sum()


def ending(heat, seed):
    """Writes until a period, choosing each piece by chance."""
    luck, text = np.random.default_rng(seed), START
    for _ in range(LONGEST):
        added = gpt2.piece(int(np.searchsorted(np.cumsum(chances(text, heat)), luck.random())))
        text += added
        if '.' in added or '\n' in added:
            break
    return text[len(START):]


def endings(heat):
    found, seed = [], 0
    while len(found) < (ENDINGS if heat else 1):
        text = ending(heat, seed)
        seed += 1
        if re.fullmatch(r"[ -~]+", text) and not re.search(NOT_HERE, text, re.I):
            found.append(text)
    return found


def make():
    favorites = [w for w, _ in gpt2.next_pieces(START, 4)]
    rows = []
    for heat in DIAL:
        p = chances(START, heat)
        rows.append({'heat': heat, 'chance': [round(100 * float(p[gpt2.encode(w)[0]]), 2) for w in favorites], 'endings': endings(heat)})
    return {'start': START, 'words': favorites, 'dial': rows}


if __name__ == '__main__':
    data = make()
    FILE.write_text('// Real GPT-2 answers, made by data/make_surprise.py. heat is the temperature.\nconst SURPRISE = ' + json.dumps(data, indent=1) + ';\n', 'utf8')
    print(json.dumps(data, indent=1))
