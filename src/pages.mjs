// English-only pages. Placeholders: {repo} {issues} {license} {contrib} {google} {home}
export const updated = '2026-12-07';

export const faqPage = {
  path: '/faq/', nav: 'faq',
  title: 'Broken Link Checker FAQ – How the Free Tool Works',
  description: 'Answers about our free broken link checker: what counts as broken, page limits, redirects, images, JavaScript links, exports and privacy.',
  h1: 'Broken Link Checker FAQ',
  intro: 'Answers about what the checker does, what it reports and its limits.',
  faq: [
    {q: 'How do I check broken links on my website?', a: 'Enter your website address in the field at the top of the <a href="/">homepage</a> and click “Check broken links”. The tool reads your pages, follows your internal links (up to 200 pages), tests every link it finds and lists each broken one with the page where it appears.'},
    {q: 'What is a broken link checker?', a: 'It is a tool that requests every link on a page or a website and reports the ones that fail, for example links that return a 404 Not Found error or point to a domain that no longer exists.'},
    {q: 'Is this broken link checker completely free?', a: 'Yes. There is no paid plan, no trial and no credit card. The tool is free to use, and its source code is free to reuse under the MIT License.'},
    {q: 'Do I need to create an account?', a: 'No. There is no signup and no login: open the page, enter a URL and start the check.'},
    {q: 'Do I need to install any software?', a: 'No. The checker runs in your web browser and our server fetches the pages for you. If you prefer, you can also host your own copy using the code on GitHub.'},
    {q: 'Is this broken link checker open source?', a: 'Yes. The complete source code is available on <a href="{repo}">GitHub</a> under the MIT License.'},
    {q: 'Can broken links affect SEO?', a: 'They can. Google doesn\'t index pages that return a 4xx error, so links to them lead search engine crawlers to dead ends, and visitors who click them leave disappointed. Fixing broken links, or redirecting removed pages with a 301 redirect, keeps your site easy to crawl and to use.'},
    {q: 'What is the difference between a dead link and a broken link?', a: 'The two terms are mostly used as synonyms. “Dead link” usually means the target is gone for good (404 or 410 error, or an expired domain), while “broken link” covers any link that doesn\'t work, including server errors and mistyped URLs. For external links, this tool only reports dead links, to avoid false alarms from sites that block automated requests.'},
    {q: 'How do I fix broken links on my website?', a: 'Open the page listed in the “Found on” column, find the link by its text, then either correct the URL, point it to a working page, or remove it. If a page of your own site was moved or deleted, add a 301 redirect from the old URL to the best replacement. Run the check again to confirm everything is fixed.'},
    {q: 'How many pages can it scan?', a: 'In “Whole site” mode the checker reads up to 200 pages of your website, starting from the URL you enter and following the internal links it finds. Every link on those pages is then checked, including links to pages beyond the 100th. In “This page only” mode, only the page you entered is read.'},
    {q: 'Which links are checked?', a: 'Every <code>&lt;a href&gt;</code> link that uses http or https. Links to <code>mailto:</code>, <code>tel:</code>, <code>javascript:</code> in-page anchors (<code>#section</code>) and Cloudflare\'s own <code>/cdn-cgi/</code> addresses (such as its e-mail protection links) are skipped, and the part after <code>#</code> is ignored. A <code>&lt;base&gt;</code> tag is respected when resolving relative links. With “Also check images”, the <code>src</code> of every <code>&lt;img&gt;</code> is checked too.'},
    {q: 'Which pages does the crawler follow?', a: 'Only pages on the same host as the page you entered (with or without <code>www.</code>). Links to files such as PDF, images, archives, CSS or JavaScript are checked but not opened as pages.'},
    {q: 'What counts as a broken link?', a: 'For links to your own site: any 4xx or 5xx error, except 401, 403, 429 and 999, plus domains that don\'t exist. For external links: only 404 Not Found, 410 Gone and domains that don\'t exist. External sites often answer automated requests with other errors even though the page works in a browser, so those are not reported, to avoid false alarms. A link that fails is checked a second time, two seconds later, and reported only if it fails again.'},
    {q: 'Why isn\'t a link that returns 403 reported?', a: 'Many sites (social networks in particular) refuse requests that don\'t come from a logged-in browser and answer 401, 403, 429 or the non-standard 999. The page usually works fine for your visitors, so reporting it would be a false alarm.'},
    {q: 'Are timeouts and SSL errors reported?', a: 'No. Only “Domain not found” is reported among network errors, because a slow server or a certificate problem can be temporary or specific to our server. If you suspect such a link, open it in your browser.'},
    {q: 'Does it follow redirects?', a: 'Yes, up to 5 redirects per link. A link that redirects to a working page is not reported. When a redirect chain ends on an error, the link is judged on that final response.'},
    {q: 'Does it find links added by JavaScript?', a: 'No. The checker reads the HTML your server sends, like a search engine\'s first pass, and doesn\'t run the page\'s scripts. Links that only appear after JavaScript runs are not found.'},
    {q: 'Can it check pages behind a login?', a: 'No. It can only read pages that are publicly accessible without a password or cookie.'},
    {q: 'How long can a check take?', a: 'Each request waits at most 10 seconds, and six requests run at the same time. The total time depends on the number of links and on how fast the checked sites respond. You can stop the scan at any time and keep the partial results.'},
    {q: 'Is there a usage limit?', a: 'To protect the service, each visitor can send up to 3,000 requests per minute to the checker, which is more than a normal scan needs. Pages larger than 3 MB are only read up to that size.'},
    {q: 'Can I export the results?', a: 'Yes. “Copy” puts the list on your clipboard, grouped by page. “Export CSV” downloads a file with the referring page, its title, the link text, the surrounding sentence, the broken URL, the status code, the reason and the number of occurrences.'},
    {q: 'What do the error codes mean?', a: '<b>404</b>: the page doesn\'t exist. <b>410</b>: the page was removed on purpose. <b>500</b>, <b>502</b>, <b>503</b>, <b>504</b>: the server failed or is unavailable. <b>DNS</b>: the domain name doesn\'t exist (anymore).'},
    {q: 'Does the checker respect robots.txt?', a: 'No. It is not a search engine: it only requests the pages and links you ask it to check, once per scan, from our server.'},
    {q: 'Can I run it on my own server?', a: 'Yes. Download the code from <a href="{repo}">GitHub</a>, upload the files to any web host with PHP 7.4 or newer and the cURL extension, and open the page. The README explains the details.'},
    {q: 'What do you do with the URLs I check?', a: 'See the <a href="/privacy/">privacy page</a> for exactly what is processed and logged.'}
  ]
};

