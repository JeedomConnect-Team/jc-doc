import React, { createContext, useContext, useDeferredValue, useEffect, useLayoutEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import Heading from '@theme/Heading';
import { useLocation } from '@docusaurus/router';
import { t } from '@site/src/i18n';
import Icon from '@site/src/components/Widgets/Icon';
import styles from './styles.module.css';

// Ces composants sont posés par src/rehype/changelog.js, jamais écrits dans docs/changelog/stable.md,
// que l'application lit aussi.

const useBrowserLayoutEffect = ExecutionEnvironment.canUseDOM ? useLayoutEffect : useEffect;
const Context = createContext(null);

const KINDS = [['all', t('Tout')], ['new', t('Nouveautés'), 'plus'], ['fix', t('Corrections'), 'wrench-outline']];
const SCOPES = {
  app: ['cellphone', t('Application')],
  plugin: ['puzzle-outline', t('Plugin')],
  both: ['connection', t('Application et plugin')],
};

const plural = (count, one, many = `${one}s`) => `${count} ${t(count > 1 ? many : one)}`;

/** Sans accents ni majuscules, un caractère pour un caractère (les positions servent au surlignage) */
const plain = (text) => Array.from(text, (char) => (
  char.length > 1 ? char : char.normalize('NFD')[0].toLowerCase().replace('’', "'")
)).join('');

const missing = (words, text) => words.filter((word) => !text.includes(word));

/** Masque ce qui ne correspond pas dans un bloc et rend le nombre de lignes gardées. `words` : ceux que les titres au-dessus n'ont pas */
function filterBlock(element, words, kind) {
  const { group, kind: itemKind } = element.dataset;
  // « Fix » n'est plus écrit dans les corrections, mais reste un mot qu'on cherche
  const isFound = !missing(words, plain(element.textContent) + (itemKind === 'fix' ? ' fix' : '')).length;
  let kept = 0;
  if (group !== undefined || itemKind === 'title') {
    const label = group ?? [...element.childNodes].filter((node) => !/^[UO]L$/.test(node.nodeName)).map((node) => node.textContent).join('');
    const others = missing(words, plain(label));
    for (const child of element.children) {
      if (child.dataset.head === undefined && !child.matches('p:first-child')) kept += filterBlock(child, others, kind);
    }
  } else if (/^([UO]L|DETAILS|DIV)$/.test(element.tagName)) {
    for (const child of element.children) kept += filterBlock(child, words, kind);
  } else if (itemKind) {
    const isKind = kind === 'all' || (kind === 'fix') === (itemKind === 'fix');
    kept = isKind && isFound ? 1 : 0;
  } else {
    kept = kind === 'all' && isFound ? 1 : 0;
  }
  element.toggleAttribute('data-off', kept === 0);
  return kept;
}

/** Surligne les mots cherchés sans toucher au contenu de la page */
function highlight(root, words) {
  if (!window.CSS?.highlights || !window.Highlight) return;
  const ranges = [];
  if (words.length) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = plain(node.data);
      for (const word of words) {
        for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + word.length)) {
          const range = new Range();
          range.setStart(node, at);
          range.setEnd(node, at + word.length);
          ranges.push(range);
        }
      }
    }
  }
  if (ranges.length) window.CSS.highlights.set('changelog', new window.Highlight(...ranges));
  else window.CSS.highlights.delete('changelog');
}

/** Toute la liste des versions, avec sa barre de filtres */
export function Changelog({ years, first, children }) {
  const root = useRef(null);
  const { hash } = useLocation();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const [opened, setOpened] = useState(() => new Set([first]));
  const [found, setFound] = useState(null); // versions gardées par le filtre, null sans filtre
  const [target, setTarget] = useState(null);
  const filter = useDeferredValue(`${kind} ${plain(query).trim()}`);

  const toggle = (id, isOpen) => setOpened((ids) => {
    const next = new Set(ids);
    if (isOpen) next.add(id);
    else next.delete(id);
    return next;
  });

  useBrowserLayoutEffect(() => {
    const [wanted, ...words] = filter.split(/\s+/).filter(Boolean);
    const isActive = words.length > 0 || wanted !== 'all';
    const versions = [...root.current.querySelectorAll('[data-version]')];
    if (!isActive) {
      root.current.querySelectorAll('[data-off]').forEach((element) => element.removeAttribute('data-off'));
    }
    const kept = new Map();
    if (isActive) {
      for (const version of versions) {
        const others = missing(words, plain(version.dataset.version));
        let count = 0;
        for (const block of version.querySelector('[data-body]').children) {
          if (block.dataset.head === undefined) count += filterBlock(block, others, wanted);
        }
        if (count) kept.set(version.dataset.id, count);
      }
    }
    highlight(root.current, words);
    setFound(isActive ? kept : null);
  }, [filter]);

  // Un lien vers une version, ou vers une de ses parties, l'ouvre
  useEffect(() => {
    const reveal = (anchor) => {
      const element = anchor && document.getElementById(decodeURIComponent(anchor.slice(1)));
      const version = element && root.current.contains(element) && element.closest('[data-version]');
      if (!version) return;
      toggle(version.dataset.id, true);
      setTarget({ element });
    };
    const onClick = ({ target: clicked }) => {
      const anchor = clicked.closest?.('a[href*="#"]');
      if (anchor && anchor.pathname === window.location.pathname) reveal(anchor.hash);
    };
    reveal(hash);
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [hash]);

  // Accolades : les navigateurs récents rendent une promesse, que React prendrait pour un nettoyage
  useEffect(() => { target?.element.scrollIntoView(); }, [target]);

  const lines = found && [...found.values()].reduce((sum, count) => sum + count, 0);
  const areAllOpen = opened.size > 1;
  const setAll = () => setOpened(new Set(areAllOpen ? [first]
    : [...root.current.querySelectorAll('[data-version]')].map(({ dataset }) => dataset.id)));
  const clear = () => { setQuery(''); setKind('all'); };

  return (
    <Context.Provider value={{ opened, toggle, found }}>
      <div className={styles.root} ref={root}>
        <noscript><style>{'[data-body]{display:block!important}'}</style></noscript>
        <div className={styles.tools} role="search" aria-label={t('Filtrer le changelog')}>
          <label className={styles.field}>
            <Icon name="magnify" size={20} />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
              placeholder={t('Filtrer : caméra, volet, 1.30…')}
              aria-label={t('Mot ou numéro de version')}
              enterKeyHint="search"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label={t('Effacer')}><Icon name="close" size={18} /></button>
            )}
          </label>
          <div className={styles.kinds} role="group" aria-label={t('Afficher')}>
            {KINDS.map(([id, label, icon]) => (
              <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}>
                {icon && <Icon name={icon} size={16} />}{label}
              </button>
            ))}
          </div>
          {found ? (
            <p className={styles.result} role="status">
              {found.size ? t('{lines} dans {versions}', { lines: plural(lines, 'ligne'), versions: plural(found.size, 'version') }) : t('Rien trouvé')}
              <button type="button" onClick={clear}>{t('Tout afficher')}</button>
            </p>
          ) : (
            <nav className={styles.years} aria-label={t('Années')}>
              {JSON.parse(years).map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
              <button type="button" onClick={setAll}>
                <Icon name={areAllOpen ? 'unfold-less-horizontal' : 'unfold-more-horizontal'} size={18} />
                {areAllOpen ? t('Tout replier') : t('Tout déplier')}
              </button>
            </nav>
          )}
        </div>
        {children}
      </div>
    </Context.Provider>
  );
}

