const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const firstHeadline = $('#possibility-title').textContent;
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
  $('#possibility-title').textContent = scene.dataset.title || firstHeadline;
  $('#cue').textContent = scene.dataset.cue;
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
  $('#readback').textContent = s
    ? s.match(/^I am the person who\b/i)
      ? s
      : 'I am the person who ' + s
    : 'Read the sentence you wrote on paper, or say it in your own words.';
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
