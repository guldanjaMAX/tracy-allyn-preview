import { traitDefinitions } from './shared.js';
import { shapes } from './themes.js';

const bands = { Low: 0.35, Medium: 0.65, High: 1 };
const center = 160;
const radius = 83;

function fraction(score) {
  if (Number.isFinite(score?.value) && score.value >= 0 && score.value <= 10) {
    return score.value / 10;
  }
  return Object.hasOwn(bands, score?.band) ? bands[score.band] : null;
}

export function displayScore(score) {
  if (Number.isFinite(score?.value) && score.value >= 0 && score.value <= 10) {
    return score.value + ' / 10';
  }
  return Object.hasOwn(bands, score?.band) ? score.band : 'Unavailable';
}

function point(axis, scale) {
  return [center + axis.x * radius * scale, center + axis.y * radius * scale];
}

export function renderShape(type, siteRoot = '') {
  const axes = shapes[type.shape?.toLowerCase()];
  if (!axes) return '';
  const values = axes.map(a => fraction(type.scores?.[a.trait]));
  if (values.some(v => v === null)) return '';
  const corners = axes.map(a => point(a, 1));
  const vertices = axes.map((a, i) => point(a, values[i]));
  const strengthPoint = vertices[axes.findIndex(axis => axis.trait === type.superpower)];
  const svgPoints = points => points.map(p => p.join(',')).join(' ');
  const id = 'profile-shape';
  const caption = type.name + ' profile';
  const labels = axes.map(axis => {
    const x = axis.x < 0 ? 75 : 245;
    const y = axis.y < 0 ? 44 : 264;
    const band = `<tspan x="${x}" dy="17" font-size="13">${displayScore(type.scores[axis.trait])}</tspan>`;
    return `<text class="shape-label" x="${x}" y="${y}" text-anchor="middle" fill="currentColor">${traitDefinitions[axis.trait].name}${band}</text>`;
  }).join('');
  return `<figure class="score-figure is-profile">
    <div class="shape-plot">
    ${type.chartMotion ? `<video class="chart-motion-film" hidden muted playsinline preload="none" aria-hidden="true" data-src="${siteRoot}assets/results/media/${encodeURIComponent(type.chartMotion)}"></video>` : ''}
    <svg viewBox="0 0 320 300" role="img" aria-labelledby="${id}-title ${id}-description">
      <title id="${id}-title">${caption}</title>
      <desc id="${id}-description">${axes.map(a => traitDefinitions[a.trait].name + ': ' + displayScore(type.scores[a.trait])).join('. ') + '.'}</desc>
      <g class="shape-axes" fill="none" stroke="currentColor" stroke-opacity=".3">
        ${corners.map(([x,y]) => `<path d="M160,160 L${x},${y}"/>`).join('')}
      </g>
      ${[1, .65, .35].map(scale => `<polygon class="shape-guide${scale === 1 ? ' shape-frame' : ''}" points="${svgPoints(axes.map(a => point(a, scale)))}" fill="none" stroke="currentColor"/>`).join('')}
      <polygon class="shape-fill" points="${svgPoints(vertices)}" fill="#D4B79D" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>
      ${strengthPoint ? `<g class="shape-ripples" aria-hidden="true" transform="translate(${strengthPoint.join(' ')})"><circle r="7"/><circle r="7"/></g>` : ''}
      <g class="shape-points" fill="currentColor">${vertices.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.5"/>`).join('')}</g>
      ${labels}
    </svg></div><figcaption class="shape-legend">${caption}</figcaption>
    ${strengthPoint ? '<button type="button" class="chart-motion-button" hidden>Play motion</button>' : ''}
  </figure>`;
}
