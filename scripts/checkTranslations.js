/**
 * Contrôle de la version anglaise du site, à lancer après chaque modification de la documentation :
 *
 *   node scripts/checkTranslations.js [--fix]
 *
 * - chaque page française de docs/ a sa page anglaise, et l'inverse ;
 * - les deux ont les mêmes titres, et les titres anglais gardent les ancres françaises : les liens de
 *   l'application, du plugin et du forum marchent ainsi dans les deux langues (--fix ajoute celles qui manquent) ;
 * - les mêmes images, les mêmes liens et les mêmes blocs de composants ;
 * - les textes des composants (`t('…')`, `<Rich>`) sont tous dans i18n/en/code.json.
 */
const fs = require('fs');
const path = require('path');
const { createSlugger } = require('@docusaurus/utils');

const FIX = process.argv.includes('--fix');
const ROOT = path.join(__dirname, '..');
const FRENCH = path.join(ROOT, 'docs');
const ENGLISH = path.join(ROOT, 'i18n/en/docusaurus-plugin-content-docs/current');
const CHANGELOG = 'changelog/stable.md'; // titres de version identiques, liens vérifiés à la construction

const problems = [];
const report = (page, message) => problems.push(`${page} : ${message}`);
const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const pages = (dir) => fs.readdirSync(dir, { recursive: true })
  .map((file) => `${file}`.replace(/\\/g, '/')).filter((file) => /\.mdx?$/.test(file)).sort();

/** Titres hors blocs de code, avec leur ancre */
function headings(content) {
  const slugger = createSlugger();
  let isCode = false;
  return content.split('\n').flatMap((line, index) => {
    if (/^\s*```/.test(line)) isCode = !isCode;
    const match = !isCode && line.match(/^(#{2,6})\s+(.+?)\s*(?:\{#([^}]+)\})?\s*$/);
    if (!match) return [];
    const [, level, title, id] = match;
    const label = title.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '');
    return [{ index, level: level.length, title, isExplicit: !!id, id: id ?? slugger.slug(label) }];
  });
}

const all = (content, pattern) => [...content.matchAll(pattern)].map((match) => match[1]).sort();
const difference = (a, b) => {
  const rest = [...b];
  return a.filter((item) => {
    const i = rest.indexOf(item);
    if (i >= 0) rest.splice(i, 1);
    return i < 0;
  });
};
const compare = (page, name, french, english) => {
  const missing = difference(french, english);
  const added = difference(english, french);
  if (missing.length) report(page, `${name} absents en anglais : ${missing.join(', ')}`);
  if (added.length) report(page, `${name} seulement en anglais : ${added.join(', ')}`);
};

const frenchPages = pages(FRENCH);
const englishPages = pages(ENGLISH);
compare('docs', 'pages', frenchPages, englishPages);

for (const page of frenchPages.filter((file) => englishPages.includes(file))) {
  const french = read(path.join(FRENCH, page));
  const file = path.join(ENGLISH, page);
  const english = read(file);
  const lines = english.split('\n');
  const [fr, en] = [headings(french), headings(english)];
  if (page === CHANGELOG) {
    const version = ({ title }) => title.replace(/ - App(li)?$/, '');
    compare(page, 'versions', fr.map(version), en.map(version));
    continue;
  }
  if (fr.length !== en.length || fr.some(({ level }, i) => level !== en[i].level)) {
    report(page, `titres différents (${fr.length} en français, ${en.length} en anglais)`);
  } else {
    fr.forEach(({ id, title }, i) => {
      if (en[i].id === id) return;
      if (en[i].isExplicit || !FIX) return report(page, `« ${en[i].title} » doit avoir l'ancre {#${id}} de « ${title} »`);
      lines[en[i].index] = `${'#'.repeat(en[i].level)} ${en[i].title} {#${id}}`;
    });
    if (lines.join('\n') !== english) fs.writeFileSync(file, lines.join('\n'));
  }
  const images = /(?:src="|\]\()(\/img\/[^")]+)/g;
  const links = /(?:\bto="|\]\()((?!\/img\/|https?:\/\/|mailto:)[^")\s]+)/g; // liens internes
  const tags = /<([A-Z]\w+)/g;
  compare(page, 'images', all(french, images), all(english, images));
  compare(page, 'liens', all(french, links), all(english, links));
  const code = /```[\s\S]*?```|`[^`\n]*`/g;
  compare(page, 'composants', all(french.replace(code, ''), tags), all(english.replace(code, ''), tags));
  compare(page, 'identifiants', all(french, /<Option[^>]*\bid="([^"]+)"/g), all(english, /<Option[^>]*\bid="([^"]+)"/g));
  const id = (content) => content.match(/^---[\s\S]*?\nid: *(\S+)[\s\S]*?\n---/)?.[1];
  if (id(french) !== id(english)) report(page, `id: ${id(french)} attendu dans l'en-tête`);
}

// textes des composants
const code = JSON.parse(read(path.join(ROOT, 'i18n/en/code.json')));
const source = fs.readdirSync(path.join(ROOT, 'src'), { recursive: true })
  .map((file) => path.join(ROOT, 'src', `${file}`)).filter((file) => /\.jsx?$/.test(file)).map(read).join('\n');
const used = [
  ...source.matchAll(/\bt\(\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1/g),
].map((match) => match[2].replace(/\\(['"`])/g, '$1'));
for (const [, message] of source.matchAll(/<Rich[^>]*>([^<{]+)<\/Rich>/g)) used.push(message.replace(/\s+/g, ' ').trim());
for (const message of new Set(used)) {
  if (!message.includes('${') && !code[message]) report('code.json', `texte sans traduction : ${message}`);
}
for (const [key, { message }] of Object.entries(code)) {
  if (!message) report('code.json', `traduction vide : ${key}`);
  // les clés de Docusaurus (theme.…) et les textes passés par une variable sont cherchés dans tout le code
  if (!key.startsWith('theme.') && !source.includes(key) && !source.includes(key.replace(/'/g, "\\'"))) {
    report('code.json', `texte plus utilisé : ${key}`);
  }
}

console.log(problems.length ? problems.join('\n') : `Traduction à jour : ${frenchPages.length} pages.`);
process.exitCode = problems.length ? 1 : 0;
