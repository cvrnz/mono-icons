// Builds the SVG icons and the two icon theme files from src/.
//
//   node build.mjs
//
// Writes icons/filled/, icons/tinted/, themes/facet.json,
// themes/facet-tinted.json and preview.svg. All of them are generated:
// change src/icons.mjs and rebuild instead of editing them.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { darkInk, darkInkOn, defaultFile, files, folders } from './src/icons.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const letters = JSON.parse(readFileSync(join(root, 'src/letters.json'), 'utf8'));

const RADIUS = 6;
const FOLDER_CLOSED = 'M1.5 6.5A2.5 2.5 0 0 1 4 4h5a2 2 0 0 1 1.4.6L12.2 6.4H20A2.5 2.5 0 0 1 22.5 8.9v9.6A2.5 2.5 0 0 1 20 21H4a2.5 2.5 0 0 1-2.5-2.5z';
const FOLDER_BACK = 'M1.5 6.5A2.5 2.5 0 0 1 4 4h5a2 2 0 0 1 1.4.6L12.2 6.4H19A2.5 2.5 0 0 1 21.5 8.9V10H4.6a2 2 0 0 0-1.9 1.4L1.5 16z';
const FOLDER_FRONT = 'M4.6 10h17.2a1.2 1.2 0 0 1 1.15 1.55l-2.2 7.6A2.6 2.6 0 0 1 18.25 21H4a2.5 2.5 0 0 1-2.5-2.5v-.4l1.6-6.9A1.7 1.7 0 0 1 4.6 10z';
const VARIANTS = ['filled', 'tinted'];

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${body}</svg>\n`;
const stroke = (d, color, width, transform = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${transform ? ` transform="${transform}"` : ''}/>`;

function fileBody(icon, variant) {
  const tinted = variant === 'tinted';
  const ink = tinted ? icon.color : darkInkOn.includes(icon.color) ? darkInk : '#FFFFFF';
  let body = tinted
    ? `<rect x="1" y="1" width="22" height="22" rx="${RADIUS}" fill="${icon.color}" fill-opacity="0.16"/>` +
      `<rect x="1.5" y="1.5" width="21" height="21" rx="${RADIUS - 0.5}" fill="none" stroke="${icon.color}"/>`
    : `<rect x="1" y="1" width="22" height="22" rx="${RADIUS}" fill="${icon.color}"/>`;
  if (icon.label) {
    const d = letters[icon.label];
    if (!d) throw new Error(`No outline for label "${icon.label}": add it to src/labels.json and run tools/letters.py`);
    body += `<path d="${d}" fill="${ink}"/>`;
  } else {
    body += stroke(icon.glyph, ink, 1.9);
  }
  return body;
}

function folderBody(icon, variant, open) {
  const tinted = variant === 'tinted';
  const ink = tinted ? icon.color : darkInkOn.includes(icon.color) ? darkInk : '#FFFFFF';
  const fillOpacity = tinted ? ' fill-opacity="0.2"' : '';
  const ring = tinted ? ` stroke="${icon.color}" stroke-width="1.1" stroke-linejoin="round"` : '';
  let body = '';
  if (open) {
    body += `<path d="${FOLDER_BACK}" fill="${icon.color}" fill-opacity="${tinted ? 0.1 : 0.55}"/>`;
    body += `<path d="${FOLDER_FRONT}" fill="${icon.color}"${fillOpacity}${ring}/>`;
  } else {
    body += `<path d="${FOLDER_CLOSED}" fill="${icon.color}"${fillOpacity}${ring}/>`;
  }
  if (icon.glyph) {
    const t = open ? 'translate(12 15.5) scale(0.52) translate(-12 -12)' : 'translate(12 13.5) scale(0.56) translate(-12 -12)';
    body += stroke(icon.glyph, ink, 3.2, t);
  }
  return body;
}

function theme(variant) {
  const t = {
    iconDefinitions: {},
    file: `_file_${defaultFile}`,
    folder: '_folder_default',
    folderExpanded: '_folder_default_open',
    rootFolder: '_folder_default',
    rootFolderExpanded: '_folder_default_open',
    fileExtensions: {},
    fileNames: {},
    languageIds: {},
    folderNames: {},
    folderNamesExpanded: {},
    hidesExplorerArrows: false,
  };
  const claim = (map, key, id, owner) => {
    if (map[key] && map[key] !== id) throw new Error(`"${key}" is mapped twice (${map[key]} and ${id}, in ${owner})`);
    map[key] = id;
  };
  for (const [name, icon] of Object.entries(files)) {
    const id = `_file_${name}`;
    t.iconDefinitions[id] = { iconPath: `../icons/${variant}/${name}.svg` };
    for (const e of icon.ext ?? []) claim(t.fileExtensions, e, id, name);
    for (const n of icon.names ?? []) claim(t.fileNames, n, id, name);
    for (const l of icon.langs ?? []) claim(t.languageIds, l, id, name);
  }
  for (const [name, icon] of Object.entries(folders)) {
    const id = `_folder_${name}`;
    t.iconDefinitions[id] = { iconPath: `../icons/${variant}/folder-${name}.svg` };
    t.iconDefinitions[`${id}_open`] = { iconPath: `../icons/${variant}/folder-${name}-open.svg` };
    for (const n of icon.names) {
      claim(t.folderNames, n, id, name);
      claim(t.folderNamesExpanded, n, `${id}_open`, name);
    }
  }
  return t;
}

// A sheet of every icon in both variants, for the README.
function preview() {
  const cell = 40, size = 24, pad = 32, gap = 28;
  const fileIds = Object.keys(files);
  const folderIds = Object.keys(folders);
  const cols = 16;
  const rowsFor = (n) => Math.ceil(n / cols);
  let y = pad;
  let out = '';
  for (const variant of VARIANTS) {
    const items = [
      ...fileIds.map((n) => fileBody(files[n], variant)),
      ...folderIds.flatMap((n) => [folderBody(folders[n], variant, false), folderBody(folders[n], variant, true)]),
    ];
    items.forEach((body, i) => {
      const x = pad + (i % cols) * cell;
      const yy = y + Math.floor(i / cols) * cell;
      out += `<g transform="translate(${x} ${yy})">${body}</g>`;
    });
    y += rowsFor(items.length) * cell + gap;
  }
  const w = pad * 2 + cols * cell - (cell - size);
  const h = y - gap + pad - (cell - size);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" rx="16" fill="#15171C"/>${out}</svg>\n`;
}

rmSync(join(root, 'icons'), { recursive: true, force: true });
for (const variant of VARIANTS) {
  const dir = join(root, 'icons', variant);
  mkdirSync(dir, { recursive: true });
  for (const [name, icon] of Object.entries(files)) writeFileSync(join(dir, `${name}.svg`), svg(fileBody(icon, variant)));
  for (const [name, icon] of Object.entries(folders)) {
    writeFileSync(join(dir, `folder-${name}.svg`), svg(folderBody(icon, variant, false)));
    writeFileSync(join(dir, `folder-${name}-open.svg`), svg(folderBody(icon, variant, true)));
  }
}
mkdirSync(join(root, 'themes'), { recursive: true });
writeFileSync(join(root, 'themes/facet.json'), JSON.stringify(theme('filled'), null, 2) + '\n');
writeFileSync(join(root, 'themes/facet-tinted.json'), JSON.stringify(theme('tinted'), null, 2) + '\n');
writeFileSync(join(root, 'preview.svg'), preview());

const count = Object.keys(files).length + Object.keys(folders).length * 2;
console.log(`built ${count} icons x ${VARIANTS.length} variants`);
