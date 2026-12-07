// English (reference language). Placeholders: {repo} {issues} {license} {contrib} {how} {faq} {google}
export default {
  lang: 'en', dir: 'ltr', locale: 'en_US', path: '/', native: 'English',
  title: 'Free Broken Link Checker – No Signup, No Installation & Open Source',
  description: 'Check broken links on your website with our free, open-source broken link checker. No signup, no installation required.',
  h1: 'Free Broken Link Checker',
  lead: 'Check broken links on your website with our free, open-source online tool. Find dead links and 404 errors. No signup, no installation required.',
  ogAlt: 'Free Broken Link Checker: find dead links and 404 errors on your website',
  banner: 'View this site in English',
  ui: {
    skip: 'Skip to the checker', cardTitle: 'Check broken links on your website', inputLabel: 'URL of the website or page to check',
    options: 'Check options', scopeSite: 'Whole site (up to 100 pages)', scopePage: 'This page only',
    ext: 'Include external links', img: 'Also check images', stop: 'Stop', results: 'Results',
    statBroken: 'Broken links', statPages: 'Pages scanned', statLinks: 'Links checked',
    intro: 'These links are unreachable or return an error. Go to the pages where they appear to fix them.',
    copy: 'Copy', csv: 'Export CSV', thLink: 'Broken link', thPage: 'Found on', thError: 'Error', clean: 'No broken links',
    noscript: 'The checker needs JavaScript. Please enable it in your browser to check your links.'
  },
  js: {
    check: 'Check broken links', checking: 'Checking…', reading: 'Reading the page…',
    checkingN: 'Checking · {done} / {all}', crawling: 'Crawling · {pages} · {links} found',
    pages: {one: '{n} page', other: '{n} pages'}, links: {one: '{n} link', other: '{n} links'},
    invalidUrl: 'Enter a valid URL, for example example.com', copied: 'Copied to clipboard',
    pageError: "The page returns {code} ({reason}), so its links can't be read.", unreachable: 'The page is unreachable: {error}.',
    serviceDown: "The checker service isn't responding. Please try again in a moment.",
    noLinks: 'No links to check.', noLinksExt: 'Turn on “Include external links” in the options to find more.',
    stopped: 'Scan stopped early: results are partial.', allGood: 'Every link on the {pages} scanned works correctly.',
    looking: 'Looking for broken links…', linkText: 'Link text: “{t}”', imgNoAlt: 'Image without alt text', linkNoText: 'Link without text',
    times: ' · {n} times', homepage: 'Homepage', foundOn: 'Found on', error: 'Error',
    reasons: {400: 'Bad request', 404: 'Page not found', 405: 'Method not allowed', 408: 'Request timeout', 410: 'Page removed', 451: 'Unavailable for legal reasons', 500: 'Server error', 502: 'Bad gateway', 503: 'Site unavailable', 504: 'Gateway timeout'},
    errors: {'Domain not found': 'Domain not found', 'Connection refused': 'Connection refused', 'Timed out': 'Timed out', 'Invalid SSL certificate': 'Invalid SSL certificate', 'Too many redirects': 'Too many redirects', 'Unreachable': 'Unreachable', 'Internal address refused': 'Private or internal addresses cannot be checked', 'Invalid URL': 'Invalid URL', 'Unsupported protocol': 'Only http and https links can be checked', 'Port not allowed': 'Only ports 80, 443, 8080 and 8443 can be checked', 'Too many checks, please wait a minute.': 'Too many checks, please wait a minute.', 'URL missing or too long.': 'URL missing or too long.', 'Origin not allowed.': 'Origin not allowed.', 'Checker service unavailable': 'Checker service unavailable', 'no response': 'no response'},
    csv: ['Referring page', 'Page title', 'Anchor text', 'Context', 'Broken link', 'Code', 'Reason', 'Occurrences on page']
  },
  nav: {home: 'Home', howItWorks: 'How it works', faq: 'FAQ', blog: 'Blog', about: 'About', privacy: 'Privacy policy', help: 'Help and useful links', feedback: 'Send feedback', github: 'GitHub', sourceCode: 'Source code on GitHub', license: 'MIT License', contribute: 'Contribute', bugs: 'Report a bug', menu: 'Menu', language: 'Language', en: '', close: 'Close'},
  features: ['Scan a whole website (up to 100 pages) or a single page', 'Check internal and external links', 'Optionally check images', 'Show the page and link text of every broken link', 'Follow redirects (up to 5)', 'Ignore bot-blocking responses (401, 403, 429, 999) on external links', 'Copy the report or export it as CSV']
};
