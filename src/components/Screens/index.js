import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import { t } from '@site/src/i18n';
import styles from './styles.module.css';

function Screen({ name, width, height, alt }) {
  return (
    <ThemedImage
      alt={alt}
      width={width}
      height={height}
      zoom="false"
      sources={{
        light: useBaseUrl(`/img/download/${name}-light.webp`),
        dark: useBaseUrl(`/img/download/${name}-dark.webp`),
      }}
    />
  );
}

/** L'application sur un ordinateur et, devant, sur un téléphone, dans le thème de la page */
export default function Screens({ className }) {
  return (
    <div className={clsx(styles.devices, className)}>
      <div className={styles.computer}>
        <div className={styles.titleBar}><span>JeeConnect</span><i /><i /><i /></div>
        <Screen name="desktop" width={1440} height={832} alt={t('JeeConnect sur un ordinateur : la page du séjour')} />
      </div>
      <div className={styles.phone}>
        <Screen name="phone" width={560} height={1212} alt={t('JeeConnect sur un téléphone : la page Énergie')} />
      </div>
    </div>
  );
}
