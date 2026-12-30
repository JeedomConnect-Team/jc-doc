#!/usr/bin/env node
/*
 * Génère la partie automatique de la rubrique Widgets :
 *   - docs/documentation/widgets/types/<type>.md : une fiche par type de widget
 *   - src/data/widgets.json : le catalogue et le menu de gauche (sidebars.js)
 * à partir du widgetsConfig.json de l'application / du plugin et des textes de scripts/widgetTexts.js.
 *
 * Usage :
 *   node scripts/generateWidgetDocs.js [chemin/widgetsConfig.json]
 *
 * Par défaut, lit ../JeeConnect/assets/config/widgetsConfig.json (même contenu que
 * core/config/widgetsConfig.json du plugin).
 *
 * Dans une fiche, seules les zones entre les marqueurs AUTO sont réécrites : HEADER en haut (à quoi sert le
 * widget, captures, gestes), CONFIG en bas (options et variables). Ce qui est rédigé à la main entre les deux
 * est conservé. Les champs title, sidebar_label, hide_title et description de l'en-tête sont aussi régénérés.
 *
 * Nouveau type de widget : ajouter ses textes et sa famille dans widgetTexts.js, puis
 *   - son icône, static/img/widgets/<type>.svg, dessinée par le dépôt de l'application :
 *       python scripts/generateTypeIcons.py . ../jc-doc/static/img/widgets widgets
 *   - ses captures, static/img/widgets/shots/<type>-<vue>.webp, dimensions dans src/data/widgetShots.json
 */
const fs = require('fs');
const path = require('path');
const { FAMILIES, CONTENT, TYPES, OPTIONS } = require('./widgetTexts');

const ROOT = path.resolve(__dirname, '..');
const configPath = path.resolve(process.argv[2] || path.join(ROOT, '../JeeConnect/assets/config/widgetsConfig.json'));
const outDir = path.join(ROOT, 'docs/documentation/widgets/types');
const iconDir = path.join(ROOT, 'static/img/widgets');

// Options expliquées une seule fois, dans la page « Réglages communs »
const COMMON_OPTIONS = ['name', 'nameDisplayed', 'subtitle', 'image', 'statusImages', 'display', 'moreWidgets',
  'hideControlDevice', 'allowOnUnlock'];

const COMMANDS = ['cmd', 'cmdList', 'scenario'];

const CATEGORY_LABELS = {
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
};

const SUBTYPE_LABELS = {
  binary: 'binaire',
  numeric: 'numérique',
  string: 'texte',
  other: '',
  slider: 'curseur',
  message: 'message',
  select: 'liste',
  color: 'couleur',
};

const NOTE = 'généré par scripts/generateWidgetDocs.js, ne pas modifier';

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));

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

// Attribut JSX
const attr = (name, value) => (value ? ` ${name}=${/["&\\]/.test(value) ? `{${JSON.stringify(value)}}` : `"${value}"`}` : '');

const familyOf = (type) => FAMILIES.find((f) => f.types.includes(type)) ?? FAMILIES[FAMILIES.length - 1];

const textsOf = (w) => ({ summary: w.description || '', ...TYPES[w.type] });

const optionType = (o) => {
  // calendrier : on choisit des agendas, pas des commandes
  if (o.options?.source === 'calendar') return "Liste d'agendas";
  const label = CATEGORY_LABELS[o.category] || o.category;
  if (o.category !== 'cmd' && o.category !== 'cmdList') return label;
  const subtype = o.subtype && (o.subtype in SUBTYPE_LABELS ? SUBTYPE_LABELS[o.subtype] : o.subtype);
  return [label, o.type, subtype].filter(Boolean).join(' ');
};

const optionBody = (w, o) => {
  const parts = [];
  const text = OPTIONS[`${w.type}.${o.id}`] ?? OPTIONS[o.id] ?? o.description;
  if (text) parts.push(esc(text));
  if (o.category === 'stringList' && o.choices?.length) {
    parts.push(`Choix : ${o.choices.map((c) => esc(c.name) + (c.id === o.defaultChoice ? ' (par défaut)' : '')).join(', ')}`);
  }
  if (o.whiteList?.length) {
    const links = o.whiteList.filter((t) => byType[t]).map((t) => `[${esc(byType[t].name)}](./${t}.md)`);
    if (links.length) parts.push(`Widgets acceptés : ${links.join(', ')}`);
  }
  return parts;
};

