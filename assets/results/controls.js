import { bindChrome } from './chrome.js';

function revealTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  for (let element = target; element; element = element.parentElement) {
    if (element.tagName === 'DETAILS') element.open = true;
  }
  if (target.id === 'contents') target.querySelector('details').open = true;
}

export function bindReportControls() {
  bindChrome();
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
