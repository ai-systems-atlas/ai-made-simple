// Looks for broken things: a missing drawing, a link to nowhere, a game in the wrong place, a lesson that does not exist.
// The build runs it before and after, and stops if there is a problem. To run it alone: npm run check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, searchProblems, shareImage, titleProblems } from './search.js';

export const slug = title => title.toLowerCase().replace(/<.*?>|[^\p{L}\p{N}_\s-]/gu, '').trim().replace(/\s+/g, '-');

// The same letters, also in upper and lower case: a Mac forgives README.MD, a web server does not.
function exists(file) {
  const dir = path.dirname(file);
  return file === dir || (fs.existsSync(dir) && fs.readdirSync(dir).includes(path.basename(file)));
}
const list = (dir, end) => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith(end)) : [];
// Each language has the same pages, in its own folder. English is in the main one.
const PLACES = ['', 'es/'];
const isLocal = link => !/^(https?:|mailto:|data:)/.test(link);
const inside = (dir, file) => !path.relative(dir, file).startsWith('..');

// The Markdown files, the drawings and the games, before building.
export function checkSource(root) {
  const problems = [];
  const lessons = list(path.join(root, 'lessons'), '.md').map(f => f.slice(0, -3));
  const pages = PLACES.flatMap(place => [`${place}README.md`, ...lessons.map(l => `${place}lessons/${l}.md`)]);
  for (const page of pages) if (!exists(path.join(root, page))) problems.push(`${page} is missing`);
  for (const lang of LANGS) if (!exists(path.join(root, shareImage(lang)))) problems.push(`${shareImage(lang)} is missing: npm run share --prefix source`);
  if (problems.length) return problems;
  problems.push(...titleProblems(lessons));
  const text = Object.fromEntries(pages.map(p => [p, fs.readFileSync(path.join(root, p), 'utf8')]));
  const headings = page => [...text[page].matchAll(/^#+ (.+)$/gm)].map(m => slug(m[1]));

  for (const place of PLACES) {
    const listed = [...text[`${place}README.md`].matchAll(/\*\*\[.*?\]\(lessons\/([^)#]+)\.md\)/g)].map(m => m[1]);
    for (const l of lessons) if (!listed.includes(l)) problems.push(`${place}README.md: the list does not have lessons/${l}.md`);
  }

  for (const page of pages) {
    const links = [...text[page].matchAll(/\]\(([^)\s]+)\)/g), ...text[page].matchAll(/(?:src|srcset|href)="([^"]*)"/g)].map(m => m[1]);
    for (const link of new Set(links)) {
      if (!isLocal(link) || link === `${'../'.repeat(page.split('/').length + 1)}issues`) continue;
      const [to, anchor] = link.split('#');
      const file = to ? path.join(root, path.dirname(page), to) : path.join(root, page);
      if (!inside(root, file) || !exists(file)) { problems.push(`${page}: "${link}" does not exist`); continue; }
      const target = path.relative(root, file).split(path.sep).join('/');
      if (anchor && !(text[target] && headings(target).includes(anchor))) problems.push(`${page}: "${link}" goes to a heading that does not exist`);
    }
  }

  const games = path.join(root, 'site', 'games');
  for (const name of fs.readdirSync(games).filter(f => fs.statSync(path.join(games, f)).isDirectory())) {
    const page = `lessons/${name}.md`;
    if (!text[page]) { problems.push(`site/games/${name}: there is no ${page} for this game`); continue; }
    if (!exists(path.join(games, name, 'game.html'))) { problems.push(`site/games/${name}: game.html is missing`); continue; }
    const after = fs.readFileSync(path.join(games, name, 'game.html'), 'utf8').match(/data-after="([^"]*)"/)?.[1];
    const places = [...text[page].matchAll(/^## (.+)$/gm)].map(m => slug(m[1]));
    if (!places.includes(after)) problems.push(`site/games/${name}/game.html: the game goes after "${after}", but ${page} has no "## " heading like that. It has: ${places.join(', ')}`);
  }
  return problems;
}

// The finished pages. Everything they use must be inside the folder, so it can be moved or published alone.
export function checkSite(out) {
  const problems = [];
  const pages = PLACES.flatMap(place => [`${place}index.html`, ...list(path.join(out, place, 'lessons'), '.html').map(f => `${place}lessons/${f}`)]).filter(p => {
    if (exists(path.join(out, p))) return true;
    problems.push(`_site/${p} is missing`);
  });
  const text = Object.fromEntries(pages.map(p => [p, fs.readFileSync(path.join(out, p), 'utf8')]));
  const styles = Object.fromEntries(list(out, '.css').map(f => [f, fs.readFileSync(path.join(out, f), 'utf8')]));
  const look = (page, link) => {
    if (!isLocal(link)) return;
    const [to, anchor] = link.split('#');
    const file = to ? path.join(out, path.dirname(page), to) : path.join(out, page);
    if (!inside(out, file)) return problems.push(`_site/${page}: "${link}" is outside _site`);
    if (!exists(file)) return problems.push(`_site/${page}: "${link}" does not exist`);
    if (anchor && !text[path.relative(out, file).split(path.sep).join('/')]?.includes(` id="${anchor}"`)) problems.push(`_site/${page}: "${link}" goes to a place that does not exist`);
  };
  for (const page of pages) {
    for (const link of new Set([...text[page].matchAll(/ (?:src|srcset|href)="([^"]*)"/g)].map(m => m[1]))) if (!/^#[\w-]$/.test(link)) look(page, link);
    const ids = [...text[page].replace(/<svg[\s\S]*?<\/svg>/g, '').matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
    for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) problems.push(`_site/${page}: two things are called "${id}", so one of them will not work`);
    const sections = [...text[page].matchAll(/<section id="([^"]+)"(?: data-after="([^"]*)")?/g)];
    sections.forEach(([, , after], i) => { if (after && sections[i - 1]?.[1] !== after) problems.push(`_site/${page}: the game is not after "${after}"`); });
  }
  for (const [file, css] of Object.entries(styles)) for (const [, link] of css.matchAll(/url\(["']?([^"')]+)/g)) look(file, link);
  problems.push(...searchProblems(out, text));
  return problems;
}

export function stopIf(problems) {
  if (!problems.length) return;
  console.error(`${problems.length} ${problems.length === 1 ? 'problem' : 'problems'} found:\n${problems.map(p => `  ✗ ${p}`).join('\n')}`);
  process.exit(1);
}

if (process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const built = fs.existsSync(path.join(root, '_site'));
  stopIf([...checkSource(root), ...(built ? checkSite(path.join(root, '_site')) : [])]);
  console.log(`No problems in the lessons${built ? ' or in _site' : '. _site is not built yet: npm run build'}`);
}