const renderOption = (w, o) => {
  const generic = o.generic_type ? attr('generic', String(o.generic_type)) : '';
  const open = `<Option${attr('name', o.name)}${attr('type', optionType(o))}${o.required ? ' required' : ''}${generic}>`;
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
    `<WidgetHero type="${w.type}"${attr('name', w.name)}${attr('summary', summary)}${attr('family', family.label)} familyId="${family.id}"${attr('since', since)} />`,
    ...(shots[w.type] ? ['', `<WidgetShots type="${w.type}"${attr('name', w.name)} />`] : []),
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
    lines.push('### Commandes', '', ...renderOptions(w, commands.filter((o) => !forecast.includes(o))));
    if (forecast.length) {
      lines.push('<details>', '<summary>Prévisions des quatre prochains jours</summary>', '',
        ...renderOptions(w, forecast), '</details>', '');
    }
  }
  if (settings.length) lines.push('### Réglages', '', ...renderOptions(w, settings));
  const common = COMMON_OPTIONS.map((id) => options.find((o) => o.id === id)).filter(Boolean);
  if (common.length) {
    lines.push(`${own.length ? 'Et comme' : 'Comme'} pour tous les widgets : ${common.map((o) => esc(o.name)).join(', ')}. Voir les [réglages communs](../reglages.md).`, '');
  }
  if (w.variables?.length) {
    lines.push('## Variables {#variables}', '',
      'À écrire dans le nom, le sous-titre ou une condition : l\'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).', '',
      '| Variable | Valeur |', '|---|---|');
    for (const v of w.variables) lines.push(`| \`#${v.name}#\` | ${esc(v.descr).replace(/\|/g, '\\|')} |`);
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
    `title: ${JSON.stringify(w.name)}`,
    'hide_title: true',
    `description: ${JSON.stringify(textsOf(w).summary)}`,
  ];
  const kept = (existing || '').split(/\r?\n/)
    .filter((l) => l.trim() && !GENERATED_FM_KEYS.some((k) => l.startsWith(`${k}:`)));
  return `---\n${[...fm, ...kept].join('\n')}\n---`;
};

const writeWidgetPage = (w) => {
  const file = path.join(outDir, `${w.type}.md`);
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
fs.mkdirSync(outDir, { recursive: true });
widgets.forEach(writeWidgetPage);

const catalog = FAMILIES.flatMap((family) => widgets.filter((w) => familyOf(w.type) === family)
  .sort((a, b) => family.types.indexOf(a.type) - family.types.indexOf(b.type))
  .map((w) => {
    const { summary, since } = textsOf(w);
    return { type: w.type, name: w.name, summary, family: family.id, ...(since && { since }) };
  }));
fs.writeFileSync(path.join(ROOT, 'src/data/widgets.json'),
  `${JSON.stringify({ families: FAMILIES.map(({ id, label }) => ({ id, label })), widgets: catalog }, null, 2)}\n`);

console.log(`${widgets.length} fiches de widgets générées dans ${path.relative(ROOT, outDir)}`);
const warn = (label, types) => types.length && console.warn(`${label} : ${types.join(', ')}`);
const types = widgets.map((w) => w.type);
warn('Textes absents de widgetTexts.js', types.filter((t) => !TYPES[t]));
warn('Famille absente de widgetTexts.js', types.filter((t) => !FAMILIES.some((f) => f.types.includes(t))));
warn('Captures absentes de src/data/widgetShots.json', types.filter((t) => !shots[t]));
warn('Icônes absentes de static/img/widgets', types.filter((t) => !fs.existsSync(path.join(iconDir, `${t}.svg`))));
warn('Options sans explication', widgets.flatMap((w) => (w.options || [])
  .filter((o) => !COMMON_OPTIONS.includes(o.id) && !optionBody(w, o).length).map((o) => `${w.type}.${o.id}`)));
