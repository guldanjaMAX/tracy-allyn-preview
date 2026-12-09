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

function bindChartMotion() {
  const figure = document.querySelector('.result-reveal .score-figure');
  const button = figure?.querySelector('.chart-motion-button');
  if (!button) return;
  const rings = figure.querySelectorAll('.shape-ripples circle');
  const film = figure.querySelector('.chart-motion-film');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function stop() {
    for (const ring of rings) ring.getAnimations?.().forEach(animation => animation.cancel());
    if (film) {
      film.pause();
      film.hidden = true;
    }
  }
  function play() {
    stop();
    if (film) {
      film.hidden = false;
      if (!film.src) film.src = film.dataset.src;
      else film.currentTime = 0;
      film.play().catch(() => { if (film.paused) film.hidden = true; });
    }
    rings.forEach((ring, index) => ring.animate?.([
      { transform: 'scale(.65)', opacity: 0 },
      { transform: 'scale(1.45)', opacity: .9, offset: .22 },
      { transform: 'scale(4)', opacity: 0 }
    ], { duration: 1800, delay: index * 420, easing: 'ease-out' }));
    button.textContent = 'Replay motion';
  }

  button.hidden = false;
  button.addEventListener('click', play);
  motion.addEventListener('change', () => { if (motion.matches) stop(); });
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (!motion.matches) play();
  }, { threshold: .5 });
  observer.observe(figure);
}

export function bindReportControls() {
  bindChrome();
  bindScoreInfo();
  bindChartMotion();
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
