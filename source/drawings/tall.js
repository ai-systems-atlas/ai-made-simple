// The same comic in one column, for phones: only the place of each panel changes.
const PLACES = ['4 4', '610 4', '4 598', '610 598'];

module.exports = (name, svg) => {
  let n = 0;
  const tall = svg
    .replace(/<g transform="translate\((\d+ \d+)\)">(?=<rect x="0" y="0" width="586")/g, (_, place) => {
      if (PLACES[n] !== place) throw Error(`${name}: panel ${n + 1} is in ${place}`);
      return `<g transform="translate(4 ${4 + 594 * n++})">`;
    })
    .replace('width="1200" height="1176" viewBox="0 0 1200 1176"', 'width="594" height="2364" viewBox="0 0 594 2364"')
    .replace('<rect width="1200" height="1176" rx="26"/>', '<rect width="594" height="2364" rx="26"/>');
  if (n !== 4 || /1176/.test(tall.slice(0, 3000))) throw Error(`${name}: a comic has four panels in 1200 x 1176`);
  return tall;
};
