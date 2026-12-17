const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const firstHeadline = $('#practice-title').textContent;
const input = $('#sentence'),
  drafts = new Map();
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) input.value = '';
});
let selected = '';
function showMoment(b) {
  if (selected === b.dataset.example) return;
  if (selected) drafts.set(selected, input.value);
  selected = b.dataset.example;
  for (const q of $$('[data-example]')) {
    q.setAttribute('aria-pressed', String(b === q));
    $('#' + q.dataset.example).hidden = b !== q;
  }
  const scene = document.getElementById(selected);
  $('#practice-title').textContent = scene.dataset.title || firstHeadline;
  $('#model').textContent = scene.dataset.stem;
  $('#voice').textContent = '“' + scene.dataset.voice + '”';
  input.value = drafts.get(selected) || '';
  $('.wordhelp').open = false;
  $('#ritual').hidden = true;
  $('#readback').textContent = '';
  $('#speak').setAttribute('aria-expanded', 'false');
  $('#speak').textContent = 'Practice saying it';
}
for (const b of $$('[data-example]')) b.onclick = () => showMoment(b);
showMoment($('[data-example=love]'));
function words() {
  const s = input.value.trim();
  $('#readback').textContent = s || 'Read your answer from the page, or say it quietly to yourself.';
}
input.addEventListener('input', words);
$('#speak').onclick = () => {
  const show = $('#ritual').hidden;
  words();
  $('#ritual').hidden = !show;
  $('#speak').setAttribute('aria-expanded', String(show));
  $('#speak').textContent = show ? 'Edit my sentence' : 'Practice saying it';
  if (show) $('#ritual').scrollIntoView({ block: 'nearest' });
  else input.focus();
};
$('#follow').onclick = () => $('#emails').showModal();

// Only the general guidance is exported. Private reflections stay on the page.
$('#save-practices').onclick = () => {
  const lines = $$('#emails h3, #emails p').map((el) => el.textContent);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.join('\n\n')], { type: 'text/plain;charset=utf-8' }));
  a.download = 'My-next-two-days.txt';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
};

// Reuse the thumbnail source so the large view also works offline.
const preview = $('#book-reader');
const samplePages = $$('.page-thumb');
const sampleImage = $('#page-image');
const pageTexts = $$('#reader-view article');
let currentPage;
function setReadingMode(textMode) {
  sampleImage.hidden = textMode;
  pageTexts.forEach((article, i) => { article.hidden = !textMode || i !== currentPage; });
  $('#reader-mode').textContent = textMode ? 'View page' : 'Read text';
  $('#reader-view').scrollTop = 0;
}
$('#reader-mode').onclick = () => setReadingMode(!sampleImage.hidden);
function showPage(index) {
  currentPage = (index + samplePages.length) % samplePages.length;
  const button = samplePages[currentPage];
  const { page, title, question } = button.dataset;
  sampleImage.src = button.querySelector('img').src;
  sampleImage.alt = title + '. Workbook prompt: ' + question;
  $('#page-name').textContent = 'Page ' + page + ' · ' + title;
  setReadingMode(sampleImage.hidden);
}
samplePages.forEach((button, i) => {
  button.onclick = () => {
    sampleImage.hidden = false;
    showPage(i);
    preview.showModal();
  };
});
$('#prev-page').onclick = () => showPage(currentPage - 1);
$('#next-page').onclick = () => showPage(currentPage + 1);
preview.onkeydown = (event) => {
  if (event.key === 'ArrowRight') showPage(currentPage + 1);
  if (event.key === 'ArrowLeft') showPage(currentPage - 1);
};
preview.onclick = (event) => {
  if (event.target !== preview) return;
  const rect = preview.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) preview.close();
};
