import { useEffect } from 'react';
import { useHistory, useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

/** Anciens liens vers une partie de la page qui a maintenant la sienne : `to` = { ancre: 'page#ancre' }, page de `dir` */
export default function MovedAnchors({ to, dir = 'widgets' }) {
  const base = useBaseUrl(`/docs/documentation/${dir}/`);
  const history = useHistory();
  const { hash } = useLocation();
  useEffect(() => {
    const target = to[decodeURIComponent(hash.slice(1))];
    if (target) history.replace(base + target);
  }, [hash]);
  return null;
}
