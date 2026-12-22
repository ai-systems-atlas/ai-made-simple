// Turns the README and the lessons into web pages, with a player for each drawing.
// The text always comes from the Markdown files, so there is nothing to copy by hand.
//   npm install && npm run build   ->   ../_site/index.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { checkSite, checkSource, slug as headingId, stopIf } from './check.js';

const REPO = 'https://github.com/ai-systems-atlas/ai-made-simple';

const site = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(site);
const out = path.join(root, '_site');
const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const LESSONS = fs.readdirSync(path.join(root, 'lessons')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const copy = (from, to) => fs.cpSync(from, path.join(out, to), { recursive: true });

// The light and dark drawings are the same except for their colors.
// Merge them into one, with a CSS variable for each pair of colors.
function mergeDrawing(name) {
  const hex = /#[0-9a-f]{3,8}\b/g;
  const light = read(root, 'assets', `${name}-light.svg`);
  const dark = read(root, 'assets', `${name}-dark.svg`).match(hex);
  const pairs = new Map();
  let i = 0;
  const svg = light.replace(hex, a => {
    const key = `${a},${dark[i++]}`;
    if (!pairs.has(key)) pairs.set(key, `--d${pairs.size}`);
    return `var(${pairs.get(key)})`;
  });
  if (i !== dark.length) throw Error(`${name}: the light and dark drawings are different`);
  const vars = [...pairs].map(([p, v]) => `${v}:light-dark(${p})`).join(';');
  return svg.replace('<svg ', `<svg style="${vars}" `);
}

const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const player = name => `<div class="player" id="player">
${mergeDrawing(name)}
<div class="controls" hidden>
<div class="row"><button id="back">${icon('M17 4L6 12L17 20Z')}Back</button>
<button id="play">${icon('M6 4H10V20H6ZM14 4H18V20H14Z')}<span>Pause</span></button>
<button id="next">Next${icon('M7 4L18 12L7 20Z')}</button></div>
<span id="count"></span>
<div class="row" role="group" aria-label="Speed"><button id="slow" aria-pressed="false">Slow</button><button id="normal" aria-pressed="true">Normal</button></div>
<p class="keys">You can also use the ← and → keys.</p>
<p class="sr" id="say" aria-live="polite"></p>
</div></div>`;

// One section for each heading.
const sections = html => `<section id="top">${html.replace(/<h2>(.*?)<\/h2>/g, (_, t) =>
  `</section><section id="${headingId(t)}"><h2>${t}</h2>`)}</section>`;

function write(file, { title, about, html, scripts = [], kind }) {
  const up = file.includes('/') ? '../' : '';
  html = html.replace(/href="([^"]+)"/g, (_, href) => {
    if (href === '../../issues') href = `${REPO}/issues`;
    // The data folder is not part of the site: link to it on GitHub.
    if (href.startsWith('../data/')) href = `${REPO}/tree/main/data`;
    if (!/^https?:/.test(href)) href = href.replace('README.md', 'index.html').replace(/\.md\b/, '.html');
    return `href="${href}"`;
  });
  for (const [, img] of html.matchAll(/(?:\.\.\/)?assets\/([\w-]+\.svg)/g)) copy(path.join(root, 'assets', img), `assets/${img}`);
  fs.writeFileSync(path.join(out, file), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="description" content="${about.replace(/"/g, '&quot;')}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="${up}style.css"></head><body class="${kind}">
<main>${html}</main>${[...scripts, 'zoom.js'].map(s => `\n<script src="${up}${s}"></script>`).join('')}
</body></html>
`);
}

function lesson(slug) {
  const md = read(root, 'lessons', `${slug}.md`);
  const scripts = ['player.js'];
  let nav = '';
  let html = marked.parse(md)
    // The first picture is the animated drawing: put the player in its place.
    .replace(/<picture>[\s\S]*?<\/picture>/, p => player(p.match(/assets\/([\w-]+)-light\.svg/)[1]))
    .replace(/<hr>\s*<p>([\s\S]*)<\/p>\s*$/, (_, links) => { nav = `<nav>${links.replaceAll(' · ', ' ')}</nav>`; return ''; });
  html = sections(html);

  // A game, if this lesson has one, goes right after the section it names.
  const dir = path.join(site, 'games', slug);
  if (fs.existsSync(dir)) {
    // {{name}} is a drawing or a piece of page: name.svg or name.html, from the folder of the game or from the shared ones.
    const game = read(dir, 'game.html').replace(/\{\{([\w-]+)\}\}/g, (_, name) => read([dir, path.dirname(dir)].flatMap(d => [path.join(d, `${name}.svg`), path.join(d, `${name}.html`)]).find(f => fs.existsSync(f)) ?? path.join(dir, `${name}.svg`)).trim());
    const end = html.indexOf('</section>', html.indexOf(`<section id="${game.match(/data-after="([\w-]+)"/)[1]}"`)) + '</section>'.length;
    html = html.slice(0, end) + game + html.slice(end);
    if (game.includes(' data-play')) { copy(path.join(site, 'games', 'play.js'), 'games/play.js'); scripts.push('games/play.js'); }
    for (const f of fs.readdirSync(dir).filter(f => !/\.(html|svg)$/.test(f))) copy(path.join(dir, f), `games/${slug}/${f}`);
    scripts.push(...fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort((a, b) => (a === 'game.js') - (b === 'game.js')).map(f => `games/${slug}/${f}`));
  }
  write(`lessons/${slug}.html`, { title: md.match(/^# (.+)/)[1], about: md.split('\n\n')[1], html: html + nav, scripts, kind: 'lesson' });
}

function home() {
  const md = read(root, 'README.md');
  // Each small drawing of the path also opens its lesson. The list below has the same links.
  const order = [...new Set([...md.matchAll(/\*\*\[.*?\]\(lessons\/([\w-]+)\.md\)/g)].map(m => m[1]))];
  const spots = order.map((slug, i) => {
    const r = Math.floor(i / 4), q = i % 4;
    const [x, y, w, h] = i < 12 ? [60 + (r % 2 ? 3 - q : q) * 292, 40 + r * 250, 200, 220] : [420, 730, 300, 320];
    return `<a class="spot" tabindex="-1" aria-hidden="true" href="lessons/${slug}.md" style="left:${x / 12}%;top:${y / 10.7}%;width:${w / 12}%;height:${h / 10.7}%"></a>`;
  }).join('');
  const html = sections(marked.parse(md)).replace(/<picture>(?:(?!<\/picture>)[\s\S])*path-light[\s\S]*?<\/picture>/, p => `<div class="map">${p}${spots}</div>`);
  write('index.html', { title: 'AI Made Simple', about: 'Complex concepts. Simple explanations.', html, kind: 'home' });
}

stopIf(checkSource(root));
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'lessons'), { recursive: true });
copy(path.join(site, 'style.css'), 'style.css');
copy(path.join(site, 'player.js'), 'player.js');
copy(path.join(site, 'zoom.js'), 'zoom.js');
copy(path.join(site, 'fonts'), 'fonts');
home();
LESSONS.forEach(lesson);
stopIf(checkSite(out));
console.log(`Built the home page and ${LESSONS.length} lessons in _site. No problems found`);
