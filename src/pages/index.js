import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { t } from '@site/src/i18n';
import { LinkCard, LinkCards } from '@site/src/components/Widgets';
import site from './showcase.module.css';
import styles from './index.module.css';

const DOCS = '/docs/documentation';

const VIEWS = [
  ['media', 1004, t('Touchez'), t('Un appui sur l\'icône lance l\'action. Un appui à côté ouvre toutes les commandes.'),
    t('Grande vue d\'une enceinte : pochette, commandes de lecture et volume')],
  ['thermo', 950, t('Glissez'), t('La consigne, l\'intensité d\'une lampe ou un volet suivent votre doigt.'),
    t('Grande vue d\'un thermostat : la consigne se règle sur le cadran')],
  ['energy', 920, t('Suivez'), t('L\'affichage change en direct, dès que Jeedom reçoit une valeur.'),
    t('Grande vue de l\'énergie : le solaire, la batterie, la maison et le réseau')],
];

const FEATURES = [
  [`${DOCS}/widgets/catalogue`, 'widgets', 'Plus de 60 widgets', 'Lumières, volets, chauffage, énergie, alarme, caméras...'],
  [`${DOCS}/integration/notifications`, 'bell-outline', 'Notifications', 'Une photo, des boutons, une question : répondez d\'un geste'],
  [`${DOCS}/integration/car`, 'car-outline', 'Voiture', 'Android Auto, Apple CarPlay et Android intégré'],
  [`${DOCS}/integration/geoloc`, 'map-marker-radius-outline', 'Géolocalisation', 'La maison réagit quand vous partez ou arrivez'],
  [`${DOCS}/integration/speechRecognition`, 'microphone-outline', 'Voix', 'Parlez à Jeedom, avec un bouton ou un mot clé'],
  [`${DOCS}/app/preferences/security`, 'shield-lock-outline', 'Sécurité', 'Empreinte, visage ou code pour les actions sensibles'],
];

function Shot({ name, width, height, alt, isFirst }) {
  return (
    <img
      src={useBaseUrl(`/img/gallery/${name}.webp`)} alt={t(alt)} width={width} height={height}
      loading={isFirst ? 'eager' : 'lazy'} decoding="async"
    />
  );
}

function Phone({ name, alt, className }) {
  return <div className={clsx(site.phone, className)}><Shot name={name} width={822} height={1760} alt={alt} isFirst /></div>;
}

function Hero() {
  return (
    <header className={site.hero}>
      <div className={clsx('container', styles.hero)}>
        <div>
          <h1 className={styles.title}>{t('Votre maison Jeedom, à portée de main')}</h1>
          <p className={styles.lead}>
            {t('Lumières, volets, chauffage, caméras, scénarios : JeeConnect réunit tout dans des pages que vous composez vous-même.')}
          </p>
          <div className={styles.buttons}>
            <Link className={site.button} to="/download">{t('Télécharger')}</Link>
            <Link className={styles.second} to={`${DOCS}/intro`}>{t('Découvrir JeeConnect')}</Link>
          </div>
          <p className={styles.systems}>{t('Gratuit, sur Android, iPhone, iPad, Windows, macOS, Linux et en voiture.')}</p>
        </div>
        <div className={styles.phones}>
          <Phone name="pastel" alt="JeeConnect sur un téléphone : une chambre d'enfant aux couleurs pastel" />
          <Phone name="gradients" className={styles.front} alt="JeeConnect sur un téléphone : des vignettes en dégradés de couleurs" />
          <Phone name="lagoon" alt="JeeConnect sur un téléphone : la page de la piscine" />
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title={t('Votre maison Jeedom, sur tous vos écrans')}
      description={t("JeeConnect, l'application gratuite pour piloter Jeedom depuis un téléphone, une tablette, un ordinateur ou une voiture")}
    >
      <div className={site.page}>
        <Hero />
        <main>
          <section className={clsx('container', site.section)}>
            <h2>{t('Un geste suffit')}</h2>
            <p className={site.intro}>{t('Chaque widget se commande du bout du doigt, sans chercher le bon bouton.')}</p>
            <div className={styles.views}>
              {VIEWS.map(([name, height, title, text, alt]) => (
                <article key={name}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Shot name={`view-${name}`} width={720} height={height} alt={alt} />
                </article>
              ))}
            </div>
          </section>

          <section className={site.band}>
            <div className={clsx('container', site.section, styles.screens)}>
              <div className={site.tablet}>
                <Shot name="plan" width={1920} height={1200} alt="Une tablette murale : le plan de la maison, avec chaque widget posé dans sa pièce" />
              </div>
              <div>
                <h2>{t('À votre image')}</h2>
                <p>
                  {t("Le plan de la maison sur la tablette du salon, l'essentiel sur le téléphone, tout le reste sur l'ordinateur : chaque écran a ses pages, ses couleurs et sa disposition.")}
                </p>
                <p><Link to="/showcase">{t('Voir la galerie')}</Link></p>
              </div>
            </div>
          </section>

          <section className={clsx('container', site.section)}>
            <h2>{t("Plus qu'une télécommande")}</h2>
            <p className={site.intro}>{t('Jeedom vous prévient, vous écoute et vous suit en voiture.')}</p>
            <div className={styles.features}>
              <LinkCards>
                {FEATURES.map(([to, icon, title, text]) => <LinkCard key={to} to={to} icon={icon} title={t(title)}>{t(text)}</LinkCard>)}
              </LinkCards>
            </div>
          </section>

          <section className={site.band}>
            <div className={clsx('container', site.section, site.share)}>
              <h2>{t('Prêt à commencer ?')}</h2>
              <p>{t("Installez le plugin dans Jeedom, l'application sur votre appareil, puis scannez un QR code. Le guide vous accompagne jusqu'à votre première page.")}</p>
              <div className={clsx(styles.buttons, styles.centered)}>
                <Link className={site.button} to={`${DOCS}/firststeps`}>{t('Suivre le guide')}</Link>
                <Link className={styles.second} to="/docs/help">{t("Besoin d'aide ?")}</Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
