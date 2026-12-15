// No analytics or persistence. Notes leave the page only through the reader's Save button.
(() => {
  const find = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const byId = (id) => document.getElementById(id);

  for (const trigger of all('[data-popup]')) {
    trigger.addEventListener('click', () => {
      const dialog = byId(trigger.dataset.popup);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  for (const dialog of all('dialog:not(#order)')) {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.closest('a')) dialog.close();
    });
  }

  const practice = byId('practice');
  const notes = all('textarea');
  const save = byId('save');
  const echoSentence = () => {
    const sentence = notes[0].value.trim();
    for (const echo of all('.echo')) {
      echo.textContent = sentence;
      echo.hidden = !sentence;
    }
    save.disabled = !notes.some((note) => note.value.trim());
  };
  notes.forEach((note) => note.addEventListener('input', echoSentence));
  window.addEventListener('pageshow', echoSentence);
  save.addEventListener('click', () => {
    const lines = notes.map((note, i) => {
      const heading = note.closest('.day').querySelector('h3').textContent;
      return ['Day ' + (i + 1) + ' · ' + heading, note.labels[0].textContent, note.value.trim()].join('\n');
    });
    const blob = new Blob(['The Magnet · My practice\n\n' + lines.join('\n\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'My-practice.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  });

  const timer = byId('timer');
  const reset = byId('reset');
  const readout = find('.timer time');
  const message = find('.timer [role=status]');
  let interval = 0;
  let remaining = 30000;
  let until;
  function showTime() {
    readout.textContent = '0:' + String(Math.ceil(remaining / 1000)).padStart(2, '0');
  }
  function stopTimer() {
    clearInterval(interval);
    interval = 0;
    timer.textContent = remaining ? 'Resume' : 'Start again';
  }
  function tick() {
    remaining = Math.max(0, until - Date.now());
    showTime();
    if (!remaining) {
      stopTimer();
      message.textContent = 'Thirty seconds have passed.';
    }
  }
  timer.addEventListener('click', () => {
    if (interval) {
      tick();
      stopTimer();
      return;
    }
    if (!remaining) remaining = 30000;
    message.textContent = '';
    until = Date.now() + remaining;
    reset.hidden = false;
    timer.textContent = 'Pause';
    interval = setInterval(tick, 200);
    tick();
  });
  reset.addEventListener('click', () => {
    stopTimer();
    remaining = 30000;
    showTime();
    message.textContent = '';
    timer.textContent = 'Start 30 seconds';
    reset.hidden = true;
    timer.focus();
  });

  function select(button) {
    const id = button.getAttribute('aria-controls');
    for (const item of button.parentNode.querySelectorAll('button')) {
      item.setAttribute('aria-pressed', String(item === button));
      byId(item.getAttribute('aria-controls')).hidden = item !== button;
    }
    if (practice.contains(button)) {
      if (id !== 'day-2' && interval) stopTimer();
      return;
    }
    byId('moments').dataset.current = id;
    for (const img of all('[data-image]')) img.hidden = img.dataset.image !== id;
    for (const example of all('[data-example]')) example.hidden = example.dataset.example !== id;
    byId('situation').textContent = '· ' + button.textContent;
  }
  for (const button of all('.switch button')) {
    button.addEventListener('click', () => select(button));
  }
  const goToDay = (day) => {
    const id = 'day-' + day;
    select(find('[aria-controls="' + id + '"]'));
    byId(id).querySelector('h3').focus({ preventScroll: true });
    find('#practice .switch').scrollIntoView({ block: 'start' });
  };
  for (const button of all('[data-day]')) {
    button.addEventListener('click', () => goToDay(button.dataset.day));
  }
  for (const link of all('[data-use]')) {
    link.addEventListener('click', () => {
      select(find('[aria-controls="day-1"]'));
      find('.starter').open = true;
    });
  }
})();
