// Where everything goes. All paths start at this folder, so the commands work from anywhere.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const LESSONS = path.join(ROOT, 'lessons');
const GAMES = path.join(ROOT, 'site', 'games');

// Some drawings carry a content credential (C2PA): a signed note, added when the file was delivered,
// that says it was made with Claude. It is not part of the drawing, so it doesn't count as a change.
const drawingOnly = text =>
  text.replace(/ xmlns:c2pa="[^"]*"/, '').replace(/<metadata><c2pa:manifest>[^<]*<\/c2pa:manifest><\/metadata>/, '');

const count = { same: 0, changed: 0 };
// Writes a file only when it is different from the one that is already there.
function write(file, text) {
  const same = fs.existsSync(file) && drawingOnly(fs.readFileSync(file, 'utf8')) === text;
  count[same ? 'same' : 'changed']++;
  if (same) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  console.log('wrote', path.relative(ROOT, file));
}

module.exports = { ROOT, ASSETS, LESSONS, GAMES, write, drawingOnly, count };