export function ChangelogYear({ id, label, children }) {
  return (
    <section className={styles.year}>
      <div className={styles.yearLabel} id={id} role="heading" aria-level="2">{label}</div>
      {children}
    </section>
  );
}

/** Une version repliable. Le contenu suit le titre : l'index de la recherche le rattache ainsi à la version */
export function ChangelogVersion({ id, version, date, scope, news, fixes, latest, groups = '[]', children }) {
  const { opened, toggle, found } = useContext(Context);
  const body = useRef(null);
  const isOpen = found ? found.has(id) : opened.has(id);
  const parts = JSON.parse(groups);
  const themes = parts.filter(({ title }) => !/^((autres )?(corrections?|nouveautés)|(other )?(fix(es)?|new features?))$/i.test(title));
  const [icon, label] = SCOPES[scope] ?? [];
  const flip = () => !found && toggle(id, !isOpen);

  // Replié, le contenu reste trouvé par la recherche du navigateur (Ctrl+F), qui l'ouvre
  useBrowserLayoutEffect(() => {
    const element = body.current;
    if (isOpen || !('onbeforematch' in element)) return undefined;
    element.setAttribute('hidden', 'until-found');
    const open = () => toggle(id, true);
    element.addEventListener('beforematch', open);
    return () => element.removeEventListener('beforematch', open);
  }, [isOpen]);

  return (
    <section
      className={clsx(styles.version, isOpen && styles.isOpen, latest && styles.isLatest)}
      data-id={id}
      data-version={`version ${version} ${date ?? ''}`}
      data-off={found && !found.has(id) ? '' : undefined}
    >
      {/* avant le titre pour rester hors de l'index de la recherche, affiché après (order) */}
      <div className={styles.summary} onClick={flip} aria-hidden="true">
        <span className={styles.tags}>
          {latest && <span className={styles.tagLatest}>{t('Dernière version')}</span>}
          {icon && <span><Icon name={icon} size={15} />{label}</span>}
          {+news > 0 && <span className={styles.tagNew}><Icon name="plus" size={15} />{plural(+news, 'nouveauté')}</span>}
          {+fixes > 0 && <span className={styles.tagFix}><Icon name="wrench-outline" size={15} />{plural(+fixes, 'correction')}</span>}
        </span>
        {!isOpen && themes.length > 0 && <span className={styles.themes}>{themes.map(({ title }) => title).join(' · ')}</span>}
      </div>
      <Heading as="h2" id={id} className={styles.title}>
        <button type="button" onClick={flip} aria-expanded={isOpen} aria-controls={`${id}-contenu`}>
          <span className={styles.number}><span>Version</span>{' '}{version}</span>
          {date && <span className={styles.date}><span className={styles.hidden}> · </span>{date}</span>}
          <Icon name="chevron-down" size={24} className={styles.chevron} />
        </button>
      </Heading>
      <div className={styles.body} id={`${id}-contenu`} data-body="" hidden={!isOpen} ref={body}>
        {parts.length > 3 && !found && (
          <nav className={styles.parts} data-head="" aria-label={t('Parties de la version {version}', { version })}>
            {parts.map((part) => <a key={part.id} href={`#${part.id}`}><Icon name={part.icon} size={16} />{part.title}{' '}</a>)}
          </nav>
        )}
        {children}
      </div>
    </section>
  );
}

export function ChangelogGroup({ id, title, icon, children }) {
  return (
    <section className={styles.group} id={id} data-group={title}>
      <div className={styles.groupTitle} data-head="" role="heading" aria-level="3">
        <span><Icon name={icon} size={18} /></span>{title}
      </div>
      {children}
    </section>
  );
}
