import React from 'react';
import icons from '@site/src/data/icons.json';

/** Icône Material Design (tracés dans src/data/icons.json), de la couleur du texte */
export default function Icon({ name, size = 24, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}
