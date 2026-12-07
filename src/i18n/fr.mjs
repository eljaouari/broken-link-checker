export default {
  lang: 'fr', dir: 'ltr', locale: 'fr_FR', path: '/fr/', native: 'Français',
  title: 'Vérificateur de liens cassés gratuit – Testez les liens de votre site',
  description: 'Vérifiez les liens cassés de votre site avec notre outil gratuit et open source. Sans inscription, sans installation.',
  h1: 'Vérificateur de liens cassés gratuit',
  lead: 'Trouvez les liens cassés de votre site avec notre outil en ligne gratuit et open source. Repérez les liens morts et les erreurs 404. Sans inscription, sans installation.',
  trust: ['100 % gratuit', 'Open source', 'Sans inscription', 'Sans installation'],
  ogAlt: 'Vérificateur de liens cassés gratuit : trouvez les liens morts et les erreurs 404 de votre site',
  ui: {
    skip: 'Aller au vérificateur', cardTitle: 'Vérifiez les liens cassés de votre site', inputLabel: 'URL du site ou de la page à vérifier',
    options: 'Options de vérification', scopeSite: 'Tout le site (jusqu’à 100 pages)', scopePage: 'Cette page seulement',
    ext: 'Inclure les liens externes', img: 'Vérifier aussi les images', stop: 'Arrêter', results: 'Résultats',
    statBroken: 'Liens cassés', statPages: 'Pages analysées', statLinks: 'Liens vérifiés',
    intro: 'Ces liens sont inaccessibles ou renvoient une erreur. Allez sur les pages où ils apparaissent pour les corriger.',
    copy: 'Copier', csv: 'Exporter en CSV', thLink: 'Lien cassé', thPage: 'Trouvé sur', thError: 'Erreur', clean: 'Aucun lien cassé',
    noscript: 'Le vérificateur a besoin de JavaScript. Activez-le dans votre navigateur pour vérifier vos liens.'
  },
  js: {
    check: 'Vérifier les liens', checking: 'Vérification…', reading: 'Lecture de la page…',
    checkingN: 'Vérification · {done} / {all}', crawling: 'Exploration · {pages} · {links} trouvés',
    pages: {one: '{n} page', other: '{n} pages'}, links: {one: '{n} lien', other: '{n} liens'},
    invalidUrl: 'Saisissez une URL valide, par exemple exemple.fr', copied: 'Copié dans le presse-papiers',
    pageError: 'La page renvoie {code} ({reason}) : ses liens ne peuvent pas être lus.', unreachable: 'La page est inaccessible : {error}.',
    serviceDown: 'Le service de vérification ne répond pas. Réessayez dans un instant.',
    noLinks: 'Aucun lien à vérifier.', noLinksExt: 'Activez « Inclure les liens externes » dans les options pour en trouver davantage.',
    stopped: 'Analyse arrêtée avant la fin : les résultats sont partiels.', allGood: 'Tous les liens des {pages} analysées fonctionnent.',
    looking: 'Recherche des liens cassés…', linkText: 'Texte du lien : « {t} »', imgNoAlt: 'Image sans texte alternatif', linkNoText: 'Lien sans texte',
    times: ' · {n} fois', homepage: 'Page d’accueil', foundOn: 'Trouvé sur', error: 'Erreur',
    reasons: {400: 'Requête incorrecte', 404: 'Page introuvable', 405: 'Méthode non autorisée', 408: 'Délai de requête dépassé', 410: 'Page supprimée', 451: 'Indisponible pour raisons légales', 500: 'Erreur du serveur', 502: 'Passerelle incorrecte', 503: 'Site indisponible', 504: 'Délai de la passerelle dépassé'},
    errors: {'Domain not found': 'Domaine introuvable', 'Connection refused': 'Connexion refusée', 'Timed out': 'Délai dépassé', 'Invalid SSL certificate': 'Certificat SSL invalide', 'Too many redirects': 'Trop de redirections', 'Unreachable': 'Inaccessible', 'Internal address refused': 'Les adresses privées ou internes ne peuvent pas être vérifiées', 'Invalid URL': 'URL invalide', 'Unsupported protocol': 'Seuls les liens http et https peuvent être vérifiés', 'Port not allowed': 'Seuls les ports 80, 443, 8080 et 8443 peuvent être vérifiés', 'Too many checks, please wait a minute.': 'Trop de vérifications, patientez une minute.', 'URL missing or too long.': 'URL manquante ou trop longue.', 'Origin not allowed.': 'Origine non autorisée.', 'Checker service unavailable': 'Service de vérification indisponible', 'no response': 'aucune réponse'},
    csv: ['Page source', 'Titre de la page', 'Texte du lien', 'Contexte', 'Lien cassé', 'Code', 'Motif', 'Occurrences sur la page']
  },
  nav: {home: 'Accueil', howItWorks: 'Fonctionnement', faq: 'FAQ', blog: 'Blog', about: 'À propos', privacy: 'Politique de confidentialité', help: 'Aide et liens utiles', feedback: 'Envoyer un avis', github: 'GitHub', sourceCode: 'Code source sur GitHub', license: 'Licence MIT', contribute: 'Contribuer', bugs: 'Signaler un bug', menu: 'Menu', language: 'Langue', en: ' (en anglais)', tagline: 'Un vérificateur de liens cassés gratuit et open source. Sans inscription, sans installation.'},
  features: ['Analyse d’un site entier (jusqu’à 100 pages) ou d’une seule page', 'Vérification des liens internes et externes', 'Vérification des images en option', 'Page et texte de chaque lien cassé', 'Suivi des redirections (jusqu’à 5)', 'Réponses anti-robots (401, 403, 429, 999) ignorées pour les liens externes', 'Copie du rapport ou export CSV'],
  sections: [
    {id: 'how-to', h2: 'Comment vérifier les liens cassés d’un site', html: `
<ol>
<li><b>Saisissez l’URL de votre site</b> dans le champ ci-dessus, par exemple <code>exemple.fr</code>.</li>
<li><b>Choisissez la portée</b> dans « Options de vérification » : tout le site (l’outil suit vos liens internes, jusqu’à 100 pages) ou cette page seulement. Vous pouvez aussi inclure les liens externes et les images.</li>
<li><b>Cliquez sur « Vérifier les liens ».</b> Chaque lien trouvé est testé, six à la fois, et la barre de progression indique combien il en reste.</li>
<li><b>Corrigez ce que le rapport liste.</b> Chaque ligne montre l’URL cassée, le texte du lien, la page où il apparaît et l’erreur. Copiez la liste ou exportez-la en CSV pour la traiter.</li>
</ol>`},
    {id: 'why', h2: 'Pourquoi utiliser notre vérificateur de liens gratuit ?', html: `
<ul class="feat">
<li><b>Gratuit, sans inscription</b>Ouvrez la page et vérifiez votre site. Pas de compte, pas d’essai, pas d’offre payante.</li>
<li><b>Rien à installer</b>Fonctionne dans tout navigateur récent, sur ordinateur comme sur mobile. Notre serveur récupère les pages pour vous.</li>
<li><b>Tout le site ou une page</b>Explorez jusqu’à 100 pages de votre site, ou testez uniquement la page saisie.</li>
<li><b>Où corriger</b>Chaque lien cassé est accompagné de son texte et de la page exacte où il apparaît.</li>
<li><b>Moins de fausses alertes</b>Les redirections sont suivies, et les sites externes qui bloquent les robots (401, 403, 429, 999) ne sont pas signalés comme cassés.</li>
<li><b>Exportez votre rapport</b>Copiez les résultats ou téléchargez-les en CSV pour votre tableur.</li>
</ul>`},
    {id: 'what', h2: 'Qu’est-ce qu’un lien cassé ?', html: `
<p>Un lien cassé est un lien qui ne mène pas là où il devrait. En cliquant dessus, on obtient une erreur au lieu de la page attendue : le plus souvent <b>404 Not Found</b>, parfois <b>410 Gone</b>, une erreur serveur (5xx), ou un message « site inaccessible » quand le domaine n’existe plus.</p>
<p>Les liens se cassent quand une page est supprimée ou déplacée sans redirection, quand une URL est mal saisie, quand un site change de structure ou quand un site externe ferme. Même un site bien tenu accumule des liens morts avec le temps : d’où l’intérêt de les vérifier régulièrement.</p>`},
    {id: 'seo', h2: 'L’impact des liens cassés sur le SEO', html: `
<p>Les moteurs de recherche découvrent les pages en suivant les liens. D’après la <a href="{google}" hreflang="en">documentation de Google sur les codes HTTP</a> (en anglais), Google n’indexe pas les URL qui renvoient une erreur 4xx et les retire de son index si elles y figuraient. Un lien vers une telle URL mène les robots dans une impasse.</p>
<p>Un lien interne cassé empêche aussi vos visiteurs d’atteindre le contenu visé, et ne permet plus aux moteurs de découvrir cette page. Les corriger, ou rediriger les pages supprimées vers leur meilleur remplacement avec une <b>redirection 301</b>, garde votre site facile à explorer et agréable à utiliser.</p>`},
    {id: 'open-source', h2: 'Un vérificateur de liens cassés open source', html: `
<p>Le code source complet de cet outil, la page web et le petit service PHP qui récupère les liens, est publié sur <a href="{repo}">GitHub</a> sous <a href="{license}">licence MIT</a>. Vous pouvez lire exactement comment les liens sont vérifiés, l’héberger sur votre propre serveur (PHP 7.4+ avec l’extension cURL) et proposer des améliorations.</p>
<p>Un problème ? <a href="{issues}">Signalez un bug</a>. Envie d’aider ? Lisez le <a href="{contrib}">guide de contribution</a> (en anglais).</p>`}
  ],
  faqTitle: 'Questions fréquentes',
  faqMore: 'Plus de questions et réponses (en anglais)',
  faq: [
    {q: 'Comment vérifier les liens cassés de mon site ?', a: 'Saisissez l’adresse de votre site dans le champ en haut de cette page et cliquez sur « Vérifier les liens ». L’outil lit vos pages, suit vos liens internes (jusqu’à 100 pages), teste chaque lien trouvé et liste chaque lien cassé avec la page où il apparaît.'},
    {q: 'Qu’est-ce qu’un vérificateur de liens cassés ?', a: 'C’est un outil qui interroge chaque lien d’une page ou d’un site et signale ceux qui échouent, par exemple les liens qui renvoient une erreur 404 ou pointent vers un domaine qui n’existe plus.'},
    {q: 'Ce vérificateur de liens est-il entièrement gratuit ?', a: 'Oui. Il n’y a ni offre payante, ni essai, ni carte bancaire. L’outil est gratuit, et son code source est réutilisable librement sous licence MIT.'},
    {q: 'Dois-je créer un compte ?', a: 'Non. Pas d’inscription ni de connexion : ouvrez la page, saisissez une URL et lancez la vérification.'},
    {q: 'Dois-je installer un logiciel ?', a: 'Non. Le vérificateur fonctionne dans votre navigateur et notre serveur récupère les pages pour vous. Vous pouvez aussi héberger votre propre copie avec le code publié sur GitHub.'},
    {q: 'Ce vérificateur de liens est-il open source ?', a: 'Oui. Le code source complet est disponible sur <a href="{repo}">GitHub</a> sous licence MIT.'},
    {q: 'Les liens cassés nuisent-ils au SEO ?', a: 'Ils peuvent. Google n’indexe pas les pages qui renvoient une erreur 4xx : les liens qui y mènent conduisent les robots dans une impasse, et les visiteurs qui cliquent repartent déçus. Corriger les liens cassés, ou rediriger les pages supprimées avec une redirection 301, garde votre site facile à explorer et à utiliser.'},
    {q: 'Quelle est la différence entre un lien mort et un lien cassé ?', a: 'Les deux termes sont surtout employés comme synonymes. « Lien mort » désigne en général une cible disparue pour de bon (erreur 404 ou 410, domaine expiré), tandis que « lien cassé » couvre tout lien qui ne fonctionne pas, y compris les erreurs serveur et les URL mal saisies. Pour les liens externes, cet outil ne signale que les liens morts, afin d’éviter les fausses alertes des sites qui bloquent les requêtes automatiques.'},
    {q: 'Comment corriger les liens cassés de mon site ?', a: 'Ouvrez la page indiquée dans la colonne « Trouvé sur », repérez le lien grâce à son texte, puis corrigez l’URL, faites-la pointer vers une page qui fonctionne, ou supprimez le lien. Si une page de votre site a été déplacée ou supprimée, ajoutez une redirection 301 de l’ancienne URL vers le meilleur remplacement. Relancez ensuite la vérification pour confirmer.'}
  ]
};
