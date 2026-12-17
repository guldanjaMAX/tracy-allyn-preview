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
        <h2 id="order-heading" tabindex="-1" autofocus>The Magnet workbook</h2>
        <form method="dialog" autocomplete="off" id="order-form">
          <p class="order-description">Work through three days of guided exercises in your 12-page digital workbook. Fill it in on your device or print a copy. Your online Map is included.</p>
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
          <a class="order-primary" href="${pdf}" download="The-Magnet.pdf">${icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5')} Download my workbook</a>
          <a class="order-read" href="${report}">Open my online Map ${icon('M4 12h16m-6-6 6 6-6 6')}</a>
          <p id="order-saved" role="status"></p>
        </div>
        <p id="order-notice">Test order only. No charge or email.</p>
      </div>
    </div>
    <div id="workshop" hidden role="region" aria-labelledby="workshop-title">
      <img class="workshop-photo" src="${assets}results/media/rehearsal-chairs.webp" alt="" fetchpriority="low">
      <div class="workshop-copy">
        <p class="workshop-kicker">Two hours with Tracy Allyn &nbsp; / &nbsp; $149</p>
        <h3 id="workshop-title" tabindex="-1">Becoming the Magnet</h3>
        <div id="workshop-invite">
          <p>It’s one thing to know what you want on the drive home. What would it feel like to say it while you’re still at the table?</p>
          <p>Bring one moment from your workbook. We’ll practice noticing your own yes or no, asking for what you want and letting the other person answer.</p>
          <div class="workshop-actions">
            <button class="workshop-cta" id="workshop-review" type="button">Review workshop · $149</button>
            <button class="workshop-pass" type="button">Just my workbook</button>
          </div>
        </div>
        <div id="workshop-confirm" hidden>
          <p>You already have your $12 workbook. This optional workshop is a separate, one-time purchase of $149.</p>
          <p><strong>Test order only.</strong> No payment, reservation or email.</p>
          <div class="workshop-actions">
            <button class="workshop-cta" id="workshop-add" type="button">Add workshop · $149</button>
            <button class="workshop-pass" type="button">Just my workbook</button>
          </div>
        </div>
        <div id="workshop-added" hidden>
          <p><strong>Workshop added to your test order.</strong></p>
          <p>Workbook $12 &nbsp; + &nbsp; Workshop $149 &nbsp; = &nbsp; $161 total</p>
          <p>No payment was taken. No seat was reserved.</p>
          <button class="workshop-cta" id="workshop-return" type="button">Back to my workbook ↑</button>
        </div>
      </div>
    </div>
    <button class="order-reset" type="button" hidden>Try checkout again</button>
  </dialog>`;
}