export const pages = [
  {
    path: '/how-it-works/', nav: 'howItWorks',
    title: 'How Our Broken Link Checker Works – Crawling, Checks and Limits',
    description: 'What happens when you check a website for broken links: how pages are crawled, how each link is tested, what counts as broken, and the limits.',
    h1: 'How the Broken Link Checker Works',
    html: `
<p>This page describes exactly what happens after you click “Check broken links”. Everything here comes from the <a href="{repo}">source code</a>, which you can read yourself.</p>
<section>
<h2>1. Reading the first page</h2>
<p>Your browser asks our server to fetch the URL you entered. The server downloads the page (up to 3 MB, 10 seconds at most), follows up to 5 redirects, and sends the HTML back to your browser.</p>
</section>
<section>
<h2>2. Finding the links</h2>
<p>Your browser parses the HTML and collects every <code>&lt;a href&gt;</code> link, and every <code>&lt;img src&gt;</code> if you chose to check images. It ignores <code>mailto:</code>, <code>tel:</code> and <code>javascript:</code> links and in-page anchors, respects the <code>&lt;base&gt;</code> tag, and records each link's text and the sentence around it. External links are included unless you turn them off. Scripts on the page are not executed.</p>
</section>
<section>
<h2>3. Crawling the site</h2>
<p>In “Whole site” mode, links to other pages of the same host (with or without <code>www.</code>) are added to the queue, up to 200 pages in total. Links to files (PDF, images, archives, CSS, JavaScript…) are checked but not read as pages. Six pages are fetched at the same time.</p>
</section>
<section>
<h2>4. Checking each link</h2>
<p>Each unique URL is checked once, even if it appears on many pages. The server first sends a lightweight <code>HEAD</code> request; if the answer is an error code, it retries with <code>GET</code>, because many servers answer <code>HEAD</code> badly. Redirects are followed, up to 5. Only the status code is kept: the content of linked pages is not downloaded.</p>
</section>
<section>
<h2>5. Deciding what is broken</h2>
<table>
<thead><tr><th>Result</th><th>Link to your site</th><th>External link</th></tr></thead>
<tbody>
<tr><td>404, 410</td><td>Broken</td><td>Broken</td></tr>
<tr><td>Other 4xx, 5xx</td><td>Broken</td><td>Not reported</td></tr>
<tr><td>401, 403, 429, 999</td><td>Not reported</td><td>Not reported</td></tr>
<tr><td>Domain not found</td><td>Broken</td><td>Broken</td></tr>
<tr><td>Timeout, SSL or connection error</td><td>Not reported</td><td>Not reported</td></tr>
<tr><td>Redirect to a working page</td><td>OK</td><td>OK</td></tr>
</tbody>
</table>
<p>The aim is a short list you can trust: codes that sites commonly send to bots, and errors that may be temporary, are left out.</p>
</section>
<section>
<h2>6. The report</h2>
<p>Each broken link is listed with its URL, its link text, the page where it appears and the error. The report is built in your browser. You can copy it, grouped by page, or export it as a CSV file that also includes the page title, the surrounding sentence and the number of occurrences.</p>
</section>
<section>
<h2>Limits and safeguards</h2>
<ul>
<li>Up to 200 pages per scan, 10 seconds per request, 3 MB per page, 5 redirects per link.</li>
<li>Only http and https on ports 80, 443, 8080 and 8443.</li>
<li>Private and internal network addresses are refused, at every redirect.</li>
<li>Requests from other websites are blocked, and each visitor is limited to 3,000 requests per minute.</li>
<li>Links added by JavaScript and pages behind a login can't be checked.</li>
</ul>
<p><a class="cta" href="/">Check your website now</a></p>
</section>`
  },
  {
    path: '/about/', nav: 'about',
    title: 'About Free Broken Link Checker – Free and Open Source',
    description: 'Free Broken Link Checker is a free, open-source tool to find dead links and 404 errors on any website, with no signup and no installation.',
    h1: 'About Free Broken Link Checker',
    html: `
<p>Free Broken Link Checker is a simple online tool that finds the broken links on a website and shows exactly where to fix them. It is free, it needs no account and no installation, and its code is open source.</p>
<section>
<h2>Why this tool exists</h2>
<p>Many link checkers ask you to sign up, install a plugin or a desktop program, or stop after a handful of links unless you pay. This one aims to answer a single question, “which links on my site are broken, and where?”, in the browser, in a minute.</p>
</section>
<section>
<h2>Principles</h2>
<ul>
<li><b>Useful results first.</b> Only links that are clearly broken are reported, with the page and link text you need to fix them.</li>
<li><b>Free and without signup.</b> No account, no email, no paid plan.</li>
<li><b>Transparent.</b> The complete code is public, so anyone can check how it works and what it does with the URLs it receives.</li>
<li><b>Light.</b> One page, a small script, no tracking or analytics scripts.</li>
</ul>
</section>
<section>
<h2>Open source</h2>
<p>The project is published on <a href="{repo}">GitHub</a> under the <a href="{license}">MIT License</a>: you may use, copy, modify and redistribute it, including on your own server. Bug reports, ideas and pull requests are welcome: see <a href="{issues}">issues</a> and the <a href="{contrib}">contribution guide</a>.</p>
</section>
<section>
<h2>Contact</h2>
<p>The best way to reach the project is to <a href="{issues}">open an issue on GitHub</a>.</p>
</section>`
  },
  {
    path: '/privacy/', nav: 'privacy',
    title: 'Privacy Policy – Free Broken Link Checker',
    description: 'What Free Broken Link Checker processes and logs when you check a website: no account, no cookies, no analytics, and short-lived server logs.',
    h1: 'Privacy Policy',
    meta: 'Last updated: December 7, 2026',
    html: `
<p>This page explains what data the Free Broken Link Checker processes. It describes the code that runs on this website, which is published on <a href="{repo}">GitHub</a>.</p>
<section>
<h2>What we don't use</h2>
<ul>
<li>No account, signup or email address.</li>
<li>No cookies.</li>
<li>No analytics, advertising or tracking scripts.</li>
<li>No third-party resources: the fonts and scripts are served from this website.</li>
</ul>
</section>
<section>
<h2>The URLs you check</h2>
<p>To check a website, your browser sends each page and link URL to our checking service (<code>/check.php</code>). The service fetches that URL from our server and returns its status code and, for pages being scanned, its HTML. The websites you check therefore see a request coming from our server, not from you.</p>
<p>To find the server of each website, our server looks up its domain name with DNS resolvers: those of our hosting provider and the public resolvers of Cloudflare (1.1.1.1) and Quad9 (9.9.9.9). They receive the domain names only, not the full URLs.</p>
<p>The checking service does not save the URLs it receives or the results. Requests to it are not written to the web server's access log. If a technical error occurs, the server's error log may record the failing request, including the URL being checked.</p>
<p>The report is built in your browser. It is not stored on our server and disappears when you close or reload the page.</p>
</section>
<section>
<h2>Rate limiting</h2>
<p>To prevent abuse, the service counts the requests of each visitor per minute. The counter is a small temporary file on the server, named after a one-way hash of your IP address and the current minute, which contains only the number of requests. Expired counters are deleted automatically.</p>
<p>Visitors in shared networks behind the same IP address share this limit.</p>
</section>
<section>
<h2>Server logs</h2>
<p>Like most websites, our web server (Nginx) keeps an access log of requests for the pages of this site, for example the homepage or this page: IP address, date and time, page requested, referring page and browser user agent. These logs are used to keep the service running and secure. They are rotated daily and deleted after 14 days.</p>
</section>
<section>
<h2>Data stored in your browser</h2>
<p>The checker remembers the last URL you entered and your options (scope, external links, images) in your browser's local storage, so they are filled in on your next visit. If you choose a language, or close the suggestion to view the site in your browser's language, that choice is stored there too. This data never leaves your device. You can remove it by clearing this site's data in your browser.</p>
</section>
<section>
<h2>Hosting</h2>
<p>The website and the checking service run on a virtual server located in the United States.</p>
</section>
<section>
<h2>Questions</h2>
<p>For any question about this policy, <a href="{issues}">open an issue on GitHub</a>. If this policy changes, the date at the top of this page will be updated.</p>
</section>`
  }
];

