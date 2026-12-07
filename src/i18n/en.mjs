// English (reference language). Placeholders: {repo} {issues} {license} {contrib} {how} {faq} {google}
export default {
  lang: 'en', dir: 'ltr', locale: 'en_US', path: '/', native: 'English',
  title: 'Free Broken Link Checker – Check Broken Links on Your Website',
  description: 'Check broken links on your website with our free, open-source broken link checker. No signup, no installation required.',
  h1: 'Free Broken Link Checker',
  lead: 'Check broken links on your website with our free, open-source online tool. Find dead links and 404 errors. No signup, no installation required.',
  trust: ['100% Free', 'Open Source', 'No Signup', 'No Installation'],
  ogAlt: 'Free Broken Link Checker: find dead links and 404 errors on your website',
  ui: {
    skip: 'Skip to the checker', cardTitle: 'Check Broken Links on Your Website', inputLabel: 'URL of the website or page to check',
    options: 'Check options', scopeSite: 'Whole site (up to 100 pages)', scopePage: 'This page only',
    ext: 'Include external links', img: 'Also check images', stop: 'Stop', results: 'Results',
    statBroken: 'Broken links', statPages: 'Pages scanned', statLinks: 'Links checked',
    intro: 'These links are unreachable or return an error. Go to the pages where they appear to fix them.',
    copy: 'Copy', csv: 'Export CSV', thLink: 'Broken link', thPage: 'Found on', thError: 'Error', clean: 'No broken links',
    noscript: 'The checker needs JavaScript. Please enable it in your browser to check your links.'
  },
  js: {
    check: 'Check Broken Links', checking: 'Checking…', reading: 'Reading the page…',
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
  nav: {home: 'Home', howItWorks: 'How it works', faq: 'FAQ', blog: 'Blog', about: 'About', privacy: 'Privacy policy', help: 'Help and useful links', feedback: 'Send feedback', github: 'GitHub', sourceCode: 'Source code on GitHub', license: 'MIT License', contribute: 'Contribute', bugs: 'Report a bug', menu: 'Menu', language: 'Language', en: '', tagline: 'A free, open-source broken link checker. No signup, no installation.'},
  features: ['Scan a whole website (up to 100 pages) or a single page', 'Check internal and external links', 'Optionally check images', 'Show the page and link text of every broken link', 'Follow redirects (up to 5)', 'Ignore bot-blocking responses (401, 403, 429, 999) on external links', 'Copy the report or export it as CSV'],
  sections: [
    {id: 'how-to', h2: 'How to Check Broken Links on a Website', html: `
<ol>
<li><b>Enter your website URL</b> in the field above, for example <code>example.com</code>.</li>
<li><b>Choose the scope</b> in “Check options”: the whole site (the tool follows your internal links, up to 100 pages) or this page only. You can also include external links and images.</li>
<li><b>Click “Check Broken Links”.</b> Every link found is tested, six at a time, and the progress bar shows how many are left.</li>
<li><b>Fix what the report lists.</b> Each row shows the broken URL, its link text, the page where it appears and the error. Copy the list or export it as CSV to work through it.</li>
</ol>`},
    {id: 'why', h2: 'Why Use Our Free Broken Link Checker?', html: `
<ul class="feat">
<li><b>Free, no signup</b>Open the page and check your site. There is no account, no trial and no paid plan.</li>
<li><b>Nothing to install</b>It works in any modern browser, on desktop and mobile. Our server fetches the pages for you.</li>
<li><b>Whole site or one page</b>Crawl up to 100 pages of your site, or test just the page you entered.</li>
<li><b>Where to fix it</b>Every broken link comes with its link text and the exact page where it appears.</li>
<li><b>Fewer false alarms</b>Redirects are followed, and external sites that block bots (401, 403, 429, 999) aren't reported as broken.</li>
<li><b>Export your report</b>Copy the results or download them as a CSV file for your spreadsheet.</li>
</ul>`},
    {id: 'what', h2: 'What Are Broken Links?', html: `
<p>A broken link is a link that doesn't lead where it should. Clicking it shows an error instead of the expected page: most often <b>404 Not Found</b>, sometimes <b>410 Gone</b>, a server error (5xx), or a “site can't be reached” message when the domain no longer exists.</p>
<p>Links break when a page is deleted or moved without a redirect, when a URL is mistyped, when a website changes its structure, or when an external site shuts down. Even well-maintained sites collect dead links over time, which is why it helps to check them regularly.</p>`},
    {id: 'seo', h2: 'How Broken Links Affect SEO', html: `
<p>Search engines discover pages by following links. According to <a href="{google}">Google's documentation on HTTP status codes</a>, Google doesn't index URLs that return a 4xx error and removes them from its index if they were indexed before. A link pointing to such a URL leads crawlers to a dead end.</p>
<p>Broken internal links also mean visitors can't reach the content you linked to, and the link no longer helps search engines discover that page. Fixing them, or redirecting removed pages to their closest replacement with a <b>301 redirect</b>, keeps your site easy to crawl and pleasant to use.</p>`},
    {id: 'open-source', h2: 'Open Source Broken Link Checker', html: `
<p>The full source code of this tool, the web page and the small PHP service that fetches the links, is published on <a href="{repo}">GitHub</a> under the <a href="{license}">MIT License</a>. You can read exactly how links are checked, run it on your own server (PHP 7.4+ with the cURL extension), and suggest improvements.</p>
<p>Found a problem? <a href="{issues}">Report a bug</a>. Want to help? Read the <a href="{contrib}">contribution guide</a>.</p>`}
  ],
  faqTitle: 'Frequently Asked Questions',
  faqMore: 'More questions and answers',
  faq: [
    {q: 'How do I check broken links on my website?', a: 'Enter your website address in the field at the top of this page and click “Check Broken Links”. The tool reads your pages, follows your internal links (up to 100 pages), tests every link it finds and lists each broken one with the page where it appears.'},
    {q: 'What is a broken link checker?', a: 'It is a tool that requests every link on a page or a website and reports the ones that fail, for example links that return a 404 Not Found error or point to a domain that no longer exists.'},
    {q: 'Is this broken link checker completely free?', a: 'Yes. There is no paid plan, no trial and no credit card. The tool is free to use, and its source code is free to reuse under the MIT License.'},
    {q: 'Do I need to create an account?', a: 'No. There is no signup and no login: open the page, enter a URL and start the check.'},
    {q: 'Do I need to install any software?', a: 'No. The checker runs in your web browser and our server fetches the pages for you. If you prefer, you can also host your own copy using the code on GitHub.'},
    {q: 'Is this broken link checker open source?', a: 'Yes. The complete source code is available on <a href="{repo}">GitHub</a> under the MIT License.'},
    {q: 'Can broken links affect SEO?', a: 'They can. Google doesn\'t index pages that return a 4xx error, so links to them lead search engine crawlers to dead ends, and visitors who click them leave disappointed. Fixing broken links, or redirecting removed pages with a 301 redirect, keeps your site easy to crawl and to use.'},
    {q: 'What is the difference between a dead link and a broken link?', a: 'The two terms are mostly used as synonyms. “Dead link” usually means the target is gone for good (404 or 410 error, or an expired domain), while “broken link” covers any link that doesn\'t work, including server errors and mistyped URLs. For external links, this tool only reports dead links, to avoid false alarms from sites that block automated requests.'},
    {q: 'How do I fix broken links on my website?', a: 'Open the page listed in the “Found on” column, find the link by its text, then either correct the URL, point it to a working page, or remove it. If a page of your own site was moved or deleted, add a 301 redirect from the old URL to the best replacement. Run the check again to confirm everything is fixed.'}
  ]
};
