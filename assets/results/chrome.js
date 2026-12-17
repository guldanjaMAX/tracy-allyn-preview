import { reportPicture } from './report-picture.js';
import { renderShape } from './shape.js';
import { resultJourney, sectionAnchor, traitDefinitions } from './shared.js';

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

export function renderHero(type, quizName, siteRoot = '') {
  const sectionLabel = quizName ? ` aria-label="${escapeHtml(quizName)}"` : '';
  const [powerIntro, ...trait] = (type.superpowerLabel || '').split(':');
  const traitName = trait.join(':').trim() || traitDefinitions[type.superpower]?.name;
  const portrait = reportPicture(type.heroPortrait, siteRoot, 'reveal-portrait', true);
  const chart = renderShape(type);
  const ids = new Set(type.sections.map(section => section.id));
  const firstChapter = resultJourney.find(id => ids.has(id));
  return `<section class="result-reveal${chart ? ' with-profile' : ''}"${sectionLabel}>${portrait}
    <div class="result-reveal-copy">
      <div class="result-identity">
        ${type.heroKicker ? `<p class="result-kicker">${escapeHtml(type.heroKicker)}</p>` : ''}
        <h1 class="result-reveal-title">${escapeHtml(type.name)}</h1>
        ${type.heroPromise ? `<p class="result-reveal-promise">${escapeHtml(type.heroPromise)}</p>` : ''}
        ${type.heroIntro ? `<p class="result-reveal-eyebrow">${escapeHtml(type.heroIntro)}</p>` : ''}
      </div>
      <div class="result-meaning">
        ${traitName ? `<p class="result-reveal-power">${escapeHtml(powerIntro || 'Your superpower')}: <strong>${escapeHtml(traitName)}</strong></p>` : ''}
        ${type.recognitionExamples?.length
          ? `<ul class="result-reveal-examples">${type.recognitionExamples.map(example => `<li>${escapeHtml(example)}</li>`).join('')}</ul>`
          : type.promise ? `<p class="result-reveal-lead">${escapeHtml(type.promise)}</p>` : ''}
        ${firstChapter ? `<div class="result-actions"><a class="result-explore" href="#${sectionAnchor(firstChapter)}">${escapeHtml(type.heroAction || 'Read my profile')}</a></div>` : ''}
      </div>
      ${chart}
    </div>
  </section>`;
}

export function renderFooter(hasPractice, siteRoot = '') {
  return `<footer id="result-footer" class="result-footer">
    ${signature(siteRoot)}
    <nav aria-label="More from Tracy">
      ${hasPractice ? '<a href="#day-one">Return to Day 1</a>' : ''}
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