export const posts = [
  {
    slug: 'how-to-find-and-fix-broken-links', date: '2026-12-07',
    title: 'How to Find and Fix Broken Links on Your Website',
    description: 'A step-by-step method to find broken links on your website, decide what to do with each one, and keep your site free of dead links.',
    h1: 'How to Find and Fix Broken Links on Your Website',
    excerpt: 'A practical method: scan your site, sort the results, fix each kind of broken link the right way, and keep dead links from coming back.',
    html: `
<p>Broken links frustrate visitors and leave search engine crawlers at dead ends. The good news is that fixing them is mostly a matter of method. Here is a simple process that works for a blog, a shop or a company website.</p>
<section>
<h2>1. Scan your whole site</h2>
<p>Enter your homepage in the <a href="/">free broken link checker</a>, keep “Whole site” selected and leave “Include external links” on. The tool follows your internal links, up to 200 pages, and tests every link it finds. If your site is larger, run additional scans starting from important section pages, such as your blog index or category pages.</p>
</section>
<section>
<h2>2. Export the results</h2>
<p>Click “Export CSV” to get a spreadsheet with, for each broken link, the page where it appears, the link text, the surrounding sentence and the error code. Sort it by referring page: you will fix all the links of a page in one editing session.</p>
</section>
<section>
<h2>3. Fix each type of broken link</h2>
<h3>Internal links to a page that moved</h3>
<p>Update the link to the new URL. Then add a <b>301 redirect</b> from the old URL to the new one, so that visitors and search engines arriving from other websites or old bookmarks also land on the right page.</p>
<h3>Internal links to a page that was deleted</h3>
<p>Point the link to the closest relevant page, or remove it if nothing replaces the content. If the old URL still receives visitors, redirect it to the best replacement; if there is no real replacement, letting it return 404 or 410 is the honest answer.</p>
<h3>Typos in URLs</h3>
<p>A missing letter, a doubled slash or a link copied from a draft are common. Correct the URL in your editor.</p>
<h3>External links that died</h3>
<p>Look for the new location of the content on the same site, link to another reliable source, or remove the link. When the page was a source you quote, an archived copy can be an option.</p>
<h3>Broken images</h3>
<p>Run the scan with “Also check images” enabled. Re-upload the missing file or update the image path.</p>
</section>
<section>
<h2>4. Check again</h2>
<p>Run the scan a second time. The list should be empty, or contain only links you chose to keep.</p>
</section>
<section>
<h2>5. Prevent new broken links</h2>
<ul>
<li>When you change a URL, add a redirect at the same time.</li>
<li>Before deleting a page, search your site for links to it.</li>
<li>Check your site regularly, for example once a month and after each redesign or migration.</li>
</ul>
</section>`
  },
  {
    slug: 'broken-links-and-seo', date: '2026-12-07',
    title: 'Broken Links and SEO: What Google Says and What to Fix First',
    description: 'How broken links relate to SEO according to Google\'s documentation on HTTP status codes, and how to prioritize which broken links to fix.',
    h1: 'Broken Links and SEO: What Google Says and What to Fix First',
    excerpt: 'What Google\'s documentation says about 4xx errors and redirects, and a simple order of priority for fixing broken links.',
    html: `
<p>It's easy to find alarming claims about broken links and rankings. This article sticks to what Google documents, and to practical consequences you can observe on your own site.</p>
<section>
<h2>What Google documents</h2>
<p>Google's page on <a href="{google}">how HTTP status codes affect Google Search</a> states that:</p>
<ul>
<li>Google doesn't index URLs that return a 4xx status code, and removes URLs that were indexed if they start returning a 4xx code.</li>
<li>All 4xx errors except 429 are treated the same way: the content is considered as not existing.</li>
<li>A <b>301</b> (moved permanently) redirect is a strong signal that the redirect target should be processed; a <b>302</b> is a weak signal.</li>
</ul>
<p>In other words, a page that returns 404 won't appear in Google, and a link to it leads nowhere for both visitors and crawlers.</p>
</section>
<section>
<h2>Why broken internal links matter</h2>
<p>Search engines find and revisit pages by following links. When an internal link points to an old URL that returns 404, the link stops doing its job: it no longer leads crawlers or visitors to the content you meant to link. If the content still exists under a new URL, updating the link and adding a 301 redirect restores the path.</p>
</section>
<section>
<h2>What about broken external links?</h2>
<p>A dead link to another website doesn't make your page disappear from search, but it does make it less useful: the reader who clicks it hits an error. Replacing or removing dead external links is a quality improvement for your readers.</p>
</section>
<section>
<h2>What to fix first</h2>
<ol>
<li><b>Broken links in your navigation, header and footer:</b> they appear on every page.</li>
<li><b>Broken internal links on your most visited pages</b> and on pages that bring you business.</li>
<li><b>Old URLs that other websites link to:</b> redirect them with a 301 to the best replacement.</li>
<li><b>Broken images</b> on important pages.</li>
<li><b>Dead external links</b> in your content.</li>
</ol>
<p>Start with a scan of your site using the <a href="/">free broken link checker</a>, then follow the steps in <a href="/blog/how-to-find-and-fix-broken-links/">How to Find and Fix Broken Links on Your Website</a>.</p>
</section>`
  }
];

export const blogIndex = {
  path: '/blog/', nav: 'blog',
  title: 'Blog – Broken Links, 404 Errors and Website Maintenance',
  description: 'Practical guides about broken links, 404 errors, redirects and keeping your website healthy, from the team behind Free Broken Link Checker.',
  h1: 'Blog',
  intro: 'Practical guides about broken links, 404 errors and website maintenance.'
};

export const notFound = {
  title: 'Page Not Found (404) – Free Broken Link Checker',
  h1: 'Page not found',
  html: '<p>This page doesn\'t exist, or no longer exists. Yes, even a broken link checker has broken links pointing to it sometimes.</p><p><a class="cta" href="/">Go to the broken link checker</a></p>'
};
