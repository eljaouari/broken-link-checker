# Contributing

Thanks for helping improve Free Broken Link Checker!

## Reporting a bug

[Open an issue](https://github.com/eljaouari/broken-link-checker/issues) with:

- the URL you checked (or a public page that reproduces the problem),
- the options you used (whole site or one page, external links, images),
- what you expected and what you got (a link reported as broken that works, or the opposite).

Please don't include private URLs or credentials.

## Suggesting a change

For anything bigger than a small fix, open an issue first to discuss it.

1. Fork the repository and create a branch.
2. `npm install`, then make your change.
3. Run `npm test`: it builds the site and checks metadata, links, translations and structured data. It must pass.
4. Open a pull request describing what changed and why.

## Guidelines

- Keep the tool simple and fast: no tracking, no third-party resources, as little JavaScript as possible.
- Don't add claims to the website that the code doesn't back up.
- Translations: every file in `src/i18n/` must have the same keys as `en.mjs` (the tests check this). A new language is welcome only when the homepage and the checker interface are fully translated.
- Security: `server/check.php` must keep refusing private addresses, other ports and other protocols.

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
