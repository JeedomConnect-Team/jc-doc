#!/usr/bin/env node
/*
 * Génère la partie automatique de la rubrique Widgets, en français et en anglais :
 *   - docs/documentation/widgets/types/<type>.md : une fiche par type de widget
 *     (en anglais : i18n/en/docusaurus-plugin-content-docs/current/documentation/widgets/types/<type>.md)
 *   - src/data/widgets.json et widgets.en.json : le catalogue et le menu de gauche (sidebars.js)
 * à partir du widgetsConfig.json de l'application / du plugin et des textes de scripts/widgetTexts.js
 * (widgetTexts.en.js en anglais). En anglais, les textes de widgetsConfig.json sont ceux de l'application
 * (assets/i18n/en.json, à côté de assets/config).
 *
 * Usage :
 *   node scripts/generateWidgetDocs.js [chemin/widgetsConfig.json]
 *
 * Par défaut, lit ../JeeConnect/assets/config/widgetsConfig.json (même contenu que
 * core/config/widgetsConfig.json du plugin).
 *
 * Dans une fiche, seules les zones entre les marqueurs AUTO sont réécrites : HEADER en haut (à quoi sert le
 * widget, captures, gestes), CONFIG en bas (options et variables). Ce qui est rédigé à la main entre les deux
 * est conservé (à traduire dans la fiche anglaise). Les champs title, sidebar_label, hide_title et description de l'en-tête sont aussi régénérés.
 *
 * Nouveau type de widget : ajouter ses textes et sa famille dans widgetTexts.js et widgetTexts.en.js, puis
 *   - son icône, static/img/widgets/<type>.svg, dessinée par le dépôt de l'application :
 *       python scripts/generateTypeIcons.py . ../jc-doc/static/img/widgets widgets
 *   - ses captures, static/img/widgets/shots/<type>-<vue>.webp, dimensions dans src/data/widgetShots.json
 */
const fs = require('fs');
const path = require('path');
const french = require('./widgetTexts');
const english = require('./widgetTexts.en');

const { CONTENT } = french;

const ROOT = path.resolve(__dirname, '..');
const configPath = path.resolve(process.argv[2] || path.join(ROOT, '../JeeConnect/assets/config/widgetsConfig.json'));
const iconDir = path.join(ROOT, 'static/img/widgets');

// Options expliquées une seule fois, dans la page « Réglages communs »
const COMMON_OPTIONS = ['name', 'nameDisplayed', 'subtitle', 'image', 'statusImages', 'display', 'moreWidgets',
  'hideControlDevice', 'allowOnUnlock'];

const COMMANDS = ['cmd', 'cmdList', 'scenario'];

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));

