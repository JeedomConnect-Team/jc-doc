/**
 * Mise en forme de la page Changelog, à la construction du site.
 *
 * docs/changelog/stable.md est aussi lu tel quel par l'application (« Quoi de neuf » après une mise à jour) et par
 * les scripts de publication : ils ne comprennent que les titres « ## Version X.Y.Z (jj/mm/aaaa) », les
 * paragraphes, les puces, le gras et les liens. Aucune balise ne doit donc être ajoutée dans une version :
 * tout ce que le site montre en plus est déduit ici du texte.
 *
 * La version anglaise (i18n/en/.../changelog/stable.md) suit les mêmes règles, titres de version compris.
 */
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const ENGLISH_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const FRENCH = {
  date: (day, month, year) => `${day === 1 ? '1er' : day} ${MONTHS[month - 1]} ${year}`,
  firstVersions: 'Premières versions',
  fix: 'Correction : ',
};
const ENGLISH = {
  date: (day, month, year) => `${ENGLISH_MONTHS[month - 1]} ${day}, ${year}`,
  firstVersions: 'First versions',
  fix: 'Fix: ',
};
let words = FRENCH; // langue de la page en cours
const VERSION = /^Version (\S+)\s*(?:\((\d{2})\/(\d{2})\/(\d{4})\)|\((.+?)\))?\s*(-\s*App(?:li)?)?\s*$/;
const FIX_TITLE = /correcti(on|f)|bugs?[ -]?fix|bug|\bfix/i;
const FIX_ITEM = /^\W*(bugs? ?)?fi[xs]|^\W*(nombreuses |many )?(correction|corrig|crash|fix)/i;
const WIDGET = /^\/docs\/documentation\/widgets\/types\/([\w-]+)/;

const GROUP_ICONS = [
  [/voiture|\bcar\b|carplay|android auto/i, 'car-outline'],
  [/correction|bug|fix/i, 'wrench-outline'],
  [/caméra|camera|frigate/i, 'cctv'],
  [/g[ée]oloc/i, 'map-marker-radius-outline'],
  [/sécurité|security/i, 'shield-lock-outline'],
  [/ordinateur|computer/i, 'monitor'],
  [/session/i, 'account-switch'],
  [/journal|\blogs?\b/i, 'text-box-outline'],
  [/widget|volet|shutter/i, 'widgets'],
  [/affichage|display|pages/i, 'palette-outline'],
  [/menus|information/i, 'menu'],
  [/plugin/i, 'puzzle-outline'],
  [/application|appli|\bapp\b/i, 'cellphone'],
];

const text = (node) => (node.value ?? (node.children ?? []).map(text).join(''));
const isTag = (node, ...names) => names.includes(node.tagName ?? node.name);
const isBlank = (node) => node.type === 'text' && !node.value.trim();

/** Composant React de src/components/Changelog, connu de toutes les pages (src/theme/MDXComponents.js) */
const component = (name, props, children = []) => ({
  type: 'mdxJsxFlowElement',
  name,
  attributes: Object.entries(props)
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([key, value]) => ({ type: 'mdxJsxAttribute', name: key, value: `${value}` })),
  children,
});

/** Premier texte d'une puce, aussi dans un paragraphe (listes espacées) */
const firstText = (node) => {
  const child = node.children?.find((item) => !isBlank(item));
  if (!child) return null;
  return child.type === 'text' ? child : isTag(child, 'p') ? firstText(child) : null;
};

const firstLink = (node) => {
  const child = node.children?.find((item) => !isBlank(item));
  if (!child) return null;
  return isTag(child, 'a') ? child : isTag(child, 'p') ? firstLink(child) : null;
};

