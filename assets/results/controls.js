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
  const video = frame.querySelector('video');
  const button = frame.querySelector('.letter-replay');
  const still = frame.querySelector('img');
  const mobileStill = frame.querySelector('source');
  const first = { desktop: still.getAttribute('src'), mobile: mobileStill.getAttribute('srcset') };
  function restoreLetterStill() {
    if (!still.dataset.fallback) return;
    mobileStill.srcset = still.dataset.fallback + '-mobile.webp';
    still.src = still.dataset.fallback + '.webp';
  }
  if (still.complete && !still.naturalWidth) restoreLetterStill();
  else still.addEventListener('error', restoreLetterStill, {once: true});
  if (!button || !video.canPlayType('video/mp4')) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 779px)');
  const connection = navigator.connection;
  const manualOnly = () => reduced.matches || connection?.saveData;
  let phase = 'idle';
  let playId = 0;

  function control(label) {
    button.hidden = !label;
    if (label) button.querySelector('span').textContent = label;
  }

  function reset() {
    ++playId;
    video.pause();
    phase = 'idle';
    video.classList.remove('has-frame');
    mobileStill.srcset = first.mobile;
    still.src = first.desktop;
    control(manualOnly() ? 'Play video' : '');
  }

  function start(manual = false) {
    const id = ++playId;
    const src = mobile.matches ? video.dataset.mobile : video.dataset.desktop;
    if (video.getAttribute('src') !== src || video.error) video.src = src;
    else if (video.readyState) video.currentTime = 0;
    phase = 'playing';
    video.muted = true;
    control(manual ? 'Replay' : '');
    video.play().catch(() => {
      if (id !== playId) return;
      phase = 'waiting';
      video.classList.remove('has-frame');
      control('Play video');
    });
  }

  button.addEventListener('click', () => start(true));
  video.addEventListener('playing', () => {
    if (phase === 'playing') video.classList.add('has-frame');
  });
  // Keep the wax seal in view even when Safari discards its decoded frame.
  video.addEventListener('ended', () => {
    if (phase !== 'playing' || !video.ended) return;
    phase = 'finished';
    still.addEventListener('load', () => {
      if (phase === 'finished') video.classList.remove('has-frame');
    }, {once: true});
    mobileStill.srcset = mobileStill.dataset.final;
    still.src = still.dataset.final;
    control('Replay');
  });
  video.addEventListener('error', () => {
    if (phase !== 'playing') return;
    phase = 'waiting';
    video.classList.remove('has-frame');
    control('Play video');
  });

  // Measure the sticky film, not the whole letter, which grows when opened.
  // A separate exit threshold prevents retriggering on tiny scroll movements.
  function sync() {
    const { top, bottom, height } = frame.getBoundingClientRect();
    const viewport = window.innerHeight;
    const visible = Math.min(bottom, viewport) - Math.max(top, 0);
    const fraction = height ? visible / Math.min(height, viewport) : 0;
    if (fraction < 0.1 || (window.scrollY <= 0 && top > 0)) {
      if (phase !== 'idle') reset();
      return;
    }
    if (phase === 'idle' && !document.hidden && !manualOnly() &&
        fraction >= 0.7 && top <= viewport * 0.55) start();
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      sync();
    });
  }
  function settingsChanged() {
    reset();
    schedule();
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(frame);
  reduced.addEventListener('change', settingsChanged);
  mobile.addEventListener('change', settingsChanged);
  connection?.addEventListener?.('change', settingsChanged);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && phase === 'playing') reset();
    else schedule();
  });
  control(manualOnly() ? 'Play video' : '');
  schedule();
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