// Chaque langue : où écrire, les textes, et les mots de la fiche
const LANGUAGES = {
  fr: {
    outDir: 'docs/documentation/widgets/types',
    catalog: 'src/data/widgets.json',
    families: Object.fromEntries(french.FAMILIES.map(({ id, label }) => [id, label])),
    texts: french,
    tr: (text) => text,
    categories: {
      string: 'Texte',
      stringList: 'Liste de choix',
      cmd: 'Commande',
      cmdList: 'Liste de commandes',
      img: 'Image',
      ifImgs: 'Images sous conditions',
      binary: 'Case à cocher',
      widgets: 'Liste de widgets',
      security: 'Sécurité',
      scenario: 'Scénario',
      color: 'Couleur',
      calendar: "Liste d'agendas",
    },
    subtypes: { binary: 'binaire', numeric: 'numérique', string: 'texte', other: '', slider: 'curseur', message: 'message', select: 'liste', color: 'couleur' },
    typeOrder: (label, type, subtype) => [label, type, subtype],
    words: {
      byDefault: ' (par défaut)',
      choices: 'Choix : ',
      accepted: 'Widgets acceptés : ',
      commands: 'Commandes',
      forecast: 'Prévisions des quatre prochains jours',
      settings: 'Réglages',
      common: (names, only) => `${only ? 'Comme' : 'Et comme'} pour tous les widgets : ${names}. Voir les [réglages communs](../reglages.md).`,
      variables: "À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).",
      variablesHead: '| Variable | Valeur |',
    },
  },
  en: {
    outDir: 'i18n/en/docusaurus-plugin-content-docs/current/documentation/widgets/types',
    catalog: 'src/data/widgets.en.json',
    families: english.FAMILIES,
    texts: english,
    tr: (text) => {
      if (!text) return text;
      const found = appTexts[text] ?? appTexts[text.trim()];
      if (!found) missing.add(text);
      return found || text;
    },
    categories: {
      string: 'Text',
      stringList: 'List of choices',
      cmd: 'command',
      cmdList: 'List of commands',
      img: 'Picture',
      ifImgs: 'Pictures under conditions',
      binary: 'Checkbox',
      widgets: 'List of widgets',
      security: 'Security',
      scenario: 'Scenario',
      color: 'Color',
      calendar: 'List of calendars',
    },
    subtypes: { binary: 'binary', numeric: 'numeric', string: 'text', other: '', slider: 'slider', message: 'message', select: 'list', color: 'color' },
    typeOrder: (label, type, subtype) => [subtype, type, label],
    words: {
      byDefault: ' (default)',
      choices: 'Choices: ',
      accepted: 'Accepted widgets: ',
      commands: 'Commands {#commandes}',
      forecast: 'Forecast for the next four days',
      settings: 'Settings {#réglages}',
      common: (names, only) => `${only ? 'As' : 'And as'} for all widgets: ${names}. See the [common settings](../reglages.md).`,
      variables: 'To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).',
      variablesHead: '| Variable | Value |',
    },
  },
};

const missing = new Set();

const NOTE = 'généré par scripts/generateWidgetDocs.js, ne pas modifier';

const appTexts = readJson(path.join(path.dirname(configPath), '../i18n/en.json'));
const shots = readJson(path.join(ROOT, 'src/data/widgetShots.json'));
const config = readJson(configPath);
const widgets = config.widgets.filter((w) => !w.hide);
const byType = Object.fromEntries(widgets.map((w) => [w.type, w]));

