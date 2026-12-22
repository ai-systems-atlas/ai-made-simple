"""GPT-2 small (124M), written with only numpy, so every step can be read.

It can cut text into pieces, give a score to the next piece, and show what each piece looks at.
The model files (about 550 MB) are downloaded once to data/model/.
"""
import collections
import hashlib
import json
import pickle
import re
import struct
import urllib.request
from pathlib import Path

import numpy as np

MODEL = Path(__file__).parent / 'model'
# The first public home of these files in the Hugging Face library. The fingerprint (SHA-256) shows that nothing changed.
SOURCE = 'https://s3.amazonaws.com/models.huggingface.co/bert/'
FILES = {
    'gpt2-vocab.json': '196139668be63f3b5d6574427317ae82f612a97c5d1cdaf36ed2256dbf636783',
    'gpt2-merges.txt': '1ce1664773c50f3e0cc8842619a93edc4624525b728b188a9e0be33b7726adc5',
    'gpt2-pytorch_model.bin': '7c5d3f4b8b76583b422fcb9189ad6c89d5d97a094541ce8932dce3ecabde1421',
}
LAYERS, HEADS, SIZE = 12, 12, 768


def fingerprint(file):
    with open(file, 'rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()


def download():
    MODEL.mkdir(exist_ok=True)
    for name, expected in FILES.items():
        file = MODEL / name
        if not file.exists():
            print(f'Downloading {name} ...', flush=True)
            part = file.with_suffix('.part')
            urllib.request.urlretrieve(SOURCE + name, part)
            part.rename(file)
        if fingerprint(file) != expected:
            raise SystemExit(f'{file} is not the expected file. Delete it and try again.')


class Weights(pickle.Unpickler):
    """Reads the old PyTorch format, and refuses anything that is not a table of numbers."""

    def find_class(self, module, name):
        if (module, name) == ('collections', 'OrderedDict'):
            return collections.OrderedDict
        if (module, name) == ('torch._utils', '_rebuild_tensor_v2'):
            return lambda storage, offset, shape, *rest: (storage, offset, shape)
        if (module, name) == ('torch', 'FloatStorage'):
            return name
        raise pickle.UnpicklingError(f'{module}.{name} is not expected here')

    def persistent_load(self, storage):
        return storage[2]


def load_weights():
    with open(MODEL / 'gpt2-pytorch_model.bin', 'rb') as f:
        for _ in range(3):  # version numbers
            Weights(f).load()
        tables, order, numbers = Weights(f).load(), Weights(f).load(), {}
        for key in order:
            count = struct.unpack('<q', f.read(8))[0]
            numbers[key] = np.frombuffer(f.read(4 * count), np.float32)
    return {name: numbers[key][offset:offset + int(np.prod(shape))].reshape(shape) for name, (key, offset, shape) in tables.items()}


download()
W = load_weights()

# --- Pieces (tokens) ---
VOCAB = json.loads((MODEL / 'gpt2-vocab.json').read_text('utf8'))
NAMES = {number: piece for piece, number in VOCAB.items()}
MERGES = {tuple(line.split()): i for i, line in enumerate((MODEL / 'gpt2-merges.txt').read_text('utf8').split('\n')[1:]) if line}
# GPT-2 writes each byte as one visible character.
_visible = [*range(33, 127), *range(161, 173), *range(174, 256)]
CHAR = {b: chr(b) for b in _visible} | {b: chr(256 + i) for i, b in enumerate(b for b in range(256) if b not in _visible)}
BYTE = {c: b for b, c in CHAR.items()}


def encode(text):
    """Text -> the numbers of its pieces."""
    numbers = []
    for word in re.findall(r"'s|'t|'re|'ve|'m|'ll|'d| ?[^\W\d_]+| ?\d+| ?(?:[^\s\w]|_)+|\s+(?!\S)|\s+", text):
        parts = [CHAR[b] for b in word.encode()]
        while len(parts) > 1:
            pair = min(zip(parts, parts[1:]), key=lambda p: MERGES.get(p, 1e9))
            if pair not in MERGES:
                break
            glued, i = [], 0
            while i < len(parts):
                both = tuple(parts[i:i + 2]) == pair
                glued.append(parts[i] + parts[i + 1] if both else parts[i])
                i += 2 if both else 1
            parts = glued
        numbers += [VOCAB[p] for p in parts]
    return numbers


def piece(number):
    return bytes(BYTE[c] for c in NAMES[number]).decode('utf8', 'replace')


def pieces(text):
    return [piece(n) for n in encode(text)]


# --- The model ---
def _softmax(x):
    e = np.exp(x - x.max(-1, keepdims=True))
    return e / e.sum(-1, keepdims=True)


def _norm(x, name):
    return (x - x.mean(-1, keepdims=True)) / np.sqrt(x.var(-1, keepdims=True) + 1e-5) * W[name + '.weight'] + W[name + '.bias']


def _dials(x, name):
    return x @ W[name + '.weight'] + W[name + '.bias']


def _gelu(x):
    return .5 * x * (1 + np.tanh(np.sqrt(2 / np.pi) * (x + .044715 * x ** 3)))


def run(text):
    """Returns the chance of every possible next piece, and the attention: [layer, head, from, to]."""
    numbers = encode(text)
    n = len(numbers)
    x = W['wte.weight'][numbers] + W['wpe.weight'][:n]  # what each piece is + where it is
    future = np.triu(np.full((n, n), -1e10, np.float32), 1)  # a piece cannot see the next ones
    attention = []
    for layer in range(LAYERS):
        h = f'h.{layer}.'
        q, k, v = (part.reshape(n, HEADS, -1).transpose(1, 0, 2) for part in np.split(_dials(_norm(x, h + 'ln_1'), h + 'attn.c_attn'), 3, -1))
        look = _softmax(q @ k.transpose(0, 2, 1) / np.sqrt(SIZE // HEADS) + future)
        attention.append(look)
        x = x + _dials((look @ v).transpose(1, 0, 2).reshape(n, SIZE), h + 'attn.c_proj')
        x = x + _dials(_gelu(_dials(_norm(x, h + 'ln_2'), h + 'mlp.c_fc')), h + 'mlp.c_proj')
    scores = _norm(x[-1], 'ln_f') @ W['wte.weight'].T
    return _softmax(scores.astype(np.float64)), np.array(attention)


def next_pieces(text, count=5):
    """The favorite next pieces, with their chance in %."""
    chances = run(text)[0]
    return [(piece(int(i)), 100 * float(chances[i])) for i in np.argsort(-chances)[:count]]


def favorite_ending(text, count):
    """Adds the favorite piece again and again."""
    for _ in range(count):
        text += next_pieces(text, 1)[0][0]
    return text


def address(word):
    """The embedding of a word in the middle of a sentence. It must be one piece."""
    number, = encode(' ' + word)
    return W['wte.weight'][number]


def closeness(a, b):
    """1.00 means the same direction."""
    a, b = address(a), address(b)
    return float(a @ b / np.linalg.norm(a) / np.linalg.norm(b))
