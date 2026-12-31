import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { Rich, t } from '@site/src/i18n';
import styles from './showcase.module.css';

const FORUM = 'https://community.jeedom.com/t/montrez-vos-creations-sur-lappli/58184';
const APP = '/docs/documentation/app';
const WIDGETS = '/docs/documentation/widgets/types';

const PHONES = [
  ['night', 'Nuit étoilée', 'Des vignettes, une image de fond et des [tuiles transparentes].', `${APP}/apparence/theme`],
  ['lagoon', 'Lagon', 'La piscine sur une seule page, avec des [tuiles très arrondies].', `${APP}/apparence/theme`],
  ['energy', 'Énergie', 'Thème sombre et accent doré autour du widget [Énergie].', `${WIDGETS}/energy`],
  ['pastel', "Chambre d'enfant", 'Palette de [couleurs douces] sur un fond pastel.', '/docs/documentation/widgets/apparence'],
  ['cinema', 'Soirée cinéma', 'Un [dégradé] violet, la télécommande et la lumière tamisée.', `${APP}/apparence/arriere-plans`],
  ['kitchen', 'Cuisine', 'Minuteurs, électroménager et tons chauds, [compte à rebours] compris.', `${WIDGETS}/timer`],
  ['classic', 'Style classique', 'Les images et les curseurs de toujours, avec le [style Classique].', '/docs/documentation/widgets/apparence'],
  ['winter', 'Noël', 'Un fond pour les fêtes et ses [flocons animés].', `${APP}/apparence/fond-ecran#animations`],
  ['family', 'Famille', "Qui est là, l'[agenda] du jour et la voiture sur la carte.", `${WIDGETS}/calendar`],
  ['security', 'Sécurité', "La [caméra], l'alarme et les serrures, en vert sur fond noir.", `${WIDGETS}/camera`],
  ['mono', 'Monochrome', 'Une [palette unie], des angles droits et rien de trop.', '/docs/documentation/widgets/apparence'],
  ['forest', 'Jardin', "Tondeuse, arrosage et [qualité de l'air] dans la brume du matin.", `${WIDGETS}/air-quality`],
];

const VIEWS = [
  ['wheel', 1156, 'Lumière en couleur : la roue des couleurs et les couleurs favorites'],
  ['media', 1004, 'Lecteur multimédia : pochette, commandes de lecture et volume'],
  ['shutter', 1284, 'Store à lamelles : position, boutons et inclinaison des lamelles'],
  ['weather', 878, 'Météo : conditions actuelles et prévisions sur quatre jours'],
  ['tv', 1220, 'Télécommande de télévision'],
  ['energy', 920, 'Énergie : le solaire, la batterie, la maison et le réseau'],
  ['thermo', 950, 'Thermostat : la consigne se règle sur le cadran'],
  ['fan', 1002, 'Ventilateur : vitesse et oscillation'],
];

const SCREENS = [
  ['plan', 1920, 1200, 'Le plan de la maison', 'Une image de votre plan en fond, et chaque widget posé dans sa pièce.',
    `${APP}/mise-en-page/grille-avancee`, 'La grille avancée'],
  ['desk', 2160, 1290, 'Sur l\'ordinateur', 'Les menus à gauche, trois cartes par ligne et le bilan d\'énergie en pleine largeur.',
    '/download', 'Télécharger pour ordinateur'],
  ['rooms', 1770, 1185, 'Une page par pièce', 'L\'application la prépare toute seule, avec les widgets rangés par famille.',
    '/docs/documentation/app/pages/rooms', 'La page Pièces'],
  ['agenda', 1770, 1185, 'L\'agenda de la maison', 'Au jour, à la semaine ou au mois, avec une couleur par agenda.',
    `${WIDGETS}/calendar`, 'Le widget Agenda'],
];

function Shot({ name, width, height, alt, isFirst }) {
  return (
    <img
      src={useBaseUrl(`/img/gallery/${name}.webp`)} alt={t(alt)} width={width} height={height}
      loading={isFirst ? 'eager' : 'lazy'} decoding="async" data-zoom
    />
  );
}

