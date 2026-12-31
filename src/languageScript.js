/**
 * Langue du site, choisie avant l'affichage de la page : celle que le visiteur a prise dans le menu, sinon la
 * première de son navigateur qui est disponible, sinon l'anglais. Il arrive ainsi sur la même page dans sa langue,
 * aussi avec les liens de l'application et du plugin, qui mènent toujours aux pages françaises.
 *
 * Fonction écrite telle quelle dans chaque page (docusaurus.config.js, headTags) : elle ne doit rien utiliser d'autre
 * que ses paramètres, et rester compréhensible par un vieux navigateur.
 */
function chooseLanguage(current, base) {
  var KEY = 'jc-doc-language';
  var path = window.location.pathname;
  var english = base + 'en/';
  // ces pages contiennent déjà les deux langues, et les robots voient chaque page dans sa langue
  if (/\/(privacy|license)(\.html)?\/?$/.test(path) || /bot|crawl|spider|slurp|preview|externalhit|lighthouse/i.test(navigator.userAgent)) return;
  try {
    var wanted = window.localStorage.getItem(KEY);
    document.addEventListener('click', function (event) {
      var link = event.target.closest && event.target.closest('a[lang]');
      if (link) window.localStorage.setItem(KEY, link.lang);
    }, true);
    if (!wanted) {
      var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'fr'];
      for (var i = 0; i < languages.length && !wanted; i++) {
        var language = languages[i].slice(0, 2).toLowerCase();
        if (language === 'fr' || language === 'en') wanted = language;
      }
      wanted = wanted || 'en';
    }
    // une adresse anglaise affichée par la page française : la page introuvable de GitHub
    if (wanted === current || (current === 'fr' && path.indexOf(english) === 0)) return;
    var page = path.slice((current === 'fr' ? base : english).length);
    window.location.replace((wanted === 'fr' ? base : english) + page + window.location.search + window.location.hash);
  } catch (error) {
    // stockage refusé par le navigateur : le choix du menu serait perdu, on ne change rien
  }
}

module.exports = (current, base) => `(${chooseLanguage})(${JSON.stringify(current)}, ${JSON.stringify(base)});`;
