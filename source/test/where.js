// The built site, and a folder for the pictures of each page (git ignores it).
const path = require('path');
const { pathToFileURL } = require('url');

const FOLDER = path.join(__dirname, '..', '..', '_site') + path.sep;
module.exports = { FOLDER, SITE: pathToFileURL(FOLDER).href, PICTURES: path.join(__dirname, 'pictures') + path.sep };
