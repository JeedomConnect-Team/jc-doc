import { useEffect } from 'react';
import { useHistory, useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

/** Anciens liens vers une partie de la page qui a maintenant la sienne : `to` = { ancre: 'page#ancre' } */
export default function MovedAnchors({ to }) {
  const base = useBaseUrl('/docs/documentation/widgets/');
  const history = useHistory();
  const { hash } = useLocation();
  useEffect(() => {
    const target = to[decodeURIComponent(hash.slice(1))];
    if (target) history.replace(base + target);
  }, [hash]);
  return null;
}
