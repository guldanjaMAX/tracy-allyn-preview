import { traitDefinitions } from './shared.js';
import { traitIcon } from './trait-icons.js';

export function renderReadingGuide({title, blocks}, variant = 'facets', id = 'reading') {
  const parts = blocks.filter(block => block.html?.startsWith('<strong>'));
  const traits = Object.entries(traitDefinitions).map(([key, trait]) =>
    `<li>${traitIcon(key)}<span>${trait.name}</span></li>`).join('');
  const [scores, type] = parts.map(block => {
    const [, label, description] = block.html.match(/^<strong>(.*?)\.<\/strong> (.*)$/);
    return `<h3>${label}</h3><p>${description.replace(/:$/, '.')}</p>`;
  });
  const interpretation = blocks.filter(block => block.role === 'score-interpretation')
    .map(block => `<p>${block.html}</p>`).join('');
  return `<section id="${id}" class="report-section section-reading reading-guide guide-${variant}" data-section="reading" aria-labelledby="${id}-title">
    <div class="guide-inner"><header class="guide-heading"><h2 id="${id}-title">${title}</h2>
      <p class="chapter-subhead">${blocks[0].html}</p></header>
      <div class="guide-parts">
        <div class="guide-scores">${scores}<ul class="guide-traits" aria-label="Four traits">${traits}</ul></div>
        <div class="guide-type">${type}</div>
      </div>
      <div class="guide-foot"><details class="reading-details"><summary>What do high and low scores mean?</summary>${interpretation}</details>
      <p class="guide-note">${blocks.at(-1).html}</p></div>
    </div>
  </section>`;
}
