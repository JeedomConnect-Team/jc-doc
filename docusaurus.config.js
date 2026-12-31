// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

import { themes as prismThemes } from 'prism-react-renderer';
import { widgets } from './src/data/widgets.json';
import rehypeChangelog from './src/rehype/changelog.js';
import languageScript from './src/languageScript.js';
import lunr from 'lunr';

// Chaque langue est construite à son tour, avec sa propre lecture de ce fichier (et de sidebars.js)
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE === 'en' ? 'en' : 'fr';
const tr = (french, english) => (locale === 'en' ? english : french);
const BASE = '/jc-doc/';

// Recherche en anglais : mêmes séparateurs qu'en français (patches/, lunr.fr.js et tokenize.js)
lunr.tokenizer.separator = /[-\s'\u2019/()\[\]\u00AB\u00BB"\u201C\u201D\u2026,;:!?]+/;
if (locale === 'en' && !lunr.stemmer.keepsWord) {
  // le mot entier est rangé dans l'index à côté de sa racine : un mot en cours de frappe est trouvé
  const { stemmer } = lunr;
  lunr.stemmer = (token) => {
    const stem = stemmer(token.clone());
    return stem.toString() === token.toString() ? token : [token, stem];
  };
  // sous le même nom, seul écrit dans l'index : le navigateur garde la racine d'origine pour les mots cherchés
  Object.assign(lunr.stemmer, { label: stemmer.label, keepsWord: true });
}

// Adresses d'avant la rubrique Widgets. L'application et le plugin déjà installés ouvrent
// plugin/types/widgets/<type>, plugin/types/widgets et plugin/types/composants : à garder.
const DOCS = '/docs/documentation';
const redirects = [
  ...widgets.map(({ type }) => ({ from: `${DOCS}/plugin/types/widgets/${type}`, to: `${DOCS}/widgets/types/${type}` })),
  { from: ['', '/widgets', '/types'].map((page) => `${DOCS}/plugin/types${page}`), to: `${DOCS}/widgets` },
  { from: `${DOCS}/plugin/types/composants`, to: `${DOCS}/widgets/composants` },
  { from: `${DOCS}/app/preferences/interface/widgetStyle`, to: `${DOCS}/widgets/apparence` },
  { from: `${DOCS}/app/preferences/menusWidgets/widgets`, to: `${DOCS}/widgets/creer` },
  ...[
    ['preferences/interface/pref-background', 'apparence/fond-ecran'],
    ['preferences/interface/headerBar', 'apparence/barre-du-haut'],
    ['preferences/interface/menuOptions', 'apparence/menus'],
    ['preferences/interface/widgetOptions', 'apparence/widgets'],
    ['preferences/interface/theme', 'apparence/theme'],
    ['preferences/interface/display', 'apparence/ecran'],
    ['interface/backgroundPicker', 'apparence/arriere-plans'],
    ['preferences/menusWidgets/menus', 'mise-en-page/menus'],
    ['preferences/menusWidgets/advancedGrid', 'mise-en-page/grille-avancee'],
    ['home/intro', 'interface'],
    ['intro', 'connexion'],
  ].map(([from, to]) => ({ from: `${DOCS}/app/${from}`, to: `${DOCS}/app/${to}` })),
];

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'JeeConnect',
  tagline: tr('Votre maison Jeedom, sur tous vos écrans', 'Your Jeedom home, on all your screens'),
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://jeedomconnect-team.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: BASE,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'jeedomconnect-team', // Usually your GitHub org/user name.
  projectName: 'jc-doc', // Usually your repo name.
  deploymentBranch: 'build',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Français à la racine, anglais dans /en/ : pages dans i18n/en, textes du code dans i18n/en/code.json
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    localeConfigs: {
      fr: { label: 'Français', htmlLang: 'fr' },
      en: { label: 'English', htmlLang: 'en' },
    },
  },
  headTags: [{ tagName: 'script', attributes: {}, innerHTML: languageScript(locale, BASE) }],

  plugins: [
    require.resolve('docusaurus-plugin-image-zoom'),
    ['@docusaurus/plugin-client-redirects', { redirects }],
  ],

  // Moteur de recherche : index construit avec le site, rien n'est envoyé ailleurs.
  // Le français (apostrophes, mots en cours de frappe) est réglé par les correctifs de patches/.
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        language: locale,
        docsDir: tr('docs', 'i18n/en/docusaurus-plugin-content-docs/current'),
        indexBlog: false,
        indexPages: true,
        ignoreFiles: ['license'],
        hashed: 'filename',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        searchResultContextMaxLength: 70,
        explicitSearchResultPath: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            "https://github.com/jeedomconnect-team/jc-doc/edit/main/",
          editLocalizedFiles: true,
          rehypePlugins: [rehypeChangelog],
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css')
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      zoom: {
        // CSS selector to apply the plugin to, defaults to '.markdown img'
        selector: '.markdown img:not([zoom="false"])',
        background: {
          light: 'rgb(255, 255, 255)',
          dark: 'rgb(27, 27, 29)',
        },
        // Optional medium-zoom options
        // see: https://www.npmjs.com/package/medium-zoom#options
        config: {
          margin: 24,
          //background: '#BADA55',
          //scrollOffset: 0,
          //container: '#zoom-container',
          //template: '#zoom-template',
        },
      },
      // Replace with your project's social card
      image: 'img/social-card.png',
      navbar: {
        title: 'JeeConnect',
        logo: {
          alt: 'Logo JeeConnect',
          src: 'img/jeedomConnect.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docSidebar',
            position: 'left',
            label: 'Documentation',
          },
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: tr('Tutoriels', 'Tutorials'),
          },
          {
            type: 'docSidebar',
            sidebarId: 'changelogSidebar',
            position: 'left',
            label: 'Changelog',
          },
          { to: '/download', label: tr('Téléchargement', 'Download'), position: 'left' },
          { to: '/showcase', label: tr('Galerie', 'Gallery'), position: 'left' },
          {
            to: '/docs/help',
            label: tr('A l\'aide', 'Help'),
            position: 'right',
          },
          {
            to: '/docs/donate',
            label: tr('Nous soutenir', 'Support us'),
            position: 'right',
          },
          {
            href: 'https://github.com/jeedomconnect-team/JeedomConnect',
            label: 'GitHub',
            position: 'right',
          },
          { type: 'localeDropdown', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Pages',
            items: [
              {
                label: 'Documentation',
                to: '/docs/documentation/intro',
              },
              {
                label: tr('Téléchargement', 'Download'),
                to: '/download',
              },
              {
                label: tr('Licence', 'License'),
                to: '/license',
              },
              {
                label: tr('Politique de confidentialité', 'Privacy policy'),
                to: '/privacy',
              }
            ],
          },
          {
            title: 'Jeedom',
            items: [
              {
                label: tr('Community Jeedom', 'Jeedom Community'),
                href: 'https://community.jeedom.com/tag/plugin-jeedomconnect',
              },
              {
                label: tr('Market Jeedom', 'Jeedom Market'),
                href: 'https://market.jeedom.com/index.php?v=d&p=market_display&id=4077',
              }
            ],
          },
          {
            title: tr('Plus', 'More'),
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/jeedomconnect-team/JeedomConnect',
              },
              {
                label: tr('Versions APK', 'APK versions'),
                href: 'https://github.com/jeedomconnect-team/JeedomConnect/releases',
              },
              {
                label: tr('Nous soutenir', 'Support us'),
                to: '/docs/donate',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} JeeConnect.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

module.exports = config;
