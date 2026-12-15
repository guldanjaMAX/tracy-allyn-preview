import { reportPicture } from './report-picture.js';
import { renderReadingGuide } from './reading-guide.js';
import { extendedSections, readingBlocks, readingTitle, resultJourney, sectionAnchor, traitDefinitions } from './shared.js';
import { bandMeanings } from './score-guide.js';
import { traitIcon } from './trait-icons.js';
import { displayScore } from './shape.js';
import { surfaces } from './themes.js';

// Only authored local report modules provide markup.
function picture(source, className) {
  return source ? `<img class="${className}" src="${source}" alt="" loading="lazy" decoding="async">` : '';
}

function chapterImage(id, image, siteRoot, backdrop = false) {
  if (!image) return '';
  const imageMarkup = reportPicture(image, siteRoot, backdrop ? 'chapter-backdrop' : 'story-picture');
  return backdrop ? imageMarkup : `<figure class="chapter-image chapter-image--${id}">${imageMarkup}</figure>`;
}

function renderTraitScores(profile) {
  const traits = Object.entries(traitDefinitions);
  if (!traits.some(([key]) => displayScore(profile.scores?.[key]) !== 'Unavailable')) return '';
  const readout = traits.map(([key, trait]) => {
    const level = displayScore(profile.scores?.[key]);
    const guide = profile.scoreGuide?.[key];
    const example = guide?.levels?.[level];
    const interpretation = example?.interpretation || bandMeanings[level];
    const examples = [
      example?.relationship && `<p><strong>In a relationship.</strong> ${example.relationship}</p>`,
      example?.work && `<p><strong>At work.</strong> ${example.work}</p>`
    ].filter(Boolean).join('');
    return `<div class="trait-row">
      <dt class="trait-name">${traitIcon(key)}<span>${trait.name}</span></dt>
      <dd class="trait-band"><details class="trait-score-info" name="trait-score-info">
        <summary>
          <span class="score-level">${level}</span><span class="score-info-glyph" aria-hidden="true"></span>
          <span class="score-info-label"> · ${trait.name} meaning${examples ? ' and examples' : ''}</span>
        </summary>
        <div class="score-info-copy">
          <p>${guide?.definition || trait.definition}</p>
          ${interpretation ? `<p>${interpretation}</p>` : ''}
          ${examples}
        </div>
      </details></dd>
    </div>`;
  }).join('');
  const definitions = traits.map(([, trait]) => `<div><dt>${trait.name}</dt><dd>${trait.definition}</dd></div>`).join('');
  return `<div class="score-reading">
      <dl class="score-readout" aria-label="Trait levels for ${profile.name}">${readout}</dl>
      <details class="score-definitions"><summary>Read the four trait definitions</summary><dl>${definitions}</dl></details>
    </div>
    <dialog id="score-info-dialog" class="score-modal" aria-labelledby="score-modal-title">
      <div class="score-modal-bar">
        <p class="score-modal-band"></p>
        <form method="dialog"><button type="submit" class="score-modal-close" autofocus>Close <span aria-hidden="true">×</span></button></form>
      </div>
      <div class="score-modal-content" role="region" aria-labelledby="score-modal-title" tabindex="0">
        <h3 class="score-modal-title" id="score-modal-title"></h3>
        <div class="score-modal-description"></div>
      </div>
    </dialog>`;
}

