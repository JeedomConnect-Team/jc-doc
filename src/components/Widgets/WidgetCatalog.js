import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import data from '@site/src/data/widgets.json';
import WidgetIcon from '@site/src/components/WidgetIcon';
import Icon from './Icon';
import styles from './styles.module.css';

const { families, widgets } = data;

// « Éclairage » se trouve avec « eclairage »
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const INDEX = widgets.map((widget) => ({
  ...widget,
  text: plain([widget.name, widget.summary, families.find((f) => f.id === widget.family).label, widget.type].join(' ')),
}));

function Card({ type, name, summary, since }) {
  return (
    <Link to={`/docs/documentation/widgets/types/${type}`} className={styles.widget}>
      <WidgetIcon type={type} name="" size={44} />
      <span className={styles.cardText}>
        <strong>{name}{since && <span className={styles.new}>{since}</span>}</strong>{' '}
        <span>{summary}</span>{' '}
      </span>
    </Link>
  );
}

/** Tous les widgets, avec une recherche et un filtre par famille (données : src/data/widgets.json) */
export default function WidgetCatalog() {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState(null);

  const groups = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const found = INDEX.filter((w) => (!family || w.family === family) && words.every((word) => w.text.includes(word)));
    return families.map((f) => ({ ...f, items: found.filter((w) => w.family === f.id) })).filter((f) => f.items.length);
  }, [query, family]);
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div>
      <div className={styles.search}>
        <Icon name="magnify" size={22} />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Lampe, volet, météo..." aria-label="Chercher un widget" />
      </div>
      <div className={styles.filters} role="group" aria-label="Familles">
        {[{ id: null, label: 'Tous' }, ...families].map(({ id, label }) => (
          <button key={label} type="button" aria-pressed={family === id}
            className={clsx(styles.filter, family === id && styles.filterOn)} onClick={() => setFamily(id)}>
            {label}
          </button>
        ))}
      </div>
      <p className={styles.count} aria-live="polite">{count > 1 ? `${count} widgets` : `${count} widget`}</p>
      {groups.map(({ id, label, items }) => (
        <section key={id}>
          <Heading as="h2" id={id}>{label}</Heading>
          <div className={styles.cards}>{items.map((w) => <Card key={w.type} {...w} />)}</div>
        </section>
      ))}
      {!count && <p>Aucun widget ne correspond. Essayez un autre mot, ou regardez les widgets génériques : ils s'adaptent à presque tout.</p>}
    </div>
  );
}
