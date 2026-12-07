export default {
  lang: 'fr', dir: 'ltr', locale: 'fr_FR', path: '/fr/', native: 'Français',
  title: 'Vérificateur de liens cassés gratuit – Sans inscription & open source',
  description: 'Vérifiez les liens cassés de votre site avec notre outil gratuit et open source. Sans inscription, sans installation.',
  h1: 'Vérificateur de liens cassés gratuit',
  lead: 'Trouvez les liens cassés de votre site avec notre outil en ligne gratuit et open source. Repérez les liens morts et les erreurs 404. Sans inscription, sans installation.',
  ogAlt: 'Vérificateur de liens cassés gratuit : trouvez les liens morts et les erreurs 404 de votre site',
  banner: 'Voir ce site en français',
  ui: {
    skip: 'Aller au vérificateur', cardTitle: 'Vérifiez les liens cassés de votre site', inputLabel: 'URL du site ou de la page à vérifier',
    options: 'Options de vérification', scopeSite: 'Tout le site (jusqu’à 200 pages)', scopePage: 'Cette page seulement',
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
  nav: {home: 'Accueil', howItWorks: 'Fonctionnement', faq: 'FAQ', blog: 'Blog', about: 'À propos', privacy: 'Politique de confidentialité', help: 'Aide et liens utiles', feedback: 'Envoyer un avis', github: 'GitHub', sourceCode: 'Code source sur GitHub', license: 'Licence MIT', contribute: 'Contribuer', bugs: 'Signaler un bug', menu: 'Menu', language: 'Langue', en: ' (en anglais)', close: 'Fermer'},
  features: ['Analyse d’un site entier (jusqu’à 200 pages) ou d’une seule page', 'Vérification des liens internes et externes', 'Vérification des images en option', 'Page et texte de chaque lien cassé', 'Suivi des redirections (jusqu’à 5)', 'Réponses anti-robots (401, 403, 429, 999) ignorées pour les liens externes', 'Copie du rapport ou export CSV']
};