/** Majuscule au début d'une puce, sauf « iOS » et autres noms */
const capitalize = (value) => value.replace(/^\s*[a-zà-ÿ](?=[a-zà-ÿ' ])/, (start) => start.toUpperCase());

/** Repère de chaque puce (nouveauté, correction, widget) ; une puce qui en contient d'autres est un titre */
function markItems(node, isFix, counts) {
  for (const child of node.children ?? []) {
    if (!isTag(child, 'li')) {
      const summary = isTag(child, 'details', 'Details') && child.children.find((item) => isTag(item, 'summary'));
      markItems(child, isFix || (summary && FIX_TITLE.test(text(summary))), counts);
      continue;
    }
    child.properties ??= {};
    const nested = child.children.find((item) => isTag(item, 'ul', 'ol'));
    const own = child.children.filter((item) => item !== nested).map(text).join('').trim();
    if (nested) {
      child.properties.dataKind = 'title';
      if (own.length > 60) {
        // une vraie puce, avec des précisions
        child.properties.dataMark = isFix ? 'fix' : 'new';
        counts[child.properties.dataMark]++;
      }
      markItems(nested, isFix || FIX_TITLE.test(own), counts);
      continue;
    }
    const kind = isFix || FIX_ITEM.test(own) ? 'fix' : 'new';
    child.properties.dataKind = kind;
    child.properties.dataMark = kind;
    counts[kind]++;
    const first = firstText(child);
    if (first) first.value = capitalize(first.value);
    if (kind === 'fix') {
      // « Fix fond d'écran » : le repère le dit déjà
      const rest = first?.value.match(/^\s*fix (?!sur |pour |de |d'|for |on |of )(.+)$/is)?.[1];
      if (rest) first.value = capitalize(rest);
      child.children.unshift({
        type: 'element', tagName: 'span', properties: { dataHidden: 'true' }, children: [{ type: 'text', value: words.fix }],
      });
    } else {
      const widget = firstLink(child)?.properties?.href?.match(WIDGET)?.[1];
      if (widget) {
        child.properties.dataMark = 'widget';
        child.children.unshift(component('WidgetIcon', { type: widget, size: '28' }));
      }
    }
  }
}

/** « **Corrections** » seul sur sa ligne, ou « Corrections : » juste avant une liste */
function groupTitle(node, next) {
  if (!isTag(node, 'p')) return null;
  const children = node.children.filter((item) => !isBlank(item));
  if (children.length === 1 && isTag(children[0], 'strong')) return text(node).trim();
  const title = text(node).trim();
  if (/^(nouveautés|corrections|new features|fixes)\s*:$/i.test(title)) return title.replace(/\s*:$/, '');
  return next && isTag(next, 'ul') && title.length < 60 && /:$/.test(title) ? title.replace(/\s*:$/, '') : null;
}

function readScope(paragraph, isApp) {
  if (isApp) return ['app', false];
  const value = paragraph ? text(paragraph).trim() : '';
  const scope = /^plugin (uniquement|only)/i.test(value) ? 'plugin'
    : /^(application uniquement|app only)/i.test(value) ? 'app'
      : /^plugin (et application|and app)/i.test(value) ? 'both' : undefined;
  // la phrase reste quand elle dit autre chose que l'étiquette
  return [scope, /^(plugin uniquement|application uniquement|plugin et application|plugin only|app only|plugin and app)[\s!.]*$/i.test(value)];
}

function readVersion(heading, nodes, isLatest) {
  // un titre écrit autrement est montré tel quel
  const title = text(heading).trim();
  const [, version, day, month, year, note, isApp] = title.match(VERSION) ?? [, title.replace(/^Version /, '')];
  const id = heading.properties.id;
  const body = nodes.filter((node) => !isBlank(node));
  const [scope, isUseless] = readScope(isTag(body[0] ?? {}, 'p') ? body[0] : null, isApp);
  if (isUseless) body.shift();

  const counts = { new: 0, fix: 0 };
  const groups = [];
  const content = [];
  let group = null;
  body.forEach((node, i) => {
    const title = groupTitle(node, body[i + 1]);
    if (title) {
      const icon = GROUP_ICONS.find(([pattern]) => pattern.test(title))?.[1] ?? 'creation';
      group = component('ChangelogGroup', { id: `${id}-${groups.length + 1}`, title, icon });
      groups.push({ id: `${id}-${groups.length + 1}`, title, icon });
      content.push(group);
      return;
    }
    markItems({ children: [node] }, group && FIX_TITLE.test(groups.at(-1).title), counts);
    (group?.children ?? content).push(node);
  });

  if (!counts.new && !counts.fix && FIX_ITEM.test(body.map(text).join(''))) counts.fix = 1;

  return {
    year,
    node: component('ChangelogVersion', {
      id,
      version,
      date: year ? words.date(+day, month, year) : note,
      scope,
      news: counts.new,
      fixes: counts.fix,
      latest: isLatest ? 'true' : undefined,
      groups: groups.length ? JSON.stringify(groups) : undefined,
    }, content),
  };
}

export default function rehypeChangelog() {
  return (root, file) => {
    if (!/[\\/](docs|current)[\\/]changelog[\\/]stable\.md$/.test(file.path ?? '')) return;
    words = /[\\/]i18n[\\/]en[\\/]/.test(file.path) ? ENGLISH : FRENCH;
    const start = root.children.findIndex((node) => isTag(node, 'h2'));
    const versions = [];
    for (const node of root.children.slice(start)) {
      if (isTag(node, 'h2')) versions.push([node, []]);
      else versions.at(-1)[1].push(node);
    }
    const years = [];
    // une version « à venir » n'a pas encore de date : elle se range avec celle d'avant
    const yearsOf = versions.map(([heading]) => text(heading).trim().match(VERSION)?.[4]);
    const latest = yearsOf.findIndex(Boolean);
    versions.forEach(([heading, nodes], i) => {
      const { year = years.length ? words.firstVersions : yearsOf[latest], node } = readVersion(heading, nodes, i === latest);
      if (years.at(-1)?.label !== year) {
        years.push({ id: `annee-${/^\d/.test(year) ? year : 'debut'}`, label: year, children: [] });
      }
      years.at(-1).children.push(node);
    });
    root.children.splice(start, Infinity, component(
      'Changelog',
      { years: JSON.stringify(years.map(({ id, label }) => ({ id, label }))), first: versions[0][0].properties.id },
      years.map(({ id, label, children }) => component('ChangelogYear', { id, label }, children)),
    ));
  };
}
