import { mkdir, writeFile } from 'node:fs/promises';
import { renderFooter, renderHeader, renderHero } from '../assets/results/chrome.js';
import { renderReport, renderReportNav } from '../assets/results/report.js';
import { quizName } from '../assets/results/shared.js';
import { types } from '../assets/results/catalog.js';

const slug = process.argv[2] || 'magnet';
if (!Object.hasOwn(types, slug) || !types[slug].sections?.length) {
  throw new Error(`No authored result to build for "${slug}".`);
}
const profile = types[slug];

// GitHub Pages serves this directory one level below the project homepage.
const siteRoot = '../';
const theme = ['element', 'shape'].filter(key => profile[key])
  .map(key => ` data-${key}="${profile[key].toLowerCase()}"`).join('');
const letterAssetVersion = slug === 'magnet' ? '?v=letter-window-2' : '';
const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <meta name="theme-color" content="#2E102B">
  <title>${profile.name} | Tracy Allyn</title>
  <link rel="icon" href="${siteRoot}assets/favicon/fireball.ico">
  <link rel="stylesheet" href="${siteRoot}assets/identity-layouts/fonts.css">
  <link rel="stylesheet" href="${siteRoot}assets/results/base.css">
  <link rel="stylesheet" href="${siteRoot}assets/results/chrome.css">
  <link rel="stylesheet" href="${siteRoot}assets/results/report.css">
  <link rel="stylesheet" href="${siteRoot}assets/results/chapter-scenes.css${letterAssetVersion}">
  <link rel="stylesheet" href="${siteRoot}assets/results/reading-guide.css">
  <noscript><style>.result-menu-trigger { display: none; }</style></noscript>
  <script type="module" src="${siteRoot}assets/results/static-page.js${letterAssetVersion}"></script>
</head>
<body${theme}>
  <a class="result-skip" href="#main-content">Skip to your result</a>
  ${renderHeader(siteRoot)}
  <main id="main-content" class="result-main" tabindex="-1">
    ${renderHero(profile, quizName, siteRoot)}
    ${renderReportNav(profile)}
    ${renderReport(profile, siteRoot)}
  </main>
  ${renderFooter(profile.sections.some(section => section.id === 'practice'), siteRoot)}
</body>
</html>
`;

const directory = new URL(`../${slug}/`, import.meta.url);
await mkdir(directory, { recursive: true });
await writeFile(new URL('index.html', directory), html.replace(/[ \t]+$/gm, ''));
