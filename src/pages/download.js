import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { Rich, t } from '@site/src/i18n';
import Screens from '@site/src/components/Screens';
import Icon from '@site/src/components/Download/icons';
import { RELEASES, dateText, sizeText, useIsArm, useRelease, useSystem } from '@site/src/components/Download/release';
import styles from './download.module.css';

const PLAY = 'https://play.google.com/store/apps/details?id=com.jeedomconnect.app';
const APP_STORE = 'https://apps.apple.com/fr/app/jeeconnect/id1566533727';
const MARKET = 'https://market.jeedom.com/index.php?v=d&p=market_display&id=4077';

// [fichier, nom, pour quels appareils]
const APKS = [
  ['arm64', 'arm64-v8a', 'Téléphones et tablettes récents : le bon choix presque toujours.'],
  ['arm32', 'armeabi-v7a', 'Appareils anciens, en 32 bits.'],
  ['x64', 'x86_64', 'Émulateurs et quelques appareils Intel.'],
  ['universal', 'Universel', 'Tous les appareils, mais bien plus lourd.'],
];
const COMPUTERS = [
  ['x64', 'PC', 'Ordinateur Intel ou AMD, 64 bits.'],
  ['arm64', 'Raspberry Pi', 'Raspberry Pi 4, 400, 5 et 500, avec un système 64 bits et un bureau.'],
];
const PACKAGES = [
  ['deb', '.deb', 'Debian, Ubuntu, Mint, Raspberry Pi OS.'],
  ['targz', '.tar.gz', 'Les autres distributions.'],
];
const LINUX_FILES = { x64: { deb: 'deb', targz: 'targz' }, arm64: { deb: 'debPi', targz: 'targzPi' } };

const NAMES = { windows: 'Windows', macos: 'macOS', linux: 'Linux' };
const mainFile = { windows: 'windows', macos: 'macos', linux: 'deb' };

function Button({ to, icon, isPlain, children, detail }) {
  return (
    <Link className={clsx(styles.button, isPlain && styles.plain)} href={to}>
      <Icon name={icon} size={22} />
      <span>{children}</span>
      {detail && <small>{detail}</small>}
    </Link>
  );
}

/** Bouton d'un fichier de GitHub : son état tant qu'il n'est pas publié */
function FileButton({ release, file, icon = 'download', isPlain, children }) {
  const found = release.files[file];
  if (found) return <Button to={found.url} icon={icon} isPlain={isPlain} detail={sizeText(found.size)}>{children}</Button>;
  if (release.status === 'failed') return <Button to={RELEASES} icon="github" isPlain>{t('Voir sur GitHub')}</Button>;
  return <span className={styles.soon}>{release.status === 'loading' ? t('Recherche…') : t('Bientôt disponible')}</span>;
}

function HeroButtons({ system, release }) {
  const others = <a className={styles.others} href="#appareils">{t('Tous les appareils')}</a>;
  if (system === 'android') {
    return <><Button to={PLAY} icon="play">{t('Installer depuis Google Play')}</Button>{others}</>;
  }
  if (system === 'ios') {
    return <><Button to={APP_STORE} icon="apple">{t("Installer depuis l'App Store")}</Button>{others}</>;
  }
  const file = release.files[mainFile[system]];
  if (file && system === 'linux') return <Button to="#appareils" icon="linux">{t('Choisir la version Linux')}</Button>;
  if (file) {
    return (
      <><Button to={file.url} icon={system === 'macos' ? 'apple' : system} detail={sizeText(file.size)}>
        {t('Télécharger pour {system}', { system: NAMES[system] })}
      </Button>{others}</>
    );
  }
  return (
    <>
      <Button to={PLAY} icon="play">Google Play</Button>
      <Button to={APP_STORE} icon="apple">App Store</Button>
      {others}
    </>
  );
}

function Hero({ system, release }) {
  const { currentLocale } = useDocusaurusContext().i18n;
  const isWaiting = release.status === 'ready' && NAMES[system] && !release.files[mainFile[system]];
  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.heroInside)}>
        <div className={styles.heroText}>
          <h1>{t('Votre maison, sur tous vos écrans')}</h1>
          <p>
            {t('Téléphone, tablette, ordinateur, voiture : JeeConnect pilote votre Jeedom partout. Gratuitement.')}
          </p>
          <div className={styles.heroButtons}><HeroButtons system={system} release={release} /></div>
          <p className={styles.version}>
            {release.version ? (
              <>Version {release.version}, {dateText(release.date, currentLocale)} · <Link to="/docs/changelog/stable">{t('Nouveautés')}</Link></>
            ) : <Link to="/docs/changelog/stable">{t('Nouveautés de la dernière version')}</Link>}
            {isWaiting && <><br />{t('La version {system} arrive bientôt.', { system: NAMES[system] })}</>}
          </p>
        </div>
        <Screens />
      </div>
    </header>
  );
}

