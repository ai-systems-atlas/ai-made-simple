// The agent sheet as a form. The example message comes from the lesson above, so the text lives in one place.
{
const $ = id => document.getElementById(id);
const example = document.querySelector('main pre code').textContent.trim();
const [before, rest] = example.split(/\n\n(?=1\. )/);
const [points, ...after] = rest.split('\n\n');
const sheet = points.split(/\n(?=\d\. )/).map(p => p.replace(/\n\s+/g, ' ').match(/^\d\. (.+?): (.+)$/).slice(1));

$('sheet').innerHTML = sheet.map(([label], i) => `<label for="point${i}">${i + 1}. ${label}</label><textarea id="point${i}" rows="2"></textarea>`).join('');
const fields = sheet.map((_, i) => $('point' + i));
const oneLine = t => t.replace(/\s*\n\s*/g, ' ');
const update = () => {
  $('message').textContent = [oneLine(before), sheet.map(([label], i) => `${i + 1}. ${label}: ${oneLine(fields[i].value.trim()) || '...'}`).join('\n'), ...after.map(oneLine)].join('\n\n');
};
const reset = () => { sheet.forEach(([, text], i) => { fields[i].value = text; }); $('result').textContent = ''; update(); };

$('sheet').oninput = () => { $('result').textContent = ''; update(); };
$('reset').onclick = reset;
$('copy').onclick = async () => {
  const empty = fields.findIndex(f => !f.value.trim());
  if (empty >= 0) { $('result').textContent = `Point ${empty + 1} is empty. Write it first.`; fields[empty].focus(); return; }
  try {
    await navigator.clipboard.writeText($('message').textContent);
    $('result').textContent = 'Copied. Now paste it in Claude or Codex.';
  } catch {
    getSelection().selectAllChildren($('message'));
    $('result').textContent = 'The message is selected. Copy it with Ctrl+C, or Cmd+C on a Mac.';
  }
};
$('game').hidden = false;
reset();
}
