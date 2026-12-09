import { types } from './catalog.js';
import { quizName } from './shared.js';
import { renderFooter, renderHeader, renderHero } from './chrome.js';
import { bindReportControls } from './controls.js';
import { renderReport, renderReportNav } from './report.js';

const slug = new URL(location.href).searchParams.get('type') || 'magnet';
const type = Object.hasOwn(types, slug) ? types[slug] : null;

function render() {
  const hasReport = !!type?.sections?.length;
  document.title = [type?.name || 'Your quiz result', quizName, 'Tracy Allyn'].join(' | ');
  let view;
  if (hasReport) {
    if (type.element) document.body.dataset.element = type.element.toLowerCase();
    if (type.shape) document.body.dataset.shape = type.shape.toLowerCase();
    view = renderHero(type, quizName) + renderReportNav(type) + renderReport(type);
  } else {
    const heading = type ? type.name : 'Result unavailable';
    const message = type ? 'This report is in development.' : 'We could not find that result.';
    view = `<section class="report-section stub-page"><div class="section-inner"><h1>${heading}</h1>
      <p>${message}</p><a href="result.html?type=magnet">Read the Magnet report</a></div></section>`;
  }
  document.getElementById('result-page').innerHTML = renderHeader() +
    `<main id="main-content" tabindex="-1" class="result-main">${view}</main>` + renderFooter(type?.sections?.some(section => section.id === 'practice'));
  bindReportControls();
}
render();
