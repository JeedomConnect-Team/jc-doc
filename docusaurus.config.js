// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

import { themes as prismThemes } from 'prism-react-renderer';
import { widgets } from './src/data/widgets.json';
import rehypeChangelog from './src/rehype/changelog.js';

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
  tagline: 'Votre maison Jeedom, sur tous vos écrans',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://jeedomconnect-team.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/jc-doc/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'jeedomconnect-team', // Usually your GitHub org/user name.
  projectName: 'jc-doc', // Usually your repo name.
  deploymentBranch: 'build',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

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
        language: 'fr',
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
            label: 'Tutoriels',
          },
          {
            type: 'docSidebar',
            sidebarId: 'changelogSidebar',
            position: 'left',
            label: 'Changelog',
          },
          { to: '/download', label: 'Téléchargement', position: 'left' },
          { to: '/showcase', label: 'Galerie', position: 'left' },
          {
            to: '/docs/help',
            label: 'A l\'aide',
            position: 'right',
          },
          {
            to: '/docs/donate',
            label: 'Nous soutenir',
            position: 'right',
          },
          {
            href: 'https://github.com/jeedomconnect-team/JeedomConnect',
            label: 'GitHub',
            position: 'right',
          },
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
                label: 'Téléchargement',
                to: '/download',
              },
              {
                label: 'Licence',
                to: '/license',
              },
              {
                label: 'Politique de confidentialité',
                to: '/privacy',
              }
            ],
          },
          {
            title: 'Jeedom',
            items: [
              {
                label: 'Community Jeedom',
                href: 'https://community.jeedom.com/tag/plugin-jeedomconnect',
              },
              {
                label: 'Market Jeedom',
                href: 'https://market.jeedom.com/index.php?v=d&p=market_display&id=4077',
              }
            ],
          },
          {
            title: 'Plus',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/jeedomconnect-team/JeedomConnect',
              },
              {
                label: 'APK Versions',
                href: 'https://github.com/jeedomconnect-team/JeedomConnect/releases',
              },
              {
                label: 'Nous soutenir',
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