function Card({ icon, title, needs, isHere, children, buttons }) {
  return (
    <article className={clsx(styles.card, isHere && styles.here)}>
      <div className={styles.cardHead}>
        <span className={styles.disc}><Icon name={icon} size={30} /></span>
        <div>
          <h3>{t(title)}</h3>
          <small>{t(needs)}</small>
        </div>
        {isHere && <span className={styles.badge}>{t('Votre appareil')}</span>}
      </div>
      <div className={styles.cardText}>{children}</div>
      <div className={styles.cardButtons}>{buttons}</div>
    </article>
  );
}

/** Un choix parmi plusieurs, et à quoi correspond celui qui est pris */
function Choice({ label, name, options, value, onChange }) {
  return (
    <fieldset className={styles.choice}>
      <legend>{label}</legend>
      <div>
        {options.map(([key, text]) => (
          <label key={key}>
            <input type="radio" name={name} value={key} checked={key === value} onChange={() => onChange(key)} />
            <span>{t(text)}</span>
          </label>
        ))}
      </div>
      <small>{t(options.find(([key]) => key === value)[2])}</small>
    </fieldset>
  );
}

function AndroidCard({ isHere, release }) {
  const [apk, setApk] = React.useState('arm64');
  return (
    <Card
      icon="android" title="Android" needs="Android 7 ou plus récent, avec les services Google" isHere={isHere}
      buttons={<>
        <Button to={PLAY} icon="play">Google Play</Button>
        <FileButton release={release} file={apk} isPlain>APK</FileButton>
      </>}
    >
      <p>
        <Rich to={['/docs/documentation/intro#features']}>Sur Google Play, avec Android Auto. L'**APK** ajoute les SMS, le nombre de pas, le mot clé en arrière-plan... [Comparer les deux]</Rich>
      </p>
      <Choice label={t("Variante de l'APK")} name="apk" options={APKS} value={apk} onChange={setApk} />
    </Card>
  );
}

function LinuxCard({ isHere, release }) {
  const isArm = useIsArm();
  const [chosen, setComputer] = React.useState(null), [kind, setKind] = React.useState('deb');
  const computer = chosen ?? (isHere && isArm ? 'arm64' : 'x64');
  return (
    <Card
      icon="linux" title="Linux" needs="PC et Raspberry Pi, 64 bits" isHere={isHere}
      buttons={<FileButton release={release} file={LINUX_FILES[computer][kind]}>{t('Télécharger')}</FileButton>}
    >
      <Choice label={t('Ordinateur')} name="linux-computer" options={COMPUTERS} value={computer} onChange={setComputer} />
      <Choice label="Format" name="linux-package" options={PACKAGES} value={kind} onChange={setKind} />
    </Card>
  );
}

