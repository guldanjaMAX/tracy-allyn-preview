// Store only demo choices in this tab. No form contents or reflections leave the page.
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
  const workshop = find('#workshop');
  const offerKey = 'tracy.magnet-demo.workshop';
  const workshopReturn = document.getElementById('workshop-return-invite');
  let done = false;
  let choice = 'invite';

  function updateInvitation() {
    if (workshopReturn) workshopReturn.hidden = !done || choice !== 'invite';
  }
  function showOffer(step, moveFocus = true) {
    updateInvitation();
    modal.classList.toggle('reviewing-workshop', step === 'confirm' && done);
    modal.setAttribute('aria-labelledby', step === 'confirm' ? 'workshop-title' : 'order-heading');
    modal.setAttribute('aria-describedby', step === 'confirm' ? 'workshop-test' : 'order-notice');
    workshop.hidden = !done || step === 'pass';
    find('.order-reset').hidden = !done;
    for (const name of ['invite', 'confirm', 'added']) {
      find('#workshop-' + name).hidden = step !== name;
    }
    if (!moveFocus) return;
    const focus = workshop.hidden ? receipt.querySelector('[download]') : find('#workshop-title');
    focus.focus({ preventScroll: true });
    if (workshop.hidden || step === 'confirm') modal.scrollTop = 0;
    else workshop.scrollIntoView({ block: 'nearest' });
  }

  function chooseOffer(step) {
    choice = step;
    try {
      if (step === 'invite') sessionStorage.removeItem(offerKey);
      else sessionStorage.setItem(offerKey, step);
    } catch {
      // Session storage can be unavailable when reviewing the file offline.
    }
    showOffer(step, done);
  }
  find('#workshop-review').addEventListener('click', () => showOffer('confirm'));
  for (const button of workshop.querySelectorAll('.workshop-pass')) {
    button.addEventListener('click', () => chooseOffer('pass'));
  }
  find('#workshop-add').addEventListener('click', () => chooseOffer('added'));
  find('#workshop-return').addEventListener('click', () => {
    modal.scrollTop = 0;
    receipt.querySelector('[download]').focus({ preventScroll: true });
  });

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
    updateInvitation();
    for (const trigger of triggers) {
      const label = trigger.querySelector('[data-label]') || trigger;
      if (!label.dataset.initial) label.dataset.initial = label.innerHTML;
      label.innerHTML = done
        ? trigger.closest('header')
          ? '<b>Workbook</b>'
          : 'Open my workbook'
        : label.dataset.initial;
    }
  }
  function restore() {
    try {
      done = sessionStorage.getItem(key) === '1';
      const saved = sessionStorage.getItem(offerKey);
      choice = done && ['added', 'pass'].includes(saved) ? saved : 'invite';
    } catch {
      /* In-memory only. */
    }
    updateButtons();
  }
  function render(name = '') {
    form.hidden = done;
    receipt.hidden = !done;
    showOffer(choice, false);
    find('.order-kicker').textContent = done ? 'Order confirmed' : 'Your order';
    heading.textContent = done ? 'Your workbook is ready.' : 'The Magnet workbook';
    find('#order-thanks').textContent = name ? 'Thank you, ' + name + '.' : '';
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
    chooseOffer('invite');
    render();
  }
  for (const trigger of triggers) {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      render();
    });
  }
  if (workshopReturn) {
    workshopReturn.querySelector('button').addEventListener('click', () => {
      if (!done || choice !== 'invite') return;
      render();
      showOffer('confirm');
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
    find('#order-saved').textContent = 'Save a copy before you type in the PDF. Your answers stay separate from the online Map.';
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
