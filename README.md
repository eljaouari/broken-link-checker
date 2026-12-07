# Free Broken Link Checker

Check broken links on your website with a free, open-source online tool. Find dead links and 404 errors. No signup, no installation.

**Use it online: [broken.link.checker.report](https://broken.link.checker.report/)**

Available in English, Español, Français, Deutsch, Português and العربية.

## Features

- Scan a whole website (up to 200 pages, following internal links) or a single page
- Check internal and external links, and optionally images
- See every broken link with its link text and the page where it appears
- Follows redirects (up to 5)
- Fewer false alarms: external sites that block bots (401, 403, 429, 999) and temporary network errors are not reported
- Copy the report or export it as CSV
- No account, no cookies, no analytics, no third-party resources

[How it works](https://broken.link.checker.report/how-it-works/) explains exactly what is checked and what counts as broken.

## How it works

| Part | Role |
|---|---|
| `src/app.js` | Runs in the browser: reads the pages, extracts links, crawls the site, builds the report |
| `server/check.php` | Small PHP service that fetches a URL from the server and returns its status (and, for pages being scanned, the HTML) |
| `build.mjs` | Static site generator: prerenders every page (6 languages, FAQ, blog…), sitemap, robots.txt, JSON-LD |

The PHP service only accepts `http`/`https` on ports 80, 443, 8080 and 8443, refuses private and internal addresses at every redirect, blocks calls from other websites and limits each visitor to 3,000 requests per minute.

## Run your own copy

Requirements: a web server with **PHP 7.4+** and the **cURL** extension (`mbstring` recommended), and Node.js 18+ to build.

```bash
npm install
npm run build        # creates dist/
```

Upload the content of `dist/` to your web root. `check.php` must be executable by PHP; everything else is static. An Nginx configuration with compression, caching, security headers and HTTPS is in [`deploy/nginx`](deploy/nginx), and [`deploy/deploy.sh`](deploy/deploy.sh) builds, tests and deploys with rsync:

```bash
DEPLOY_HOST=root@your-server ./deploy/deploy.sh           # HTTP
DEPLOY_HOST=root@your-server ./deploy/deploy.sh --https   # also gets a Let's Encrypt certificate
```

If you host it under another domain, change `SITE` in `build.mjs` and the domain in `deploy/`.

## Development

```bash
npm test                                    # build + SEO checks of dist/ (metadata, canonical, hreflang, JSON-LD, sitemap, internal links)
node tests/site.test.mjs --external         # also check external links
BASE=https://broken.link.checker.report npm run test:live   # end-to-end test of a deployed site in headless Chrome
```

Content lives in `src/i18n/*.mjs` (homepage and checker interface, one file per language) and `src/pages.mjs` (FAQ, How it works, About, Privacy, blog).

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [open an issue](https://github.com/eljaouari/broken-link-checker/issues).

## License

Code: [MIT](LICENSE). The bundled fonts, DM Sans (© The DM Sans Project Authors) and JetBrains Mono (© The JetBrains Mono Project Authors), are under the [SIL Open Font License 1.1](src/static/assets/OFL.txt).