function Devices({ system, release }) {
  return (
    <section id="appareils" className={clsx('container', styles.section)}>
      <h2>{t('Choisissez votre appareil')}</h2>

      <div className={styles.phones}>
        <AndroidCard isHere={system === 'android'} release={release} />

        <Card
          icon="apple" title="iPhone et iPad" needs="iOS 16 ou plus récent" isHere={system === 'ios'}
          buttons={<Button to={APP_STORE} icon="apple">App Store</Button>}
        >
          <p>{t('Avec Apple CarPlay et les alertes critiques.')}</p>
        </Card>

        <aside className={styles.scan}>
          <img src={useBaseUrl('/img/download/qr.svg')} width={132} height={132} alt={t('QR code de cette page')} />
          <p><strong>{t('Sur votre téléphone')}</strong>{t("Scannez ce code pour ouvrir cette page et installer l'application.")}</p>
        </aside>
      </div>

      <div className={styles.computers}>
        <Card
          icon="windows" title="Windows" needs="Windows 10 ou 11, 64 bits" isHere={system === 'windows'}
          buttons={<>
            <FileButton release={release} file="windows">{t('Installateur')}</FileButton>
            <span className={styles.soon}>{t('Microsoft Store : bientôt disponible')}</span>
          </>}
        >
          <p>{t("S'installe sans mot de passe d'administrateur.")}</p>
        </Card>

        <Card
          icon="apple" title="macOS" needs="macOS 13 ou plus récent" isHere={system === 'macos'}
          buttons={<FileButton release={release} file="macos">{t('Application')}</FileButton>}
        >
          <p>{t('Le même fichier pour les Mac Intel et Apple.')}</p>
        </Card>

        <LinuxCard isHere={system === 'linux'} release={release} />
      </div>

      <div className={styles.car}>
        <span className={styles.disc}><Icon name="car" size={30} /></span>
        <p>
          <Rich to={['/docs/documentation/integration/car']}>**Et dans la voiture ?** Android Auto et Apple CarPlay sont compris dans l'application du téléphone (Google Play et App Store). Avec « Google intégré », installez JeeConnect depuis le Play Store de la voiture. [En savoir plus]</Rich>
        </p>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className={styles.band}>
      <div className={clsx('container', styles.section)}>
        <h2>{t('Prêt en trois étapes')}</h2>
        <ol className={styles.steps}>
          <li>
            <h3>{t('Le plugin')}</h3>
            <p>
              <Rich to={[MARKET]}>Installez le plugin depuis le [Market Jeedom], puis ajoutez un appareil. Il faut Jeedom 4.2 ou plus récent.</Rich>
            </p>
          </li>
          <li>
            <h3>{t("L'application")}</h3>
            <p>{t("Installez-la sur votre appareil. Le plugin et l'application portent le même numéro de version.")}</p>
          </li>
          <li>
            <h3>{t('La connexion')}</h3>
            <p>
              <Rich to={['/docs/documentation/firststeps']}>Scannez le QR code affiché par le plugin, ou saisissez l'adresse de votre Jeedom. [Suivre le guide]</Rich>
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function Help({ release }) {
  const { files } = release;
  return (
    <section className={clsx('container', styles.section, styles.help)}>
      <h2>{t("Aide à l'installation")}</h2>
      <div>
        <details>
          <summary>{t("Android : quel APK choisir, et comment l'installer ?")}</summary>
          <p>
            <Rich to={['#appareils']}>Gardez **arm64-v8a**, déjà choisi dans la carte [Android]. Si Android répond que l'application n'est pas compatible, prenez **Universel**.</Rich>
          </p>
          <p>
            {t("Ouvrez le fichier téléchargé et autorisez l'installation si Android le demande. Play Protect peut proposer d'analyser l'application : c'est normal pour une application installée hors du Play Store.")}
          </p>
          <p>
            {t("L'APK et la version de Google Play sont deux applications distinctes. Elles peuvent être installées ensemble, chacune avec son propre équipement dans le plugin.")}
          </p>
        </details>

        <details>
          <summary>{t('Windows : « Windows a protégé votre ordinateur »')}</summary>
          <p>
            <Rich>Ce message peut apparaître au premier lancement de l'installateur. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**.</Rich>
          </p>
        </details>

        <details>
          <summary>{t("macOS : installer l'application")}</summary>
          <p>
            <Rich>Ouvrez le fichier téléchargé, puis glissez **JeeConnect** dans le dossier **Applications** avant de l'ouvrir.</Rich>
          </p>
        </details>

        <details>
          <summary>{t("Linux : installer le paquet ou l'archive")}</summary>
          <p>{t('Debian 12, Ubuntu 22.04, Mint 21, Raspberry Pi OS 12 ou plus récents, dans le dossier du fichier téléchargé :')}</p>
          <pre><code>sudo apt install ./JeeConnect-*.deb</code></pre>
          <p>{t('Autres distributions :')}</p>
          <pre><code>tar -xzf JeeConnect-*.tar.gz{'\n'}cd jeedom-connect{'\n'}./install.sh</code></pre>
          <p>{t("Le script indique les bibliothèques à ajouter s'il en manque.")}</p>
        </details>

        <details>
          <summary>{t('Comment se font les mises à jour ?')}</summary>
          <p>
            {t("Par votre Store si l'application en vient. L'APK et les versions pour ordinateur cherchent elles-mêmes les nouvelles versions et vous proposent de les installer.")}
          </p>
        </details>

        <details>
          <summary>{t('Vérifier un fichier, ou retrouver une ancienne version')}</summary>
          <p>
            {files.sums ? <><Rich to={[files.sums.url]}>Les empreintes SHA-256 des fichiers sont dans [SHA256SUMS.txt].</Rich>{' '}</> : null}
            <Rich to={[RELEASES]}>Toutes les versions sont sur [GitHub].</Rich>
          </p>
        </details>

        <details>
          <summary>{t('Vous étiez bêta-testeur ?')}</summary>
          <p>
            <Rich to={['/docs/documentation/faq#qBeta']}>Il n'y a plus de version bêta depuis la 1.31.0 : une seule version, la même pour tout le monde. [Que faire ?]</Rich>
          </p>
        </details>
      </div>
    </section>
  );
}

export default function Download() {
  const release = useRelease(), system = useSystem();
  return (
    <Layout
      title={t('Téléchargement')}
      description={t('Télécharger JeeConnect pour Android, iPhone, iPad, Windows, macOS et Linux')}
    >
      <Hero system={system} release={release} />
      <main>
        <Devices system={system} release={release} />
        <Steps />
        <Help release={release} />
      </main>
    </Layout>
  );
}
