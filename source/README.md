# How this repo is made

The README, the lessons and the drawings are written by the programs in this folder. To change one of them, change it here and generate again. If you edit the generated file, the next run overwrites it.

You need [Node.js](https://nodejs.org) 22 or newer. Run everything from the main folder of the repo.

## Set up, once

```sh
npm ci --prefix source
npm ci --prefix site
```

## Generate, check and test

```sh
npm run generate --prefix source   # text and drawings: README.md, lessons/, es/, assets/, site/games/*.svg
npm run build --prefix site        # the web pages, in _site/. It stops if a link or a drawing is missing
npm test --prefix site             # breaks copies of the site on purpose, to see that the check notices
npm start --prefix site            # opens the site at http://127.0.0.1:4173, only for this computer. Ctrl+C stops it
```

If the cover changes, make the pictures for sharing again. This one uses the browser of the tests, below.

```sh
npm run share --prefix source      # assets/share.png and assets/es/share.png, for LinkedIn, WhatsApp and others
```

`generate` only writes the files that changed. If you didn't change anything, it says `0 files written`.

To try the games in a real browser, download it once and run the tests after a build. They take several minutes.

```sh
npx --prefix source playwright install chromium
npm test --prefix source
```

`npm run test:en --prefix source` and `npm run test:es --prefix source` test only one language. To test less, choose one program of `source/test/`, and add the language (English if you don't write it) and a part of the name of a lesson: `node source/test/games.js es machine`.

| Program | What it tests |
|---|---|
| `pages.js` | every page: links, drawings, the player, and that nothing overflows. In Spanish, also that no English was left |
| `zoom.js` | the larger view of the drawings, on a phone |
| `hands.js` | dragging with a mouse and with a finger, and playing only with the keyboard |
| `desk-game.js` | the whole game of lesson 8 |
| `games.js` | the other games: win, lose, fix it, begin again; computer and phone, light and dark, less movement |

The words that the tests look for are in `source/test/words.js`, one table for each language.

## Where to change things

| To change | Edit |
|---|---|
| The text of a lesson | [text/lessons.js](text/lessons.js) |
| The text of the home page | [text/home.js](text/home.js) |
| The order of the lessons, the links | [text/pages.js](text/pages.js) |
| What a screen reader says at each step | [text/screen-reader.js](text/screen-reader.js) |
| The Spanish version: the home page, the lessons and the words of the drawings | [text/es/](text/es/). `generate` warns if the English text changed later |
| The words of a game in each language | `site/games/<lesson>/words.js` |
| The drawings of a lesson | `drawings/lessons-1.js` to `lessons-5.js` |
| The cover, the path of the home page | [drawings/cover.js](drawings/cover.js), [drawings/path.js](drawings/path.js) |
| The picture for sharing the site | [share.js](share.js) |
| The title of each page in search results, the public address of the site | `site/search.js`, by hand |
| The drawings of the games | [drawings/games.js](drawings/games.js) |
| The robot, the crayon lines, the colors | [drawings/crayon.js](drawings/crayon.js), [drawings/scene.js](drawings/scene.js) |
| How a game works | `site/games/<lesson>/`, by hand: it is not generated |
| The style of the web pages | `site/style.css`, by hand |
| The numbers of GPT-2 | [data/](../data/README.md) |

If you change a number that comes from GPT-2, or the sentence around it, change `data/check_numbers.py` too and run it.

## Good to know

- **The crayon lines shake by chance, but always the same way.** Each drawing starts from a number in [generate.js](generate.js). If you change a drawing, some of its lines will shake differently. The other drawings stay the same.
- **Some drawings carry a content credential**, a signed note that says the file came from Claude. `generate` ignores it when it compares. A drawing that changes is written without it.

## Licenses

- **Text and drawings**, also the ones inside `source/` and `site/games/`: CC BY 4.0, in [LICENSE](../LICENSE).
- **Code** in `source/`, `site/` and `data/`: MIT, in [LICENSE-CODE](../LICENSE-CODE).
- **What other people made** keeps its own license, in the table below.

## What it uses

| What | For | License |
|---|---|---|
| [Rough.js](https://roughjs.com) 4.6.6 | the crayon lines | MIT |
| [opentype.js](https://opentype.js.org) 2.0.2 | the letters inside the drawings | MIT |
| [marked](https://marked.js.org) 18.4.4 | from Markdown to web pages | MIT |
| [Playwright](https://playwright.dev) 1.63.0 | the tests in a browser | Apache 2.0 |
| [Patrick Hand](https://fontsource.org/fonts/patrick-hand) | the handwriting | [SIL Open Font License 1.1](../site/fonts/patrick-hand-LICENSE.txt) |
| [Chewy](https://fontsource.org/fonts/chewy) | the titles | [Apache 2.0](../site/fonts/chewy-LICENSE.txt) |
| GPT-2's list of pieces, from OpenAI | the game of lesson 3 | [Its license](../site/games/what-is-a-token/LICENSE.txt) |

The programs are downloaded by `npm`, and are not copied in this repo. The two fonts and the list of pieces are copied, with their licenses.
