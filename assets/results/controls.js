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
  const mobileStill = frame.querySelector('source');
  function restoreLetterStill() {
    mobileStill.srcset = still.dataset.fallback + '-mobile.webp';
    still.src = still.dataset.fallback + '.webp';
  }
  if (still.complete && !still.naturalWidth) restoreLetterStill();
  else still.addEventListener('error', restoreLetterStill, {once: true});

  const video = frame.querySelector('video');
  if (!window.IntersectionObserver || !video.canPlayType('video/mp4')) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  let visible = false;
  function sync() {
    if (frame.dataset.completed) return;
    if (reduced.matches || connection?.saveData) {
      video.pause();
      video.classList.remove('has-frame');
      return;
    }
    if (!visible || document.hidden) {
      video.pause();
      return;
    }
    if (video.ended || video.error) return;
    if (!video.hasAttribute('src')) {
      const mobile = window.matchMedia('(max-width: 779px)').matches;
      video.src = mobile ? video.dataset.mobile : video.dataset.desktop;
    }
    video.play().catch(() => {}); // Browsers that block autoplay leave the poster visible.
  }
  video.addEventListener('playing', () => video.classList.add('has-frame'));
  // Safari may discard the decoded video when it leaves the viewport.
  video.addEventListener('ended', () => {
    frame.dataset.completed = 'true';
    observer.disconnect();
    still.removeEventListener('error', restoreLetterStill);
    still.addEventListener('load', () => {
      video.classList.remove('has-frame');
      video.hidden = true;
    }, {once: true});
    mobileStill.srcset = mobileStill.dataset.final;
    still.src = still.dataset.final;
  }, {once: true});
  video.addEventListener('error', () => video.classList.remove('has-frame'));
  reduced.addEventListener('change', sync);
  connection?.addEventListener?.('change', sync);
  document.addEventListener('visibilitychange', sync);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(video);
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
