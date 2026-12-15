// Only a demo-complete flag survives navigation in the current tab.
// The form uses method="dialog" and has no named fields or payment inputs.
(() => {
  const modal = document.getElementById('order');
  if (!modal) return;

  const find = (selector) => modal.querySelector(selector);
  const form = find('form');
  const receipt = find('#order-receipt');
  const heading = find('h2');
  const triggers = document.querySelectorAll('[data-order]');
  const key = 'tracy.magnet-demo.complete';
  let done = false;

  function remember(value) {
    done = value;
    try {
      if (value) sessionStorage.setItem(key, '1');
      else sessionStorage.removeItem(key);
    } catch {
      /* Local previews also work with storage disabled. */
    }
  }
  function updateButtons() {
    for (const trigger of triggers) {
      const label = trigger.querySelector('[data-label]') || trigger;
      if (!label.dataset.initial) label.dataset.initial = label.innerHTML;
      label.innerHTML = done
        ? trigger.closest('header')
          ? '<b>My PDF</b>'
          : 'Get my PDF'
        : label.dataset.initial;
    }
  }
  function restore() {
    try {
      done = sessionStorage.getItem(key) === '1';
    } catch {
      /* In-memory only. */
    }
    updateButtons();
  }
  function render(name = '') {
    form.hidden = done;
    receipt.hidden = !done;
    find('.order-kicker').textContent = done ? 'Order confirmed' : 'Your order';
    heading.textContent = done ? 'Your map is ready.' : 'The Magnet';
    find('#order-thanks').textContent = name ? 'Thank you, ' + name + '.' : 'Your workbook is ready.';
    find('#order-notice').textContent = done
      ? 'Test order only. No payment was taken.'
      : 'Test order only. No charge or email.';
    find('#order-saved').textContent = '';
    updateButtons();
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    heading.focus({ preventScroll: true });
  }
  function start() {
    form.reset();
    remember(false);
    render();
  }
  for (const trigger of triggers) {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      render();
    });
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const first = find('#order-first').value.trim();
    remember(true);
    form.reset();
    render(first);
  });
  find('.order-reset').addEventListener('click', start);
  find('.order-close').addEventListener('click', () => modal.close());
  find('.order-read').addEventListener('click', () => modal.close());
  receipt.querySelector('[download]').addEventListener('click', () => {
    find('#order-saved').textContent = 'If your browser opens the PDF, use Share or Save to keep a copy.';
  });
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    form.reset();
    find('#order-thanks').textContent = '';
    if (location.hash === '#order') {
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch {
        /* file:// */
      }
    }
  });
  window.addEventListener('pageshow', restore);
  window.addEventListener('hashchange', () => {
    if (location.hash === '#order') start();
    else if (modal.open) modal.close();
  });
  restore();
  if (location.hash === '#order') start();
})();