export function renderReport(profile, siteRoot = '') {
  const media = surfaces[profile.element?.toLowerCase()]?.images || {};
  function renderGroup(block) {
    const { role = '', title, blocks } = block;
    if (role === 'research') return `<ul class="research-list">${blocks.map(b => `<li>${renderBlock(b)}</li>`).join('')}</ul>`;
    const heading = title ? `<h3 class="block-heading">${title}</h3>` : '';
    const inner = renderBlocks(blocks);
    if (role === 'costs') return `<details class="shadow-costs"><summary>${title}</summary>${inner}</details>`;
    if (role === 'trait') return `<details class="trait-details">
      <summary>${heading}<span class="disclosure-indicator" aria-hidden="true"></span></summary>
      <div class="trait-comparison">${inner}</div></details>`;
    return `<div class="report-block ${role}">${heading}<div class="block-body">${inner}</div></div>`;
  }

  function renderBlock(block) {
    const role = block.role || '';
    switch (block.kind) {
      case 'kicker':
        return `<p class="strength-label" id="${block.id}">${block.html}</p>`;
      case 'disclosure': {
        const id = block.id ? `id="${block.id}"` : '';
        if (!block.closeLabel) return disclosure(block.title, renderBlocks(block.blocks), id);
        return `<details class="chapter-detail letter-fold"><summary><span class="when-closed">${block.title}</span><span class="when-open">${block.closeLabel}</span></summary>
          <div class="detail-body">${renderBlocks(block.blocks)}<button type="button" class="letter-close" hidden>${block.closeLabel}</button></div></details>`;
      }
      case 'chapterAction':
        if (block.href) return `<a class="chapter-action" href="${block.href}">${block.label}</a>`;
        return `<button type="button" class="chapter-action" disabled aria-describedby="report-download-status">${block.label}</button>
          <p class="download-status" id="report-download-status">${block.pending}</p>`;
      case 'component': return block.html;
      case 'group': return renderGroup(block);
      case 'scores': return renderTraitScores(profile);
      case 'list': {
        const cls = role === 'contents' ? 'contents-list' : 'report-list';
        return `<ul class="${cls}">${block.items.map(item => `<li>${item}</li>`).join('')}</ul>`;
      }
      case 'subhead': return `<h3 class="block-heading ${role}">${block.html}</h3>`;
      case 'quote': return `<blockquote class="report-quote ${role}"><p>${block.html}</p></blockquote>`;
      case 'placeholder': return `<p class="review-note ${role}">${block.html}</p>`;
      default: return `<p class="prose ${role}">${block.html}</p>`;
    }
  }
  function renderBlocks(blocks = []) {
    return blocks.map(renderBlock).join('');
  }
  function disclosure(label, body, attributes = '') {
    return `<details class="chapter-detail" ${attributes}><summary>${label}</summary><div class="detail-body">${body}</div></details>`;
  }
  function chapterBody(section) {
    const { id, blocks = [] } = section;
    const withRole = role => blocks.find(block => block.role === role);
    function fold(label, items) {
      return items.length ? disclosure(label, renderBlocks(items)) : '';
    }
    switch (id) {
      case 'opening': {
        const letter = blocks.filter(block => !['congratulations', 'contents-intro'].includes(block.role));
        return profile.openings?.introduction?.copy ? fold('Read Tracy’s welcome', letter) : renderBlocks(letter);
      }
      case 'scores': {
        const story = withRole('score-example');
        const explanation = blocks.filter(block => ['type-pattern', 'score-explanation'].includes(block.role));
        return renderTraitScores(profile) +
          (story ? disclosure(story.title, renderBlocks(story.blocks)) : '') +
          fold('How these traits fit together', explanation) +
          renderBlocks(blocks.filter(block => block.kind !== 'scores' && !['score-example', 'type-pattern', 'score-explanation', 'score-close'].includes(block.role)));
      }
      case 'superpower': {
        const stories = [];
        for (const [key, label] of [['lover-story', 'In a relationship'], ['leader-story', 'At work']]) {
          const scene = withRole(key);
          if (!scene) continue;
          const art = scene.image || media[key];
          const image = typeof art === 'string' ? picture(siteRoot + art, 'story-image') : chapterImage(key, art, siteRoot);
          stories.push(disclosure(label, `<article class="story-card reading-scene ${key}">${image}<div class="scene-width"><div class="story-copy"><h3 class="block-heading">${scene.title}</h3>${renderBlocks(scene.blocks)}</div></div></article>`, `id="${key}" name="strength-stories"`));
        }
        const research = blocks.filter(block => ['science', 'research'].includes(block.role));
        const prose = blocks.filter(block => !['science', 'research', 'lover-story', 'leader-story'].includes(block.role));
        if (!stories.length && !research.length) return renderBlocks(prose);
        const more = renderBlocks(prose) + `<div class="strength-stories">${stories.join('')}</div>` +
          fold('Read the research', research);
        const trait = traitDefinitions[profile.superpower];
        return disclosure(trait ? `More about ${trait.name.toLowerCase()}` : 'More about this strength', more);
      }
      case 'potential':
        return fold('See all four traits at their best', blocks);
      case 'shadow':
        return profile.openings?.shadow?.copy ? fold('More about this pattern', blocks) : renderBlocks(blocks);
      case 'practice': {
        const day = withRole('day-one');
        if (!day) return renderBlocks(blocks);
        const summary = day.blocks.filter(block => ['practice-stem', 'practice-directions'].includes(block.role));
        const hasFurtherInstructions = day.blocks.length > summary.length;
        return `<div class="day-one">${renderBlocks(summary.length ? summary : day.blocks)}</div>` +
          (summary.length && hasFurtherInstructions ? fold('Read Tracy’s full instructions', day.blocks) : '');
      }
      case 'energy':
        return fold('Read Tracy’s explanation', blocks.filter(block => !['energy-opening', 'energy-copy', 'substack'].includes(block.role))) +
          renderBlocks(blocks.filter(block => block.role === 'substack'));
      case 'news':
      case 'offers':
        return blocks.map(block => block.kind === 'group'
          ? disclosure(block.title, renderBlocks(block.blocks)) : renderBlock(block)).join('');
      case 'invitation': {
        const availability = withRole('availability');
        return fold('About the class', blocks.filter(block => block !== availability)) +
          (availability ? `<p class="availability-note">${availability.html}</p>` : '');
      }
      default: return renderBlocks(blocks);
    }
  }
  function renderSection(section) {
    const id = sectionAnchor(section.id);
    if (id === 'reading' && (!section.blocks?.length || section.blocks === readingBlocks)) {
      return renderReadingGuide({title: section.title || readingTitle, blocks: readingBlocks});
    }
    const opening = profile.openings?.[id];
    const image = profile.chapterImages?.[id];
    const artwork = image ? chapterImage(id, image, siteRoot, true) : '';
    const title = opening?.title || section.title || profile.name;
    const eyebrow = opening?.eyebrow || (id === 'superpower' ? 'Your strength' : '');
    const label = eyebrow ? `<div class="strength-label">${id === 'superpower' ? traitIcon(profile.superpower) : ''}${eyebrow}</div>` : '';
    const subhead = opening?.subhead ? `<p class="chapter-subhead">${opening.subhead}</p>` : '';
    const copy = opening?.copy ? `<p class="chapter-copy">${opening.copy}</p>` : '';
    const anchor = id === 'practice' ? '<span id="day-one" class="practice-anchor" aria-hidden="true"></span>' : '';
    const body = chapterBody(section);
    return `<section class="report-section scene-chapter section-${id}" id="${id}" data-section="${id}" aria-labelledby="${id}-title">
      ${artwork}${anchor}<div class="section-inner"><header class="section-heading">${label}<h2 class="section-title" id="${id}-title">${title}</h2>${subhead}</header>
      <div class="section-body">${copy}${body}</div></div></section>`;
  }
  function renderInitialChapter(chapter) {
    const { id, scene, eyebrow, title, blocks, letterFilm } = chapter;
    const image = profile.chapterImages?.[scene];
    let backdrop = chapterImage(scene, image, siteRoot, true);
    if (letterFilm) {
      const base = siteRoot + 'assets/results/media/' + letterFilm;
      const fallback = siteRoot + 'assets/results/media/' + image.file;
      backdrop = `<div class="chapter-backdrop letter-film-backdrop">
        <div class="letter-film-frame">
          <picture><source media="(max-width: 779px)" srcset="${base}-mobile.webp" data-final="${base}-mobile-end.webp">
            <img src="${base}.webp" data-final="${base}-end.webp" data-fallback="${fallback}" alt="" loading="lazy" decoding="async"></picture>
          <video id="${id}-film" muted playsinline preload="none" aria-hidden="true"
            data-desktop="${base}.mp4" data-mobile="${base}-mobile.mp4"></video>
          <button type="button" class="letter-replay" aria-controls="${id}-film" hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/></svg>
            <span>Replay</span>
          </button>
        </div>
      </div>`;
    }
    return `<section class="report-section scene-chapter initial-chapter section-${scene}" id="${id}" aria-labelledby="${id}-title">
      ${backdrop}<div class="section-inner">
        <header class="section-heading">${eyebrow ? `<div class="strength-label">${scene === 'superpower' ? traitIcon(profile.superpower) : ''}${eyebrow}</div>` : ''}
          ${chapter.controls || ''}<h2 class="section-title" id="${id}-title"${chapter.controls ? ' aria-live="polite"' : ''}>${title}</h2></header>
        <div class="section-body">${renderBlocks(blocks)}${letterFilm ? `<img class="letter-signature" src="${siteRoot}assets/logos/tracy-allyn-selected-signature.png" width="1120" height="400" alt="Tracy Allyn" loading="lazy" decoding="async">` : ''}</div>
      </div></section>`;
  }
  const sections = new Map(profile.sections.map(section => [section.id, section]));
  const path = profile.initialChapters
    ? profile.initialChapters.map(renderInitialChapter).join('')
    : resultJourney.filter(id => sections.has(id)).map(id => renderSection(sections.get(id))).join('');
  const chapters = extendedSections(profile);
  if (!chapters.length) return path;

  const contents = sections.get('contents');
  const index = contents ? renderBlocks(contents.blocks) : `<ul class="contents-list">${chapters.map(section =>
    `<li><a href="#${section.id}">${profile.openings?.[section.id]?.title || section.title}</a></li>`).join('')}</ul>`;
  const fullReport = chapters.map(section => section.id === 'energy'
    ? `<div id="deeper-reading">${renderSection(section)}</div>`
    : renderSection(section)).join('');
  return path + `<details class="deeper-reading" id="contents"><summary>Read the full ${profile.name.replace(/^The /, '')} report</summary>
    <nav class="report-index" aria-label="Report chapters">${index}</nav>
    ${fullReport}</details>`;
}

export function renderReportNav(profile) {
  const ids = new Set(profile.sections.map(section => section.id));
  const links = [
    ids.has('scores') && '<a href="#scores">Four traits</a>',
    ids.has('practice') && '<a href="#day-one">First practice</a>',
    extendedSections(profile).length > 0 && '<a href="#contents">Full report</a>'
  ].filter(Boolean).join('');
  return links ? `<nav class="report-jump" aria-label="Report navigation"><div>
        <span>In this report</span>${links}
      </div><i class="reading-progress" aria-hidden="true"></i></nav>` : '';
}