function Phone({ name, alt, className, isFirst }) {
  return <div className={clsx(styles.phone, className)}><Shot name={name} width={822} height={1760} alt={alt} isFirst={isFirst} /></div>;
}

export default function Showcase() {
  const page = React.useRef(null);

  React.useEffect(() => {
    let zoom, isGone = false;
    import('medium-zoom').then(({ default: mediumZoom }) => {
      if (isGone) return;
      zoom = mediumZoom(page.current.querySelectorAll('img[data-zoom]'), { margin: 24, background: 'rgb(8 20 30 / 92%)' });
    });
    return () => {
      isGone = true;
      zoom?.detach();
    };
  }, []);

  return (
    <Layout title={t('Galerie')} description={t('Des idées pour personnaliser JeeConnect : ambiances, grandes vues, tablettes et ordinateurs')}>
      <div ref={page} className={styles.page}>
        <header className={styles.hero}>
          <div className={clsx('container', styles.heroInside)}>
            <div className={styles.heroText}>
              <h1>{t('Une application, votre style')}</h1>
              <p>
                {t('Fonds, couleurs, formes, disposition : tout se règle, écran par écran. Voici de quoi vous donner des idées.')}
              </p>
              <Link className={styles.button} href={FORUM}>{t('Voir les créations de la communauté')}</Link>
            </div>
            <div className={styles.devices}>
              <div className={styles.tablet}>
                <Shot name="wall" width={1920} height={1200} alt="Tablette murale : horloge, météo, alarme, volets et énergie" isFirst />
              </div>
              <Phone name="sunset" className={styles.left} alt="Téléphone : l'accueil sur un coucher de soleil" isFirst />
              <Phone name="gradients" className={styles.right} alt="Téléphone : des vignettes en dégradés de couleurs" isFirst />
            </div>
          </div>
        </header>

        <main>
          <section className={clsx('container', styles.section)}>
            <h2>{t('Ambiances')}</h2>
            <p className={styles.intro}>{t("La même maison, douze visages. Cliquez sur une image pour l'agrandir.")}</p>
            <ul className={styles.phones}>
              {PHONES.map(([name, title, text, to]) => (
                <li key={name}>
                  <Phone name={name} alt={t('JeeConnect sur un téléphone, ambiance « {title} »', { title: t(title) })} />
                  <h3>{t(title)}</h3>
                  <p><Rich to={[to]}>{text}</Rich></p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.band}>
            <div className={clsx('container', styles.section)}>
              <h2>{t('Grandes vues')}</h2>
              <p className={styles.intro}>
                <Rich to={['/docs/documentation/widgets/apparence']}>Un appui sur un widget, et toutes ses commandes sont là. [Découvrir le style Dynamique]</Rich>
              </p>
              <div className={styles.views}>
                {VIEWS.map(([name, height, alt]) => <Shot key={name} name={`view-${name}`} width={720} height={height} alt={alt} />)}
              </div>
            </div>
          </section>

          <section className={clsx('container', styles.section)}>
            <h2>{t('Sur grand écran')}</h2>
            <p className={styles.intro}>{t("Une tablette au mur ou l'ordinateur du bureau : la place en plus sert vraiment.")}</p>
            <div className={styles.screens}>
              {SCREENS.map(([name, width, height, title, text, to, link]) => (
                <article key={name}>
                  <div className={styles.screen}><Shot name={name} width={width} height={height} alt={`${t(title)}. ${t(text)}`} /></div>
                  <h3>{t(title)}</h3>
                  <p>{t(text)} <Link to={to}>{t(link)}</Link></p>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.band}>
            <div className={clsx('container', styles.section, styles.share)}>
              <h2>{t('Et chez vous ?')}</h2>
              <p>{t("Ces images viennent d'une maison de démonstration. Montrez la vôtre sur le forum, ou piochez-y d'autres idées.")}</p>
              <Link className={styles.button} href={FORUM}>{t('Montrer ma création')}</Link>
              <small className={styles.credit}><Rich to={['https://www.openstreetmap.org/copyright']}>Carte de l'ambiance Famille : © les contributeurs d'[OpenStreetMap]</Rich></small>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
