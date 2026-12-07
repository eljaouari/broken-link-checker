export default {
  lang: 'de', dir: 'ltr', locale: 'de_DE', path: '/de/', native: 'Deutsch',
  title: 'Kostenloser Broken Link Checker – Defekte Links auf Websites finden',
  description: 'Prüfen Sie Ihre Website mit unserem kostenlosen Open-Source-Tool auf defekte Links. Ohne Anmeldung, ohne Installation.',
  h1: 'Kostenloser Broken Link Checker',
  lead: 'Finden Sie defekte Links auf Ihrer Website mit unserem kostenlosen Open-Source-Onlinetool. Entdecken Sie tote Links und 404-Fehler. Ohne Anmeldung, ohne Installation.',
  trust: ['100 % kostenlos', 'Open Source', 'Ohne Anmeldung', 'Ohne Installation'],
  ogAlt: 'Kostenloser Broken Link Checker: tote Links und 404-Fehler auf Ihrer Website finden',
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
  nav: {home: 'Startseite', howItWorks: 'So funktioniert’s', faq: 'FAQ', blog: 'Blog', about: 'Über uns', privacy: 'Datenschutzerklärung', help: 'Hilfe und nützliche Links', feedback: 'Feedback senden', github: 'GitHub', sourceCode: 'Quellcode auf GitHub', license: 'MIT-Lizenz', contribute: 'Mitwirken', bugs: 'Fehler melden', menu: 'Menü', language: 'Sprache', en: ' (Englisch)', tagline: 'Ein kostenloser Open-Source-Checker für defekte Links. Ohne Anmeldung, ohne Installation.'},
  features: ['Scan einer ganzen Website (bis zu 100 Seiten) oder einer einzelnen Seite', 'Prüfung interner und externer Links', 'Optionale Prüfung von Bildern', 'Seite und Linktext jedes defekten Links', 'Folgt Weiterleitungen (bis zu 5)', 'Ignoriert Bot-Sperren (401, 403, 429, 999) bei externen Links', 'Bericht kopieren oder als CSV exportieren'],
  sections: [
    {id: 'how-to', h2: 'So prüfen Sie eine Website auf defekte Links', html: `
<ol>
<li><b>Geben Sie die URL Ihrer Website</b> in das Feld oben ein, zum Beispiel <code>beispiel.de</code>.</li>
<li><b>Wählen Sie den Umfang</b> unter „Prüfoptionen“: die ganze Website (das Tool folgt Ihren internen Links, bis zu 100 Seiten) oder nur diese Seite. Sie können auch externe Links und Bilder einbeziehen.</li>
<li><b>Klicken Sie auf „Links prüfen“.</b> Jeder gefundene Link wird getestet, sechs gleichzeitig, und der Fortschrittsbalken zeigt, wie viele noch übrig sind.</li>
<li><b>Beheben Sie, was der Bericht auflistet.</b> Jede Zeile zeigt die defekte URL, den Linktext, die Seite, auf der er vorkommt, und den Fehler. Kopieren Sie die Liste oder exportieren Sie sie als CSV.</li>
</ol>`},
    {id: 'why', h2: 'Warum unseren kostenlosen Broken Link Checker nutzen?', html: `
<ul class="feat">
<li><b>Kostenlos, ohne Anmeldung</b>Seite öffnen und Website prüfen. Kein Konto, keine Testphase, kein Bezahltarif.</li>
<li><b>Keine Installation</b>Funktioniert in jedem modernen Browser, auf dem Desktop und mobil. Unser Server ruft die Seiten für Sie ab.</li>
<li><b>Ganze Website oder eine Seite</b>Crawlen Sie bis zu 100 Seiten Ihrer Website oder testen Sie nur die eingegebene Seite.</li>
<li><b>Wo Sie korrigieren müssen</b>Jeder defekte Link wird mit seinem Linktext und der genauen Seite angezeigt, auf der er steht.</li>
<li><b>Weniger Fehlalarme</b>Weiterleitungen werden verfolgt, und externe Websites, die Bots blockieren (401, 403, 429, 999), gelten nicht als defekt.</li>
<li><b>Bericht exportieren</b>Kopieren Sie die Ergebnisse oder laden Sie sie als CSV-Datei für Ihre Tabellenkalkulation herunter.</li>
</ul>`},
    {id: 'what', h2: 'Was sind defekte Links?', html: `
<p>Ein defekter Link führt nicht dorthin, wohin er sollte. Beim Klicken erscheint ein Fehler statt der erwarteten Seite: meistens <b>404 Not Found</b>, manchmal <b>410 Gone</b>, ein Serverfehler (5xx) oder die Meldung „Website nicht erreichbar“, wenn die Domain nicht mehr existiert.</p>
<p>Links brechen, wenn eine Seite ohne Weiterleitung gelöscht oder verschoben wird, wenn eine URL falsch geschrieben ist, wenn eine Website ihre Struktur ändert oder wenn eine externe Website eingestellt wird. Selbst gut gepflegte Websites sammeln mit der Zeit tote Links an – deshalb lohnt sich eine regelmäßige Prüfung.</p>`},
    {id: 'seo', h2: 'Wie defekte Links die SEO beeinflussen', html: `
<p>Suchmaschinen entdecken Seiten, indem sie Links folgen. Laut <a href="{google}" hreflang="en">Googles Dokumentation zu HTTP-Statuscodes</a> (Englisch) indexiert Google keine URLs, die einen 4xx-Fehler liefern, und entfernt sie aus dem Index, falls sie zuvor indexiert waren. Ein Link auf eine solche URL führt Crawler in eine Sackgasse.</p>
<p>Defekte interne Links verhindern außerdem, dass Besucher die verlinkten Inhalte erreichen, und helfen Suchmaschinen nicht mehr, diese Seite zu finden. Wer sie korrigiert oder entfernte Seiten per <b>301-Weiterleitung</b> auf den besten Ersatz umleitet, hält seine Website gut crawlbar und angenehm nutzbar.</p>`},
    {id: 'open-source', h2: 'Ein Open-Source-Checker für defekte Links', html: `
<p>Der vollständige Quellcode dieses Tools, die Webseite und der kleine PHP-Dienst, der die Links abruft, ist auf <a href="{repo}">GitHub</a> unter der <a href="{license}">MIT-Lizenz</a> veröffentlicht. Sie können genau nachlesen, wie Links geprüft werden, das Tool auf Ihrem eigenen Server betreiben (PHP 7.4+ mit cURL-Erweiterung) und Verbesserungen vorschlagen.</p>
<p>Ein Problem gefunden? <a href="{issues}">Melden Sie einen Fehler</a>. Möchten Sie helfen? Lesen Sie den <a href="{contrib}">Leitfaden für Beiträge</a> (Englisch).</p>`}
  ],
  faqTitle: 'Häufig gestellte Fragen',
  faqMore: 'Weitere Fragen und Antworten (Englisch)',
  faq: [
    {q: 'Wie prüfe ich meine Website auf defekte Links?', a: 'Geben Sie die Adresse Ihrer Website in das Feld oben auf dieser Seite ein und klicken Sie auf „Links prüfen“. Das Tool liest Ihre Seiten, folgt Ihren internen Links (bis zu 100 Seiten), testet jeden gefundenen Link und listet jeden defekten Link mit der Seite auf, auf der er vorkommt.'},
    {q: 'Was ist ein Broken Link Checker?', a: 'Ein Tool, das jeden Link einer Seite oder Website aufruft und die fehlerhaften meldet, zum Beispiel Links, die einen 404-Fehler liefern oder auf eine nicht mehr existierende Domain zeigen.'},
    {q: 'Ist dieser Broken Link Checker wirklich kostenlos?', a: 'Ja. Es gibt keinen Bezahltarif, keine Testphase und keine Kreditkarte. Das Tool ist kostenlos, und sein Quellcode darf unter der MIT-Lizenz frei wiederverwendet werden.'},
    {q: 'Muss ich ein Konto erstellen?', a: 'Nein. Keine Anmeldung, kein Login: Seite öffnen, URL eingeben und die Prüfung starten.'},
    {q: 'Muss ich eine Software installieren?', a: 'Nein. Der Checker läuft in Ihrem Browser, und unser Server ruft die Seiten für Sie ab. Wenn Sie möchten, können Sie mit dem Code auf GitHub auch Ihre eigene Kopie betreiben.'},
    {q: 'Ist dieser Broken Link Checker Open Source?', a: 'Ja. Der vollständige Quellcode ist auf <a href="{repo}">GitHub</a> unter der MIT-Lizenz verfügbar.'},
    {q: 'Können defekte Links der SEO schaden?', a: 'Ja, das können sie. Google indexiert keine Seiten, die einen 4xx-Fehler liefern; Links dorthin führen Crawler in eine Sackgasse, und Besucher, die darauf klicken, sind enttäuscht. Defekte Links zu korrigieren oder entfernte Seiten per 301-Weiterleitung umzuleiten, hält Ihre Website gut crawlbar und nutzbar.'},
    {q: 'Was ist der Unterschied zwischen einem toten und einem defekten Link?', a: 'Beide Begriffe werden meist gleichbedeutend verwendet. „Toter Link“ bedeutet in der Regel, dass das Ziel endgültig verschwunden ist (Fehler 404 oder 410 oder eine abgelaufene Domain), während „defekter Link“ jeden nicht funktionierenden Link umfasst, auch Serverfehler und falsch geschriebene URLs. Bei externen Links meldet dieses Tool nur tote Links, um Fehlalarme durch Websites zu vermeiden, die automatische Anfragen blockieren.'},
    {q: 'Wie behebe ich defekte Links auf meiner Website?', a: 'Öffnen Sie die in der Spalte „Gefunden auf“ angegebene Seite, suchen Sie den Link anhand seines Textes und korrigieren Sie dann die URL, verweisen Sie auf eine funktionierende Seite oder entfernen Sie den Link. Wurde eine Seite Ihrer Website verschoben oder gelöscht, richten Sie eine 301-Weiterleitung von der alten URL auf den besten Ersatz ein. Starten Sie die Prüfung danach erneut.'}
  ]
};
