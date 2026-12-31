import React from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';

/**
 * Textes des pages et des composants. Ils sont écrits en français dans le code ; la phrase française est la clé
 * de sa traduction, dans i18n/en/code.json (contrôle : node scripts/checkTranslations.js).
 */
export const t = (message, values) => translate({ message }, values);

/** Phrase traduite avec du **gras** et des [liens] : `to` donne leurs adresses, dans l'ordre */
export function Rich({ children, to = [] }) {
  const links = [...to];
  return t(children).split(/(\[[^\]]+\]|\*\*.+?\*\*)/).map((part, i) => {
    if (part.startsWith('[')) {
      const [target, label] = [links.shift(), part.slice(1, -1)];
      return target.startsWith('#') ? <a key={i} href={target}>{label}</a> : <Link key={i} to={target}>{label}</Link>;
    }
    return part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part;
  });
}
