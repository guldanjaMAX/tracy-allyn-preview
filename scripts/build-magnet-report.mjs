import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { orderDialog } from '../assets/results/order-dialog.js';
import profile from '../assets/results/types/magnet.js';
import { magnetMap as map } from '../assets/results/types/magnet-map.js';
import { traitDefinitions } from '../assets/results/shared.js';
import { traitIcon } from '../assets/results/trait-icons.js';
import { renderShape, displayScore } from '../assets/results/shape.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const offline = process.argv.includes('--offline');
const out = offline ? resolve(root, '../Magnet-full-report.html') : resolve(root, 'magnet/report/index.html');
const source = '../../assets/';
const back = offline ? 'Magnet-initial-result.html' : '../';
const pdf = 'The-Magnet.pdf';
const number = (i) => String(i + 1).padStart(2, '0');
const mark = (d, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const down = mark('M12 3v17m-7-7 7 7 7-7');
const next = mark('M3 12h17m-7-7 7 7-7 7');
const info = mark('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.3', 23);
const download = mark('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5');
const menu = mark('M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5');
const star =
  '<svg width="44" height="32" viewBox="0 0 44 32" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true"><circle cx="15" cy="16" r="13"/><circle cx="29" cy="16" r="13"/><path d="M22 11Q22 16 19 16Q22 16 22 21Q22 16 25 16Q22 16 22 11Z" fill="currentColor"/></svg>';
const sign = `<img class="sign" src="${source}logos/tracy-allyn-selected-signature.png" alt="Tracy Allyn">`;
const chapterBtn = `<button data-popup="contents" aria-haspopup="dialog">${menu} Chapters</button>`;
const orderButton = (label) =>
  `<button class="download" type="button" data-order aria-haspopup="dialog" aria-controls="order">${download}<span data-label>${label}</span></button>`;
const toc = map.chapters
  .map(({ id, label }, i) => `<a href="#${id}"><span>${number(i)}</span> ${label}</a>`)
  .join('');
function imageSrc(name, mobile = false) {
  if (name === 'silk') return source + 'bridge-backgrounds/silk.webp';
  return source + 'results/media/' + name + (mobile ? '-mobile' : '') + '.webp';
}
function photo(name, cover = false) {
  const mobile = [
    'story-lover',
    'story-listening',
    'potential-garden',
    'shadow-stage',
    'energy-gesture',
    'energy-citrus',
  ].includes(name);
  return `<picture class="photo" aria-hidden="true">${mobile ? `<source media="(max-width: 760px)" srcset="${imageSrc(name, true)}">` : ''}<img src="${imageSrc(name)}" alt="" ${cover ? 'fetchpriority="high"' : 'loading="lazy"'}></picture>`;
}
function dialog(id, title, body, kicker = 'Your Erotic Leadership Map') {
  return `<dialog aria-labelledby="${id}-title" id="${id}"><div class="dialog-inner">
    <form method="dialog"><button aria-label="Close" autofocus>${mark('M5 5l14 14M19 5 5 19', 24)}</button></form>
    <p class="label">${kicker}</p><h2 id="${id}-title">${title}</h2>${body}
  </div></dialog>`;
}
const dialogs = [
  dialog(
    'contents',
    map.cover.title,
    `<nav aria-label="Jump to a chapter">${toc}</nav><a class="under" href="${back}">Back to your quiz result</a>`,
  ),
];
function traitRows() {
  return Object.entries(map.traits)
    .map(([key, edit]) => {
      const name = traitDefinitions[key].name;
      const score = displayScore(profile.scores[key]);
      const { definition, levels } = profile.scoreGuide[key];
      const level = levels[score];
      dialogs.push(
        dialog(
          'trait-' + key,
          name,
          `
      <p>${definition}</p><p>${level.interpretation}</p>
      <h3>When it comes easily</h3><p>${edit.open}</p>
      <h3>When you’re stretched</h3><p>${edit.stretched}</p>
      <h3>In love</h3><p>${level.relationship}</p>
      <h3>At work</h3><p>${level.work}</p>
      <h3>Try this</h3><blockquote>${edit.try}</blockquote>`,
          traitIcon(key) + ' ' + score,
        ),
      );
      return `<button data-popup="trait-${key}" aria-haspopup="dialog">${traitIcon(key)}<span>${name}</span><strong>${score}</strong>${info}</button>`;
    })
    .join('');
}
function choice(label, items) {
  return `<div class="switch" role="group" aria-label="${label}">${items.map(({ id, label }, i) => `<button aria-pressed="${i === 0}" aria-controls="${id}">${label}</button>`).join('')}</div>`;
}
function momentPanels() {
  return (
    choice('Pick a situation', map.moments) +
    map.moments
      .map(
        (m, i) => `
    <div class="scene" id="${m.id}" ${i ? 'hidden' : ''}>
      <small class="workbook-ref">Workbook · Page ${i + 5}</small>
      <p>${m.scene}</p><p>${m.signal}</p><blockquote>${m.words}</blockquote>
      <a href="#practice" data-use="${m.id}" class="under">Practice this moment ${down}</a>
    </div>`,
      )
      .join('')
  );
}
function workbook() {
  const days = map.days.map((_, i) => ({ id: 'day-' + (i + 1), label: 'Day ' + (i + 1) }));
  return (
    choice('Choose your day', days) +
    map.days
      .map(
        (d, i) => `<div class="day" id="${days[i].id}" ${i ? 'hidden' : ''}>
    <h3 tabindex="-1">${d.title}</h3><small class="workbook-ref">Workbook · Page ${i + 9}</small>
    <p><strong>${d.question}</strong> ${d.copy}</p>
    ${
      i === 0
        ? `<details class="starter"><summary>See an example <span id="situation">· On a date</span></summary>
      ${map.moments.map((m, n) => `<p data-example="${m.id}" ${n ? 'hidden' : ''}>${m.practice}</p>`).join('')}
      <a href="#moments" class="under">Choose another moment ↑</a></details>`
        : ''
    }
    ${i > 0 ? '<blockquote class="echo" hidden></blockquote>' : ''}
    <label for="note-${i}">${d.field}</label>
    <textarea id="note-${i}" rows="2" maxlength="1800" autocomplete="off" spellcheck="false" autocorrect="off" aria-describedby="private" placeholder="${d.hint}"></textarea>
    <p>${d.end}</p>
    ${i === 1 ? `<div class="timer"><time aria-label="Time remaining">0:30</time><button id="timer">Start 30 seconds</button><button id="reset" hidden>Reset</button><span role="status" class="sr"></span></div>` : ''}
    ${i < 2 ? `<button class="under" data-day="${i + 2}">Go to Day ${i + 2} ${next}</button>` : '<a class="under" href="#week">Take it into your week ↓</a>'}
  </div>`,
      )
      .join('') +
    `<div class="privacy">
    <small id="private">Your notes stay in this tab. Download a copy before you leave or reload.</small>
    <button id="save" disabled>${download} Save my notes (.txt)</button>
  </div>`
  );
}
function chapter(c, i) {
  const { id, folds = [] } = c;
  const special =
    id === 'pattern'
      ? `<p class="guide">Choose a trait for examples in love and at work.</p>
    <div class="traits">${traitRows()}</div>
    <small>These levels describe what feels available to you right now. Use this self-assessment as a starting point for reflection.</small>`
      : id === 'moments'
        ? momentPanels()
        : id === 'practice'
          ? workbook()
          : '';
  const sceneImages =
    id === 'moments'
      ? map.moments
          .map(
            ({ id, photo: name }, n) => `<div data-image="${id}" ${n ? 'hidden' : ''}>${photo(name)}</div>`,
          )
          .join('')
      : photo(c.photo);
  return `<section class="chapter ${c.side} ${c.tone}${c.flip ? ' flip' : ''}" id="${id}" tabindex="-1" aria-labelledby="${id}-heading">
    ${sceneImages}
    <div class="bounds">
      <div class="copy">
        <p class="label"><span>${number(i)}</span> ${c.label}</p>
        <h2 id="${id}-heading">${c.title}</h2>
        <p class="lead">${c.lead}</p>
        ${c.copy ? `<p>${c.copy}</p>` : ''}
        ${special}
        ${c.signoff ? `<blockquote>${c.signoff}</blockquote>${sign}` : ''}
        ${folds.map(([title, ...lines]) => `<details><summary>${title}</summary>${lines.map((l) => `<p>${l}</p>`).join('')}</details>`).join('')}
        ${id === 'week' ? `<div id="workshop-return-invite" hidden>
          <h3>Is there one sentence you’d like to rehearse?</h3>
          <p>Try saying your answer from page 12 out loud. If you’d like someone on the other side of that conversation, bring one sentence to Tracy’s two-hour workshop.</p>
          <button type="button" class="under" aria-haspopup="dialog" aria-controls="order">See Tracy’s workshop · $149 ${next}</button>
        </div>
        <div class="actions">${orderButton('Get my workbook · $12')}<a href="#practice" class="under">Back to the practice ↑</a></div>` : ''}
      </div>
      ${id === 'pattern' ? renderShape(profile) : ''}
    </div>
  </section>`;
}
const content = map.chapters.map(chapter).join('\n');
let html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="referrer" content="no-referrer">
  <meta name="theme-color" content="#2e102b">
  <title>${map.cover.title} · Your Erotic Leadership Map | Tracy Allyn</title>
  <link rel="icon" href="${source}favicon/fireball.ico">
  <link rel="stylesheet" href="${source}identity-layouts/fonts.css">
  <link rel="stylesheet" href="${source}results/map.css?v=journey-2">
  <link rel="stylesheet" href="${source}results/order.css?v=journey-2">
  <script src="${source}results/order.js?v=journey-2" defer></script>
  <script src="${source}results/map.js?v=journey-2" defer></script>
</head>
<body>
  <a href="#pattern" class="skip">Skip to your traits</a>
  <main>
  <section id="cover" class="right plum" aria-labelledby="title">
    ${photo('story-lover', true)}
    <header class="bounds"><a class="logo" href="${back}" aria-label="Tracy Allyn, back to your result">${sign}</a>
      <div>${chapterBtn}${orderButton('Get the <b>workbook · $12</b>')}</div>
    </header>
    <div class="bounds opening"><div class="copy">
      <p class="label">${star} Your Erotic Leadership Map</p>
      <h1 id="title">${map.cover.title}</h1>
      <p class="lead">${map.cover.lead}</p>
      <p>${map.cover.copy}</p>
      <p class="map-start">Choose a conversation, try a line from the workbook and make it your own.</p>
      <div class="actions"><a class="primary" href="#pattern">Read your map ${down}</a><a class="under" href="#practice">Go to the practice</a></div>
    </div></div>
    <nav class="bounds strip" aria-label="Report chapters">${toc}</nav>
  </section>
  ${content}
  </main>
  <footer><div class="bounds"><a href="${back}">← Back to your result</a> ${chapterBtn} <a href="#cover">Top ↑</a></div></footer>
  ${dialogs.join('\n')}
  ${orderDialog({ assets: source, report: '#cover', pdf: './' + pdf })}
</body>
</html>`;
if (offline) {
  const read = (path) => readFile(resolve(root, path), 'utf8');
  const [fonts, css, js, orderCSS, orderJS] = await Promise.all(
    [
      'assets/identity-layouts/fonts.css',
      'assets/results/map.css',
      'assets/results/map.js',
      'assets/results/order.css',
      'assets/results/order.js',
    ].map(read),
  );
  html = html
    .replace(/(?:<link rel="stylesheet"[^>]*>\s*)+/, () => `<style>${fonts}\n${css}\n${orderCSS}</style>`)
    .replace(/<script src="[^"]+" defer><\/script>/g, '')
    .replace('</body>', () => `<script>${orderJS}\n${js}</script>\n</body>`);
  const files = new Set(html.match(/\.\.\/\.\.\/assets\/[\w./-]+\.(?:png|webp|ico)/g));
  const content = await Promise.all(
    [...files, './' + pdf].map(async (path) => {
      const file = await readFile(resolve(root, 'magnet/report', path));
      const ext = path.split('.').at(-1);
      const mime = ext === 'pdf' ? 'application/pdf' : ext === 'ico' ? 'image/x-icon' : 'image/' + ext;
      return [path, 'data:' + mime + ';base64,' + file.toString('base64')];
    }),
  );
  for (const [path, data] of content) html = html.replaceAll(path, data);
}
await mkdir(dirname(out), { recursive: true });
await writeFile(out, html.replace(/[ \t]+$/gm, ''));
console.log('Built ' + out);
