import { bindChrome } from './chrome.js';

function revealTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  for (let element = target; element; element = element.parentElement) {
    if (element.tagName === 'DETAILS') element.open = true;
  }
  if (target.id === 'contents') target.querySelector('details').open = true;
}

// Upgrade the native disclosures only when the browser can display a modal dialog.
function bindScoreInfo() {
  const dialog = document.getElementById('score-info-dialog');
  if (!dialog || typeof dialog.showModal !== 'function' || dialog.dataset.bound) return;
  dialog.dataset.bound = 'true';
  const title = dialog.querySelector('.score-modal-title');
  const band = dialog.querySelector('.score-modal-band');
  const description = dialog.querySelector('.score-modal-description');
  let opener;

  for (const details of document.querySelectorAll('.trait-score-info')) {
    const summary = details.querySelector('summary');
    const name = details.closest('.trait-row').querySelector('.trait-name');
    const level = summary.querySelector('.score-level').textContent;
    const copy = details.querySelector('.score-info-copy');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'score-info-trigger';
    button.setAttribute('aria-controls', dialog.id);
    button.setAttribute('aria-haspopup', 'dialog');
    button.append(...summary.childNodes);
    button.addEventListener('click', () => {
      opener = button;
      title.replaceChildren(...Array.from(name.children, child => child.cloneNode(true)));
      band.textContent = `Sample score · ${level}`;
      description.replaceChildren(copy);
      dialog.showModal();
      dialog.querySelector('.score-modal-content').scrollTop = 0;
    });
    details.replaceWith(button);
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({preventScroll: true}));
}

export function bindReportControls() {
  bindChrome();
  bindScoreInfo();
  const form = document.getElementById('practice-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      document.getElementById('practice-status').textContent = 'Preview only. Your email was not saved or sent.';
    });
    for (const control of form.querySelectorAll('input, button')) control.disabled = false;
  }

  // First reveal collapsed ancestors, then let ordinary links scroll to their target.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) revealTarget(link.hash);
  });
  function followHash() {
    revealTarget(location.hash);
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  window.addEventListener('hashchange', followHash);
  if (location.hash) followHash();
}
