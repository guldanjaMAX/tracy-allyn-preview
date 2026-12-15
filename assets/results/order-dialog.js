// The demo uses no processor, customer account or delivery email.
const icon = (line) =>
  `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><path d="${line}"/></svg>`;

export function orderDialog({ assets, report, pdf }) {
  return `<dialog id="order" aria-labelledby="order-heading" aria-describedby="order-notice">
    <div class="order-layout">
      <button type="button" aria-label="Close" class="order-close">${icon('M6 6l12 12M6 18 18 6')}</button>
      <div class="order-art" aria-hidden="true">
        <img class="order-bg" src="${assets}results/media/scores-ripple.webp" width="1400" height="800" alt="">
        <div class="order-book">
          <img src="${assets}results/media/magnet-workbook.png" width="612" height="792" alt="">
        </div>
      </div>
      <div class="order-body">
        <p class="order-kicker">Your order</p>
        <h2 id="order-heading" tabindex="-1" autofocus>The Magnet</h2>
        <form method="dialog" autocomplete="off" id="order-form">
          <p class="order-description">Your Erotic Leadership Map includes the full online report and a 12-page fillable PDF.</p>
          <label for="order-first">First name</label>
          <input id="order-first" value="Alex" type="text" maxlength="40" autocomplete="off" required pattern=".*\\S.*" title="Enter a first name">
          <label for="order-email">Email address</label>
          <input id="order-email" value="alex@example.com" type="email" inputmode="email" autocomplete="off" maxlength="254" required>
          <div class="order-method">${icon('M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 9h20M6 15h4')} Test card <span>•••• 4242</span></div>
          <div class="order-total"><span>One-time total</span><strong>$12.00</strong></div>
          <button type="submit" class="order-primary">Place order · $12 ${icon('M4 12h16m-6-6 6 6-6 6')}</button>
        </form>
        <div id="order-receipt" hidden>
          <p class="order-description"><span id="order-thanks">Your workbook is ready.</span> Save the 12-page PDF to your device to fill it in or print a copy.</p>
          <a class="order-primary" href="${pdf}" download="The-Magnet.pdf">${icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5')} Download my PDF</a>
          <a class="order-read" href="${report}">Read the full map online ${icon('M4 12h16m-6-6 6 6-6 6')}</a>
          <p id="order-saved" role="status"></p>
          <button class="order-reset" type="button">Try checkout again</button>
        </div>
        <p id="order-notice">Test order only. No charge or email.</p>
      </div>
    </div>
  </dialog>`;
}
