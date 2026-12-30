import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './showcase.module.css';

const FORUM = 'https://community.jeedom.com/t/montrez-vos-creations-sur-lappli/58184';
const PREFS = '/docs/documentation/app/preferences';
const WIDGETS = '/docs/documentation/widgets/types';

const PHONES = [
  ['night', 'Nuit étoilée', <>Des vignettes, une image de fond et des <Link to={`${PREFS}/interface/theme`}>tuiles transparentes</Link>.</>],
  ['lagoon', 'Lagon', <>La piscine sur une seule page, avec des <Link to={`${PREFS}/interface/theme`}>tuiles très arrondies</Link>.</>],
  ['energy', 'Énergie', <>Thème sombre et accent doré autour du widget <Link to={`${WIDGETS}/energy`}>Énergie</Link>.</>],
  ['pastel', 'Chambre d\'enfant', <>Palette de <Link to={`/docs/documentation/widgets/apparence`}>couleurs douces</Link> sur un fond pastel.</>],
  ['cinema', 'Soirée cinéma', <>Un <Link to="/docs/documentation/app/interface/backgroundPicker">dégradé</Link> violet, la télécommande et la lumière tamisée.</>],
  ['kitchen', 'Cuisine', <>Minuteurs, électroménager et tons chauds, <Link to={`${WIDGETS}/timer`}>compte à rebours</Link> compris.</>],
  ['classic', 'Style classique', <>Les images et les curseurs de toujours, avec le <Link to={`/docs/documentation/widgets/apparence`}>style Classique</Link>.</>],
  ['winter', 'Noël', <>Un fond pour les fêtes et ses <Link to={`${PREFS}/interface/pref-background`}>flocons animés</Link>.</>],
  ['family', 'Famille', <>Qui est là, l'<Link to={`${WIDGETS}/calendar`}>agenda</Link> du jour et la voiture sur la carte.</>],
  ['security', 'Sécurité', <>La <Link to={`${WIDGETS}/camera`}>caméra</Link>, l'alarme et les serrures, en vert sur fond noir.</>],
  ['mono', 'Monochrome', <>Une <Link to={`/docs/documentation/widgets/apparence`}>palette unie</Link>, des angles droits et rien de trop.</>],
  ['forest', 'Jardin', <>Tondeuse, arrosage et <Link to={`${WIDGETS}/air-quality`}>qualité de l'air</Link> dans la brume du matin.</>],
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
    `${PREFS}/menusWidgets/advancedGrid`, 'La grille avancée'],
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
      src={useBaseUrl(`/img/gallery/${name}.webp`)} alt={alt} width={width} height={height}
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
    <Layout title="Galerie" description="Des idées pour personnaliser JeeConnect : ambiances, grandes vues, tablettes et ordinateurs">
      <div ref={page} className={styles.page}>
        <header className={styles.hero}>
          <div className={clsx('container', styles.heroInside)}>
            <div className={styles.heroText}>
              <h1>Une application, votre style</h1>
              <p>
                Fonds, couleurs, formes, disposition&nbsp;: tout se règle, écran par écran.
                Voici de quoi vous donner des idées.
              </p>
              <Link className={styles.button} href={FORUM}>Voir les créations de la communauté</Link>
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
            <h2>Ambiances</h2>
            <p className={styles.intro}>La même maison, douze visages. Cliquez sur une image pour l'agrandir.</p>
            <ul className={styles.phones}>
              {PHONES.map(([name, title, text]) => (
                <li key={name}>
                  <Phone name={name} alt={`JeeConnect sur un téléphone, ambiance « ${title} »`} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.band}>
            <div className={clsx('container', styles.section)}>
              <h2>Grandes vues</h2>
              <p className={styles.intro}>
                Un appui sur un widget, et toutes ses commandes sont là.{' '}
                <Link to={`/docs/documentation/widgets/apparence`}>Découvrir le style Dynamique</Link>
              </p>
              <div className={styles.views}>
                {VIEWS.map(([name, height, alt]) => <Shot key={name} name={`view-${name}`} width={720} height={height} alt={alt} />)}
              </div>
            </div>
          </section>

          <section className={clsx('container', styles.section)}>
            <h2>Sur grand écran</h2>
            <p className={styles.intro}>Une tablette au mur ou l'ordinateur du bureau : la place en plus sert vraiment.</p>
            <div className={styles.screens}>
              {SCREENS.map(([name, width, height, title, text, to, link]) => (
                <article key={name}>
                  <div className={styles.screen}><Shot name={name} width={width} height={height} alt={`${title}. ${text}`} /></div>
                  <h3>{title}</h3>
                  <p>{text} <Link to={to}>{link}</Link></p>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.band}>
            <div className={clsx('container', styles.section, styles.share)}>
              <h2>Et chez vous ?</h2>
              <p>Ces images viennent d'une maison de démonstration. Montrez la vôtre sur le forum, ou piochez-y d'autres idées.</p>
              <Link className={styles.button} href={FORUM}>Montrer ma création</Link>
              <small className={styles.credit}>Carte de l'ambiance Famille : © les contributeurs d'<Link href="https://www.openstreetmap.org/copyright">OpenStreetMap</Link></small>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
