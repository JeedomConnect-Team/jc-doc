import React from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import useBaseUrl from '@docusaurus/useBaseUrl';
import WidgetIcon from '@site/src/components/WidgetIcon';
import { t } from '@site/src/i18n';
import Icon from './Icon';
import styles from './styles.module.css';

const CATALOG = '/docs/documentation/widgets/catalogue';

/** Haut de la fiche d'un widget : icône, nom (et celui du plugin s'il diffère), à quoi il sert, famille et version */
export function WidgetHero({ type, name, plugin, summary, family, familyId, since }) {
  return (
    <header className={styles.hero}>
      <WidgetIcon type={type} name="" size={76} />
      <div>
        <Heading as="h1" className={styles.heroTitle}>{name}</Heading>
        <p className={styles.heroSummary}>{summary}</p>
        <p className={styles.chips}>
          <Link className={styles.chip} to={`${CATALOG}#${familyId}`}>{family}</Link>
          {since && <span className={clsx(styles.chip, styles.chipNew)}>{t('Depuis la version {since}', { since })}</span>}
          {plugin && <span className={styles.chip}>{t('Dans le plugin : {name}', { name: plugin })}</span>}
        </p>
      </div>
    </header>
  );
}

const GLANCE = [
  ['tap', 'gesture-tap', t("Toucher l'icône")],
  ['drag', 'gesture-swipe', t('Glisser le doigt')],
  ['view', 'arrow-expand', t('Grande vue')],
  ['page', 'file-document-outline', t('Page de détails')],
];

/** Ce que fait le widget, geste par geste */
export function AtGlance(props) {
  return (
    <div className={styles.glance}>
      {GLANCE.filter(([key]) => props[key]).map(([key, icon, label]) => (
        <div key={key} className={styles.glanceItem}>
          <span className={styles.glanceIcon}><Icon name={icon} size={20} /></span>
          <div>
            <strong>{label}</strong>{' '}
            <span>{props[key]}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Liste d'options : une ligne par `<Option>` */
export function Options({ children }) {
  return <div className={styles.options}>{children}</div>;
}

/**
 * Une option ou un réglage ; son explication (markdown) en contenu. `id` : ancre, si un lien y mène.
 * `plugin` : son nom dans le plugin, dans une page traduite
 */
export function Option({ name, plugin, type, required, generic, id, children }) {
  const { collectAnchor } = useBrokenLinks();
  if (id) collectAnchor(id);
  return (
    <div className={styles.option} id={id}>
      <div className={styles.optionHead}>
        <strong>{name}</strong>
        {required && <span className={clsx(styles.tag, styles.tagRequired)}>{t('Obligatoire')}</span>}
        {type && <span className={styles.tag}>{type}</span>}
      </div>
      <div className={styles.optionBody}>
        {children}
        {(plugin || generic) && (
          <p className={styles.generic}>
            {plugin && t('Dans le plugin : {name}', { name: plugin })}
            {plugin && generic && ' · '}
            {generic && <>{t('Type générique :')} <code>{generic}</code></>}
          </p>
        )}
      </div>
    </div>
  );
}

/** Grille de `<LinkCard>`. Les `{' '}` séparent les textes dans l'index de la recherche */
export function LinkCards({ children }) {
  return <div className={styles.cards}>{children}</div>;
}

export function LinkCard({ to, icon, title, children }) {
  return (
    <Link to={to} className={styles.card}>
      <span className={styles.cardIcon}><Icon name={icon} size={24} /></span>
      <span className={styles.cardText}>
        <strong>{title}</strong>{' '}
        <span>{children}</span>{' '}
      </span>
    </Link>
  );
}

/** Images côte à côte, sur un fond commun ; elles passent à la ligne quand la place manque */
export function Figures({ children }) {
  return <div className={styles.figures}>{children}</div>;
}

/** `src` : chemin dans static, par exemple `/img/app/widgetManager.png` */
export function Figure({ src, alt, width, children }) {
  return (
    <figure className={styles.figure} style={{ width }}>
      <img src={useBaseUrl(src)} alt={alt} loading="lazy" decoding="async" />
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

/** Grille de `<GalleryItem>` : une image, un nom, une explication */
export function Gallery({ children }) {
  return <div className={clsx(styles.cards, styles.gallery)}>{children}</div>;
}

export function GalleryItem({ src, title, children }) {
  return (
    <div className={styles.galleryItem}>
      <img src={useBaseUrl(src)} alt="" loading="lazy" decoding="async" zoom="false" />
      <strong>{title}</strong>{' '}
      {children}
    </div>
  );
}

/** Étapes numérotées : entoure une liste markdown `1. 2. 3.` */
export function Steps({ children }) {
  return <div className={styles.steps}>{children}</div>;
}

/** Ce que l'application sait faire partout : une ligne par `<Check>` */
export function Checks({ children }) {
  return <div className={styles.checks}>{children}</div>;
}

export function Check({ children }) {
  return (
    <div className={styles.check}>
      <Icon name="check" size={18} />
      <span>{children}</span>
    </div>
  );
}

/** Tableau de comparaison (markdown) : la première colonne reste visible en faisant défiler */
export function Compare({ children }) {
  return <div className={styles.compare}>{children}</div>;
}

/** Faux champ de recherche : ouvre la page de recherche du site */
export function SearchLink({ children }) {
  return (
    <Link to="/search" className={clsx(styles.search, styles.searchLink)}>
      <Icon name="magnify" size={22} />
      {children}
    </Link>
  );
}
