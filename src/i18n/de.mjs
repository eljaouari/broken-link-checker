export default {
  lang: 'de', dir: 'ltr', locale: 'de_DE', path: '/de/', native: 'Deutsch',
  title: 'Kostenloser Broken Link Checker – Defekte Links auf Websites finden',
  description: 'Prüfen Sie Ihre Website mit unserem kostenlosen Open-Source-Tool auf defekte Links. Ohne Anmeldung, ohne Installation.',
  h1: 'Kostenloser Broken Link Checker',
  lead: 'Finden Sie defekte Links auf Ihrer Website mit unserem kostenlosen Open-Source-Onlinetool. Entdecken Sie tote Links und 404-Fehler. Ohne Anmeldung, ohne Installation.',
  ogAlt: 'Kostenloser Broken Link Checker: tote Links und 404-Fehler auf Ihrer Website finden',
  banner: 'Diese Website auf Deutsch ansehen',
  ui: {
    skip: 'Zum Link-Checker springen', cardTitle: 'Prüfen Sie Ihre Website auf defekte Links', inputLabel: 'URL der Website oder Seite, die geprüft werden soll',
    options: 'Prüfoptionen', scopeSite: 'Ganze Website (bis zu 100 Seiten)', scopePage: 'Nur diese Seite',
    ext: 'Externe Links einbeziehen', img: 'Auch Bilder prüfen', stop: 'Stopp', results: 'Ergebnisse',
    statBroken: 'Defekte Links', statPages: 'Gescannte Seiten', statLinks: 'Geprüfte Links',
    intro: 'Diese Links sind nicht erreichbar oder liefern einen Fehler. Öffnen Sie die Seiten, auf denen sie vorkommen, um sie zu korrigieren.',
    copy: 'Kopieren', csv: 'Als CSV exportieren', thLink: 'Defekter Link', thPage: 'Gefunden auf', thError: 'Fehler', clean: 'Keine defekten Links',
    noscript: 'Der Link-Checker benötigt JavaScript. Bitte aktivieren Sie es in Ihrem Browser, um Ihre Links zu prüfen.'
  },
  js: {
    check: 'Links prüfen', checking: 'Prüfung läuft…', reading: 'Seite wird gelesen…',
    checkingN: 'Prüfung · {done} / {all}', crawling: 'Crawling · {pages} · {links} gefunden',
    pages: {one: '{n} Seite', other: '{n} Seiten'}, links: {one: '{n} Link', other: '{n} Links'},
    invalidUrl: 'Geben Sie eine gültige URL ein, zum Beispiel beispiel.de', copied: 'In die Zwischenablage kopiert',
    pageError: 'Die Seite liefert {code} ({reason}), daher können ihre Links nicht gelesen werden.', unreachable: 'Die Seite ist nicht erreichbar: {error}.',
    serviceDown: 'Der Prüfdienst antwortet nicht. Bitte versuchen Sie es gleich noch einmal.',
    noLinks: 'Keine Links zu prüfen.', noLinksExt: 'Aktivieren Sie „Externe Links einbeziehen“ in den Optionen, um mehr zu finden.',
    stopped: 'Scan vorzeitig gestoppt: Die Ergebnisse sind unvollständig.', allGood: 'Alle Links auf den gescannten {pages} funktionieren.',
    looking: 'Suche nach defekten Links…', linkText: 'Linktext: „{t}“', imgNoAlt: 'Bild ohne Alternativtext', linkNoText: 'Link ohne Text',
    times: ' · {n}-mal', homepage: 'Startseite', foundOn: 'Gefunden auf', error: 'Fehler',
    reasons: {400: 'Ungültige Anfrage', 404: 'Seite nicht gefunden', 405: 'Methode nicht erlaubt', 408: 'Zeitüberschreitung der Anfrage', 410: 'Seite entfernt', 451: 'Aus rechtlichen Gründen nicht verfügbar', 500: 'Serverfehler', 502: 'Fehlerhaftes Gateway', 503: 'Website nicht verfügbar', 504: 'Gateway-Zeitüberschreitung'},
    errors: {'Domain not found': 'Domain nicht gefunden', 'Connection refused': 'Verbindung abgelehnt', 'Timed out': 'Zeitüberschreitung', 'Invalid SSL certificate': 'Ungültiges SSL-Zertifikat', 'Too many redirects': 'Zu viele Weiterleitungen', 'Unreachable': 'Nicht erreichbar', 'Internal address refused': 'Private oder interne Adressen können nicht geprüft werden', 'Invalid URL': 'Ungültige URL', 'Unsupported protocol': 'Nur http- und https-Links können geprüft werden', 'Port not allowed': 'Nur die Ports 80, 443, 8080 und 8443 können geprüft werden', 'Too many checks, please wait a minute.': 'Zu viele Prüfungen, bitte warten Sie eine Minute.', 'URL missing or too long.': 'URL fehlt oder ist zu lang.', 'Origin not allowed.': 'Herkunft nicht erlaubt.', 'Checker service unavailable': 'Prüfdienst nicht verfügbar', 'no response': 'keine Antwort'},
    csv: ['Verweisende Seite', 'Seitentitel', 'Linktext', 'Kontext', 'Defekter Link', 'Code', 'Grund', 'Vorkommen auf der Seite']
  },
  nav: {home: 'Startseite', howItWorks: 'So funktioniert’s', faq: 'FAQ', blog: 'Blog', about: 'Über uns', privacy: 'Datenschutzerklärung', help: 'Hilfe und nützliche Links', feedback: 'Feedback senden', github: 'GitHub', sourceCode: 'Quellcode auf GitHub', license: 'MIT-Lizenz', contribute: 'Mitwirken', bugs: 'Fehler melden', menu: 'Menü', language: 'Sprache', en: ' (Englisch)', close: 'Schließen'},
  features: ['Scan einer ganzen Website (bis zu 100 Seiten) oder einer einzelnen Seite', 'Prüfung interner und externer Links', 'Optionale Prüfung von Bildern', 'Seite und Linktext jedes defekten Links', 'Folgt Weiterleitungen (bis zu 5)', 'Ignoriert Bot-Sperren (401, 403, 429, 999) bei externen Links', 'Bericht kopieren oder als CSV exportieren']
};
