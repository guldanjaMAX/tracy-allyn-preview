// The message is ordinary SVG text. Keep it readable if animation is unavailable.
(() => {
  const desk = document.querySelector('.workbook-desk');
  const spread = desk?.querySelector('img[data-final]');
  const loadSpread = () => {
    if (spread && spread.getAttribute('src') !== spread.dataset.final) spread.src = spread.dataset.final;
  };
  if (spread) {
    const book = desk.querySelector('video');
    book.addEventListener('playing', loadSpread, {once:true});
    book.addEventListener('ended', () => {
      spread.decode().then(() => desk.classList.remove('film-visible')).catch(() => {});
    }, {once:true});
    book.addEventListener('error', loadSpread, {once:true});
  }
  if (!('IntersectionObserver' in window)) {
    loadSpread();
    return;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = document.querySelector('.phone-display');
  const films = [...document.querySelectorAll('video[data-film]')];
  const candidates = [phone, ...films].filter(Boolean);
  const played = new WeakSet();
  const still = () => reduce.matches || navigator.connection?.saveData;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const item = entry.target;
      const height = Math.min(entry.rootBounds?.height || innerHeight, entry.boundingClientRect.height);
      if (height <= 0 || entry.intersectionRect.height < .56 * height || document.hidden || still() || played.has(item)) continue;
      observer.unobserve(item);
      played.add(item);
      if (item === phone) {
        item.classList.remove('awaiting-message');
        item.classList.add('message-received');
        continue;
      }
      const frame = item.parentElement;
      const fallback = () => frame.classList.remove('film-visible');
      item.addEventListener('error', fallback, { once: true });
      item.addEventListener('playing', () => {
        if (!still()) frame.classList.add('film-visible');
      }, { once: true });
      item.muted = true;
      item.src = item.dataset.mobile && matchMedia('(max-width: 779px)').matches
        ? item.dataset.mobile : item.dataset.desktop;
      item.play().catch(fallback);
    }
  }, { threshold: Array.from({length:51}, (_,i) => i/50) });

  function observe() {
    observer.disconnect();
    if (still()) {
      loadSpread();
      phone?.classList.remove('awaiting-message', 'message-received');
      for (const film of films) {
        film.pause();
        film.parentElement.classList.remove('film-visible');
      }
      return;
    }
    if (document.hidden) return;
    for (const item of candidates) {
      if (played.has(item)) continue;
      if (item === phone) item.classList.add('awaiting-message');
      observer.observe(item);
    }
  }
  reduce.addEventListener('change',observe);
  document.addEventListener('visibilitychange',observe);
  observe();
})();

(() => {
 const url=new URL(location.href);
 const example=url.searchParams.get('example');
 if(['close','work'].includes(example))
    window.addEventListener('DOMContentLoaded',()=>document.querySelector('[data-example="'+example+'"]').click(),{once:true});
})();

// Leave the whole letter readable if scripts are disabled.
const letterToggle = document.querySelector('#introduction .letter-toggle');
if (letterToggle) {
  const continuation = document.getElementById(letterToggle.getAttribute('aria-controls'));
  const readLabel = letterToggle.textContent;
  continuation.hidden = true;
  letterToggle.hidden = false;
  letterToggle.addEventListener('click', () => {
    const opening = continuation.hidden;
    continuation.hidden = !opening;
    letterToggle.setAttribute('aria-expanded', String(opening));
    letterToggle.textContent = opening ? 'Close the letter' : readLabel;
    if (opening) {
      continuation.scrollIntoView({ block: 'nearest' });
    } else {
      letterToggle.parentElement.scrollIntoView({ block: 'nearest' });
    }
  });
}

const evidence = document.getElementById('evidence');
if (evidence) {
  document.getElementById('show-evidence').addEventListener('click', () => {
    const scene = document.querySelector('[data-example][aria-pressed="true"]');
    for (const study of evidence.querySelectorAll('[data-study]')) {
      study.hidden = study.dataset.study !== scene.dataset.example;
    }
    evidence.showModal();
  });
  evidence.addEventListener('click', event => {
    if (event.target !== evidence) return;
    const bounds = evidence.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) evidence.close();
  });
}

const touches = document.querySelectorAll('.touch-choices button');
for (const choice of touches) {
  choice.addEventListener('click', () => {
    const selected = choice.getAttribute('aria-pressed') !== 'true';
    for (const item of touches) item.setAttribute('aria-pressed', String(selected && item === choice));
    document.querySelector('.touch-words').textContent = selected ? '“' + choice.dataset.words + '”' : '';
  });
}
