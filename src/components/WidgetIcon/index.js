import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

/** Icône d'un type de widget (static/img/widgets/<type>.svg), utilisable dans toutes les pages MDX */
export default function WidgetIcon({ type, name = '', size = 32 }) {
  return (
    <img
      src={useBaseUrl(`/img/widgets/${type}.svg`)}
      alt={name}
      width={size}
      height={size}
      style={{ minWidth: size }} // sinon rétrécie dans une colonne de tableau étroite
      zoom="false"
    />
  );
}
