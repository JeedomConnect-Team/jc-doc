import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import shots from '@site/src/data/widgetShots.json';
import { t } from '@site/src/i18n';
import styles from './styles.module.css';

const LABELS = {
  tiles: t('Vignettes et carte'),
  view: t('Grande vue'),
  page: t('Page de détails'),
  classic: t('Style Classique'),
};

/**
 * Captures d'un type de widget, utilisable dans toutes les pages MDX :
 * - `<WidgetShots type="plug" name="Prise" />` : vignettes et carte, grande vue (ou page de détails), style Classique
 * - `<WidgetShots type="shutter" only="tilt" name="Volet" label="Store à lamelles" />` : une seule image
 *
 * Images dans static/img/widgets/shots, leurs dimensions dans src/data/widgetShots.json.
 */
export default function WidgetShots({ type, name = '', only, label }) {
  const base = useBaseUrl('/img/widgets/shots/');
  const sizes = shots[type] ?? {};
  const keys = (only ? [only] : Object.keys(LABELS)).filter((key) => sizes[key]);
  return (
    <div className={styles.container}>
      <div className={only ? `${styles.panel} ${styles.single}` : styles.panel}>
        {keys.map((key) => {
          const [width, height] = sizes[key];
          const text = label ?? LABELS[key];
          return (
            <figure key={key} className={`${styles.shot} ${styles[key] ?? ''}`} style={{ '--shot-width': `${width / 2}px` }}>
              <img src={`${base}${type}-${key}.webp`} alt={t('{name} : {text}', { name, text })} width={width / 2} height={height / 2}
                loading="lazy" decoding="async" />
              <figcaption>{text}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
