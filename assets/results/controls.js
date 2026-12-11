import { bindChrome } from './chrome.js';

function revealTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  for (let element = target; element; element = element.parentElement) {
    if (element.tagName === 'DETAILS') element.open = true;
  }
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
      band.textContent = `Trait level · ${level}`;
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

function bindLetterFilm() {
  const frame = document.querySelector('.letter-film-frame');
  if (!frame) return;
  const still = frame.querySelector('img');
  function restoreLetterStill() {
    frame.querySelector('source').srcset = still.dataset.fallback + '-mobile.webp';
    still.src = still.dataset.fallback + '.webp';
  }
  if (still.complete && !still.naturalWidth) restoreLetterStill();
  else still.addEventListener('error', restoreLetterStill, {once: true});

  const video = frame.querySelector('video');
  const toggle = frame.closest('section').querySelector('.letter-film-toggle');
  if (!window.IntersectionObserver || !video.canPlayType('video/mp4')) return;
  const mobile = window.matchMedia('(max-width: 779px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let wantsPlay = !reduced.matches && !navigator.connection?.saveData;
  let visible = false;
  function sync() {
    toggle.textContent = wantsPlay ? 'Pause video' : 'Play video';
    if (!visible || document.hidden || !wantsPlay) {
      video.pause();
      return;
    }
    const src = mobile.matches ? video.dataset.mobile : video.dataset.desktop;
    if (video.getAttribute('src') !== src) {
      video.classList.remove('is-playing');
      video.src = src;
    }
    video.play().catch(error => {
      if (error.name !== 'NotAllowedError') return;
      wantsPlay = false;
      toggle.textContent = 'Play video';
    });
  }
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  video.addEventListener('error', () => {
    wantsPlay = false;
    video.classList.remove('is-playing');
    toggle.hidden = true;
  });
  toggle.hidden = false;
  toggle.addEventListener('click', () => { wantsPlay = !wantsPlay; sync(); });
  reduced.addEventListener('change', () => {
    if (reduced.matches) { wantsPlay = false; sync(); }
  });
  mobile.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(frame);
}

export function bindReportControls() {
  bindChrome();
  bindScoreInfo();
  bindLetterFilm();
  for (const button of document.querySelectorAll('.letter-close')) {
    const letter = button.closest('details');
    button.hidden = false;
    button.addEventListener('click', () => {
      letter.open = false;
      letter.querySelector('summary').focus();
    });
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
