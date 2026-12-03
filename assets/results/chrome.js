import { reportPicture } from './report-picture.js';

const home = 'index.html';
const speaking = 'mailto:tracy@tracy-allyn.com?subject=Speaking%20inquiry';
const sessions = 'https://tracy-allyn.com/sessions';

const navigation = [
  ['Home', home],
  ['Take the quiz', 'quiz-preview.html'],
  ['About', 'https://tracy-allyn.com/about'],
  ['Book Tracy to speak', speaking],
  ['Work with Tracy', sessions],
  ['Writing & media', 'https://tracyallyn.substack.com/'],
  ['Contact', 'https://tracy-allyn.com/contact']
];

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
}

function signature(siteRoot) {
  return `<a class="result-signature" href="${siteRoot}${home}" aria-label="Tracy Allyn home">
    <span aria-hidden="true"></span>
  </a>`;
}

export function renderHeader(siteRoot = '') {
  const links = navigation.map(([label, href]) => `
    <a href="${escapeHtml(href.endsWith('.html') ? siteRoot + href : href)}">${escapeHtml(label)}<span aria-hidden="true">↗</span></a>
  `).join('');

  return `<header class="result-masthead">
    ${signature(siteRoot)}
    <button type="button" class="result-menu-trigger" id="result-menu-trigger" aria-expanded="false"
      aria-haspopup="dialog" aria-controls="result-site-menu">
      Menu <span class="result-menu-lines" aria-hidden="true"><i></i><i></i></span>
    </button>
  </header>
  <dialog class="result-site-menu" id="result-site-menu" aria-label="Site menu">
    <div class="result-menu-head">
      ${signature(siteRoot)}
      <form method="dialog"><button class="result-menu-dismiss" autofocus>Close <span aria-hidden="true">×</span></button></form>
    </div>
    <nav class="result-menu-links" aria-label="Site">${links}</nav>
    <a class="result-menu-contact" href="mailto:tracy@tracy-allyn.com">tracy@tracy-allyn.com</a>
  </dialog>`;
}

export function renderHero(type, opening, quizName, siteRoot = '') {
  const sectionLabel = quizName ? ` aria-label="${escapeHtml(quizName)}"` : '';
  const [powerIntro, ...trait] = type.superpowerLabel.split(':');
  const portrait = reportPicture(type.heroPortrait, siteRoot, 'reveal-portrait', true);
  return `<section class="result-reveal"${sectionLabel}>${portrait}
    <div class="result-reveal-copy">
      <div class="result-identity">
        <p class="result-report-credit">Sample result · Draft for <a href="https://tracy-allyn.com/about">Tracy Allyn</a></p>
        <p class="result-reveal-eyebrow">${escapeHtml(type.heroIntro)}</p>
        <h1 class="result-reveal-title">${escapeHtml(type.name)}</h1>
        <p class="result-reveal-power">${escapeHtml(powerIntro)}: <strong>${escapeHtml(trait.join(':').trim())}</strong></p>
      </div>
      <div class="result-meaning">
        <p class="result-reveal-lead">${escapeHtml(type.promise)}</p>
        <div class="result-actions">
          <a class="result-explore" href="#superpower">Explore ${escapeHtml(trait.join(':').trim().toLowerCase())}</a>
          <a class="result-score-link" href="#scores">See sample scores</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderFooter(hasReport, siteRoot = '') {
  return `<footer id="result-footer" class="result-footer">
    ${signature(siteRoot)}
    <nav aria-label="More from Tracy">
      ${hasReport ? '<a href="#day-one">Return to Day 1</a>' : ''}
      <a href="${siteRoot}${home}">Home</a>
      <a href="${sessions}">Work with Tracy</a>
      <a href="${speaking}">Book Tracy to speak</a>
    </nav>
  </footer>`;
}

export function bindChrome() {
  const dialog = document.getElementById('result-site-menu');
  const trigger = document.getElementById('result-menu-trigger');
  if (!dialog || !trigger || trigger.dataset.bound) return;
  trigger.dataset.bound = 'true';
  trigger.addEventListener('click', () => {
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  });
  dialog.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}