// Échappe un texte pour MDX, sauf ce qui est déjà entre accents graves
const esc = (s) => String(s ?? '').split(/(`[^`]*`)/).map((part, i) => (i % 2 ? part : part
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/\{/g, '&#123;')
  .replace(/\}/g, '&#125;')
  .replace(/\r?\n/g, '<br/>'))).join('');

const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// Attribut JSX
const attr = (name, value) => (value ? ` ${name}=${/["&\\]/.test(value) ? `{${JSON.stringify(value)}}` : `"${value}"`}` : '');

const familyOf = (type) => french.FAMILIES.find((f) => f.types.includes(type)) ?? french.FAMILIES[french.FAMILIES.length - 1];

// Langue de la fiche en cours d'écriture
let lang = LANGUAGES.fr;

const textsOf = (w) => ({ since: french.TYPES[w.type]?.since, summary: lang.tr(w.description) || '', ...lang.texts.TYPES[w.type] });

// Le plugin n'est qu'en français : la fiche traduite rappelle le nom qu'il affiche
const nameAttrs = (name) => attr('name', capital(lang.tr(name))) + (lang.tr(name) !== name ? attr('plugin', name) : '');

const optionType = (o) => {
  // calendrier : on choisit des agendas, pas des commandes
  if (o.options?.source === 'calendar') return lang.categories.calendar;
  const label = lang.categories[o.category] || o.category;
  if (o.category !== 'cmd' && o.category !== 'cmdList') return label;
  const subtype = o.subtype && (lang.subtypes[o.subtype] ?? o.subtype);
  // « Commande action curseur », « Slider action command », « Liste de commandes action »
  const words = o.category === 'cmd' ? lang.typeOrder(label, o.type, subtype) : [label, o.type && lang !== LANGUAGES.fr ? `(${o.type})` : o.type, subtype];
  return capital(words.filter(Boolean).join(' '));
};

const optionBody = (w, o) => {
  const parts = [];
  const text = lang.texts.OPTIONS[`${w.type}.${o.id}`] ?? lang.texts.OPTIONS[o.id] ?? lang.tr(o.description);
  if (text) parts.push(esc(text));
  if (o.category === 'stringList' && o.choices?.length) {
    parts.push(lang.words.choices + o.choices.map((c) => esc(lang.tr(c.name)) + (c.id === o.defaultChoice ? lang.words.byDefault : '')).join(', '));
  }
  if (o.whiteList?.length) {
    const links = o.whiteList.filter((t) => byType[t]).map((t) => `[${esc(lang.tr(byType[t].name))}](./${t}.md)`);
    if (links.length) parts.push(lang.words.accepted + links.join(', '));
  }
  return parts;
};

const renderOption = (w, o) => {
  const generic = o.generic_type ? attr('generic', String(o.generic_type)) : '';
  const open = `<Option${nameAttrs(o.name)}${attr('type', optionType(o))}${o.required ? ' required' : ''}${generic}>`;
  const body = optionBody(w, o);
  return body.length ? [open, '', ...body.flatMap((p) => [p, '']), '</Option>'] : [`${open}</Option>`];
};

const renderOptions = (w, options) => ['<Options>', '', ...options.flatMap((o) => [...renderOption(w, o), '']), '</Options>', ''];

// Météo : les prévisions sont les mêmes commandes pour chacun des quatre jours
const isForecast = (w, o) => w.type === 'weather' && /^day[1-9]/.test(o.id);

const block = (name, lines) => [`<!-- AUTO:${name}:START - ${NOTE} -->`, ...lines, `<!-- AUTO:${name}:END -->`].join('\n');

const renderHeader = (w) => {
  const { summary, tap, drag, view, since } = textsOf(w);
  const family = familyOf(w.type);
  const viewAttr = attr(CONTENT.includes(w.type) ? 'page' : 'view', view);
  return block('HEADER', [
    `<WidgetHero type="${w.type}"${nameAttrs(w.name)}${attr('summary', summary)}${attr('family', lang.families[family.id])} familyId="${family.id}"${attr('since', since)} />`,
    ...(shots[w.type] ? ['', `<WidgetShots type="${w.type}"${attr('name', lang.tr(w.name))} />`] : []),
    ...(tap || drag || view ? ['', `<AtGlance${attr('tap', tap)}${attr('drag', drag)}${viewAttr} />`] : []),
  ]);
};

const renderConfig = (w) => {
  const options = w.options || [];
  const own = options.filter((o) => !COMMON_OPTIONS.includes(o.id));
  const commands = own.filter((o) => COMMANDS.includes(o.category));
  const forecast = commands.filter((o) => isForecast(w, o));
  const settings = own.filter((o) => !COMMANDS.includes(o.category));

  const lines = ['## Configuration {#configuration}', ''];
  if (commands.length) {
    lines.push(`### ${lang.words.commands}`, '', ...renderOptions(w, commands.filter((o) => !forecast.includes(o))));
    if (forecast.length) {
      lines.push('<details>', `<summary>${lang.words.forecast}</summary>`, '',
        ...renderOptions(w, forecast), '</details>', '');
    }
  }
  if (settings.length) lines.push(`### ${lang.words.settings}`, '', ...renderOptions(w, settings));
  const common = COMMON_OPTIONS.map((id) => options.find((o) => o.id === id)).filter(Boolean);
  if (common.length) {
    lines.push(lang.words.common(common.map((o) => esc(lang.tr(o.name))).join(', '), !own.length), '');
  }
  if (w.variables?.length) {
    lines.push('## Variables {#variables}', '',
      lang.words.variables, '', lang.words.variablesHead, '|---|---|');
    for (const v of w.variables) lines.push(`| \`#${v.name}#\` | ${esc(lang.tr(v.descr)).replace(/\|/g, '\\|')} |`);
    lines.push('');
  }
  return block('CONFIG', lines);
};

const replaceBlock = (content, name, text) => {
  const re = new RegExp(`<!-- AUTO:${name}:START[\\s\\S]*?<!-- AUTO:${name}:END -->`);
  return re.test(content) ? content.replace(re, () => text) : null;
};

const GENERATED_FM_KEYS = ['title', 'sidebar_label', 'sidebar_position', 'description', 'hide_title'];

const renderFrontMatter = (w, existing) => {
  const fm = [
    `title: ${JSON.stringify(lang.tr(w.name))}`,
    'hide_title: true',
    `description: ${JSON.stringify(textsOf(w).summary)}`,
  ];
  const kept = (existing || '').split(/\r?\n/)
    .filter((l) => l.trim() && !GENERATED_FM_KEYS.some((k) => l.startsWith(`${k}:`)));
  return `---\n${[...fm, ...kept].join('\n')}\n---`;
};

const writeWidgetPage = (w) => {
  const file = path.join(ROOT, lang.outDir, `${w.type}.md`);
  const header = renderHeader(w);
  const conf = renderConfig(w);
  const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const fmMatch = existing.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  let body = fmMatch ? existing.slice(fmMatch[0].length) : existing;
  body = replaceBlock(body, 'HEADER', header) ?? `\n\n${header}\n${body}`;
  body = replaceBlock(body, 'CONFIG', conf) ?? `${body.trimEnd()}\n\n${conf}\n`;
  fs.writeFileSync(file, renderFrontMatter(w, fmMatch?.[1]) + body);
};

// --- Exécution ---
for (lang of Object.values(LANGUAGES)) {
  fs.mkdirSync(path.join(ROOT, lang.outDir), { recursive: true });
  widgets.forEach(writeWidgetPage);

  const catalog = french.FAMILIES.flatMap((family) => widgets.filter((w) => familyOf(w.type) === family)
    .sort((a, b) => family.types.indexOf(a.type) - family.types.indexOf(b.type))
    .map((w) => {
      const { summary, since } = textsOf(w);
      return { type: w.type, name: lang.tr(w.name), summary, family: family.id, ...(since && { since }) };
    }));
  const families = french.FAMILIES.map(({ id }) => ({ id, label: lang.families[id] }));
  fs.writeFileSync(path.join(ROOT, lang.catalog), `${JSON.stringify({ families, widgets: catalog }, null, 2)}\n`);
  console.log(`${widgets.length} fiches de widgets générées dans ${lang.outDir}`);
}

const warn = (label, types) => types.length && console.warn(`${label} : ${types.join(', ')}`);
const types = widgets.map((w) => w.type);
warn('Textes absents de widgetTexts.js', types.filter((t) => !french.TYPES[t]));
warn('Textes absents de widgetTexts.en.js', [
  ...french.FAMILIES.filter((f) => !english.FAMILIES[f.id]).map((f) => f.id),
  ...['TYPES', 'OPTIONS'].flatMap((part) => Object.keys(french[part]).filter((key) => !english[part][key])),
]);
warn("Textes sans traduction anglaise dans l'application", [...missing].map((text) => JSON.stringify(text)));
warn('Famille absente de widgetTexts.js', types.filter((t) => !french.FAMILIES.some((f) => f.types.includes(t))));
warn('Captures absentes de src/data/widgetShots.json', types.filter((t) => !shots[t]));
warn('Icônes absentes de static/img/widgets', types.filter((t) => !fs.existsSync(path.join(iconDir, `${t}.svg`))));
warn('Options sans explication', widgets.flatMap((w) => (w.options || [])
  .filter((o) => !COMMON_OPTIONS.includes(o.id) && !optionBody(w, o).length).map((o) => `${w.type}.${o.id}`)));
