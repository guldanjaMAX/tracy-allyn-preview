// Reviewed initial result. The full map has its own route and does not render here.
import { resultJourney, traitDefinitions } from '../shared.js';
import { traitIcon } from '../trait-icons.js';
import { displayScore } from '../shape.js';
import { renderHero } from '../chrome.js';
import { renderReport } from '../report.js';

// Use one coordinate system for the photo and the live, typeset notification.
const birthdayText = ['What do you want to', 'do for your birthday?', 'You good with what', 'we did last year?'];

function practicePhone(siteRoot) {
  return `<div class="chapter-backdrop practice-photo" aria-hidden="true">
    <svg class="phone-scene" viewBox="0 0 1536 864" preserveAspectRatio="xMaxYMid slice" focusable="false">
      <image href="${siteRoot}assets/results/media/practice-recording.webp" width="1536" height="864"/>
      <defs>
        <linearGradient id="screen-glass" x2="0" y2="1">
          <stop stop-color="#171821" stop-opacity="0"/>
          <stop offset=".37" stop-color="#232129"/>
          <stop offset=".68" stop-color="#221d26"/>
          <stop offset=".87" stop-color="#19151c"/>
          <stop offset="1" stop-color="#24191c" stop-opacity=".08"/>
        </linearGradient>
        <linearGradient id="message-glass" x2=".95" y2=".32">
          <stop stop-color="#fffaf4" stop-opacity=".98"/>
          <stop offset="1" stop-color="#e5dedc" stop-opacity=".96"/>
        </linearGradient>
      </defs>
      <g class="phone-lock" transform="matrix(1 -.114 .338 1 1024 160)" font-family="Figtree, sans-serif">
        <path d="M3 42 Q4 5 38 5 H262 Q296 4 296 38 L306 431 Q306 465 270 466 H38 Q1 467 1 431 Z" fill="url(#screen-glass)"/>
        <g fill="#fef9f3" text-anchor="middle">
          <path d="M146 41v-4a5 5 0 0 1 10 0v4" stroke="#fef9f3" stroke-width="2.4" fill="none"/>
          <rect x="143" y="40" width="16" height="12" rx="3"/>
          <text x="150" y="120" font-size="68" letter-spacing="-3" font-weight="500">9:41</text>
          <rect x="102" y="448" width="102" height="4" rx="2" opacity=".8"/>
        </g>
        <g transform="translate(15 173)">
          <rect width="273" height="171" rx="21" fill="url(#message-glass)"/>
          <rect x="16" y="14" width="26" height="26" rx="7" fill="#28b857"/>
          <path fill="white" d="M29 19c5.3 0 9.5 3.2 9.5 7.6s-4.2 7.5-9.5 7.5c-1.3 0-2.3-.1-3.4-.4l-4 2.1 1.2-3.6a7 7 0 0 1-3.3-5.6c0-4.4 4.2-7.6 9.5-7.6Z"/>
          <text x="50" y="33" font-size="16" font-weight="650" fill="#332934">Messages</text>
          <text x="255" y="32" text-anchor="end" font-size="14" fill="#61565c">now</text>
          <text class="phone-message" font-size="23" font-weight="500" letter-spacing="-.4" fill="#201725">${birthdayText.map((line, i) => `<tspan x="17" y="${68+i*27}">${line}</tspan>`).join(' ')}</text>
        </g>
      </g>
    </svg>
  </div>`;
}


// These excerpts are renders of the corresponding pages of the fillable workbook.
const excerpts = [
  {
    page: 6, label: 'Intimacy', title: 'When the kiss gets faster',
    paragraphs: [
      'You feel your partner lean in. You match their pace without thinking. Then you remember how much you liked the first slow kiss, the one that made you want another.',
      'Pause for a moment. Do you want to linger, change something or stop? Ask for what you want and let your partner answer, too. Either of you can change your mind.',
    ],
    example: 'I loved that first kiss. Can we go that slowly again?',
    question: 'What would I like more of, less of or a chance to try?',
  },
  {
    page: 7, label: 'Leadership', title: 'The nods around the table',
    paragraphs: [
      'Everyone nods at the Friday deadline. The person who has to deliver the work goes quiet. You’re already counting the hours you could put in on Thursday night.',
      'You caught something worth asking about. Give the quiet person room to speak. Then say where you stand before you volunteer your evening.',
    ],
    example: 'I noticed a pause when we said Friday. What are we missing? I’d like us to move the review to Monday.',
    question: 'What do I usually wait until the drive home to say?',
  },
  {
    page: 9, label: 'Day 1', title: 'Name what you want',
    paragraphs: [
      'Picture a date or a meeting you care about. Take a breath and ask yourself, “What do I desire in this moment?”',
      'Finish “I am the person who…” in the present tense. Choose something specific you can do, even if the other person surprises you.',
      'Keep your sentence on paper to read tomorrow. If you’d like to hear your own voice, record yourself saying it slowly ten times.',
    ],
    example: 'I am the person who asks for a slow kiss.',
    tip: 'Already have your sentence from the quiz? Go straight to Day 2.',
    question: 'What do I want in this particular moment?',
    stem: 'I am the person who…',
  },
];

function insideWorkbook(siteRoot) {
  return `<div class="workbook-samples">
    <p id="peek-label">Look inside the workbook</p>
    <div class="page-strip" role="group" aria-labelledby="peek-label">
      ${excerpts.map(({page, label, title, question}) => `<button type="button" class="page-thumb"
        data-page="${page}" data-title="${title}" data-question="${question}" aria-label="${label}, preview page ${page}, ${title}"
        aria-haspopup="dialog" aria-controls="book-reader">
        <img src="${siteRoot}assets/results/media/magnet-page-${page}.webp" width="1252" height="1620" loading="lazy" alt="">
        <span>${label} <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.55"><path d="M3 13 13 3M3 3h10v10"/></svg></span>
      </button>`).join('')}
    </div>
  </div>`;
}

const reader = `<dialog id="book-reader" aria-labelledby="page-name">
  <div class="reader-bar">
    <span class="reader-label">The Magnet workbook</span>
    <button type="button" id="reader-mode" aria-controls="reader-view">Read text</button>
    <form method="dialog"><button aria-label="Close workbook preview" autofocus>×</button></form>
  </div>
  <div class="reader-page" id="reader-view" tabindex="0" role="region" aria-labelledby="page-name">
    <img id="page-image" alt="" width="1252" height="1620">
    ${excerpts.map(({title, paragraphs, example, tip, question, stem}) => `<article hidden>
      <h3>${title}</h3>
      ${paragraphs.map((line) => `<p>${line}</p>`).join('')}
      <blockquote>“${example}”</blockquote>
      ${tip ? `<p>${tip}</p>` : ''}
      <p><strong>${question}</strong></p>
      ${stem ? `<p><strong>${stem}</strong></p>` : ''}
    </article>`).join('')}
  </div>
  <div class="reader-bar">
    <button type="button" id="prev-page" aria-label="Previous preview page">←</button>
    <span id="page-name" aria-live="polite"></span>
    <button type="button" id="next-page" aria-label="Next preview page">→</button>
  </div>
</dialog>`;


const switches = `<div class="moments">
  <div role="group" aria-label="Choose a situation">
    <button data-example="love" aria-controls="love" aria-pressed="true">My birthday</button>
    <button data-example="close" aria-controls="close" aria-pressed="false">With a partner</button>
    <button data-example="work" aria-controls="work" aria-pressed="false">At work</button>
  </div>
</div>`;
const prompts = `<div class="stories" aria-live="polite" aria-atomic="true">
  <div id="love" data-stem="I am the person who asks for the birthday I want." data-voice="I’d love a quiet dinner just the two of us this year. Can we go to that little place by the water?">
    <p><span class="phone-transcript">You get a text. “${birthdayText.join(' ')}” </span>You’re halfway through typing “Sure!” before you’ve even thought about it. How would you like to spend your birthday?</p>
  </div>
  <div id="close" hidden data-title="Before you follow their lead…" data-stem="I am the person who asks for the kiss I want." data-voice="Could we just kiss for a while? I love this part.">
    <p>Your partner leans in for a kiss. You feel their pace quicken. For a moment, pay attention to your own pace.</p>
  </div>
  <div id="work" hidden data-title="Before you volunteer your weekend…" data-stem="I am the person who asks for the time I need." data-voice="Friday means working through the weekend. I can do Monday.">
    <p>Everyone’s nodding at the Friday deadline. You’re already counting the hours you could put in on Thursday night.</p>
  </div>
</div>`;
const exercise = `<div class="exercise">
  <label for="sentence">What do I desire in this moment?</label>
  <textarea id="sentence" rows="2" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="I’d like…" aria-describedby="privacy"></textarea>
  <small id="privacy">Your answer stays here until you reload. It won’t transfer to your workbook.</small>
  <details class="wordhelp"><summary>Show me an example</summary><p id="voice"></p></details>
  <button type="button" id="speak" aria-expanded="false" aria-controls="ritual">Practice saying it</button>
  <div id="ritual" hidden><p id="readback" aria-live="polite"></p>
    <button type="button" id="keep-answer" hidden>Save my sentence (.txt)</button>
    <p>Notice how it feels to hear your own answer. Now try finishing “I am the person who…”</p>
    <blockquote id="model"></blockquote>
    <p>Keep your sentence on paper. If you’d like to hear your voice tomorrow, record yourself saying it slowly ten times on your phone.</p>
  </div>
</div>`;
const followUp = `<div class="start">
  <p>Tomorrow, take a quiet minute to come back to your words. All three practices are free.</p>
  <button id="follow" aria-haspopup="dialog">See Days 2 &amp; 3</button>
</div>`;

const component = (html) => ({ kind: 'component', html });
const p = (html) => ({ html });
const fold = (title, ...lines) => ({ kind: 'disclosure', title, blocks: lines.map(p) });

function initialResult(profile, siteRoot) {
  return {
    ...profile,
    heroKicker: 'HOW YOU LOVE AND LEAD',
    heroAction: 'Read Tracy’s letter',
    showScoreHelp: true,
    chapterImages: {
      ...profile.chapterImages,
      shadow: {
        file: 'story-listening', width: 1672, height: 941,
        mobileWidth: 762, mobileHeight: 941, mobileMaxWidth: 779,
        alt: 'Two people in conversation across a table.',
      },
    },
    heroPromise: 'People tell you their secrets before the appetizers arrive.',
    initialChapters: [
      {
        ...profile.initialChapters[0],
        blocks: [
          p('Dear One,'),
          p(
            'I see you. I see how much you give. At work, with friends, with the people you love. I see the hard work and perseverance that got you here.',
          ),
          p(
            'And I see how tired you are. Not just physically tired. Tired in your bones from running on a current that isn’t yours.',
          ),
          p('I know, because I’ve been you.'),
          p('Let me tell you what I wish someone had told me.'),
          p('<strong>You do not have to perform to be loved.</strong>'),
          {
            ...fold(
              'Read the rest of the letter',
              'You do not have to keep scanning the room to know where you stand.',
              'You do not have to work from fear of not being enough, or from forgetting what you want altogether.',
              'This is a gentle opening. Toward greater authenticity. Toward knowing your worth. Toward effort that comes from desire, and generates more energy as a result. Toward coming home to your whole self.',
              'With love, Tracy',
            ),
            closeLabel: 'Close the letter',
          },
        ],
      },
      {
        id: 'strength',
        scene: 'potential',
        eyebrow: 'Your strength  /  Attunement',
        title: '“You were saying something about your sister?”',
        blocks: [
          p('Someone starts a story at dinner and gets talked over. A few minutes later, you turn back to them. You remembered where they left off. They get to finish.'),
          p('You noticed the exact second they went quiet. That’s attunement. You heard what mattered to them and made room for it.'),
          p('<strong>What happens when you give yourself that same attention?</strong>'),
        ],
      },
      {
        id: 'pattern',
        scene: 'shadow',
        eyebrow: 'Your blind spot  /  Inner authority',
        title: 'You read the room before you read yourself.',
        blocks: [
          p('On a date, you might spend the evening working out what they want you to be, and becoming it. In bed, you track your partner’s pleasure and lose your own.'),
          p('At work, you might agree with leadership in one room and with your team in the next, and mean it both times.'),
          p('<strong>While you were reading them, what did you feel—and what did you actually want?</strong>'),
          fold(
            '“But I’m a confident and decisive person.”',
            '<strong>I believe you. So was I.</strong>',
            'Ask the people who worked for me and they would tell you I was supremely confident, and that I made the hard decisions when the time came. They would be right.',
            'What they could not see was how tight my body was. Or how long I kept perfecting something that was already finished.',
            'Inner authority means trusting your values, intuition, and judgment as the primary guide for your decisions. How much effort did it take to make your last hard call?',
          ),
          component(`<aside class="study" aria-label="Research on emotional labor">
            <p><strong>Why can it feel so tiring?</strong> There’s a name for smiling through a meeting when you’re frustrated inside. Researchers call it <em>surface acting</em>. Across 47 studies, people who did it more often reported greater emotional exhaustion.</p>
            <a href="https://cris.maastrichtuniversity.nl/ws/portalfiles/portal/74901261/Hulsheger_2011_On_the_costs_and_benefits_of_emotional.pdf#page=15" target="_blank" rel="noopener noreferrer">Read the emotional labor review (PDF) ↗</a>
          </aside>`),
        ],
      },
      {
        id: 'practice',
        scene: 'practice',
        controls: switches,
        backdrop: practicePhone(siteRoot),
        eyebrow: 'Day 1  /  Name what you want',
        title: 'Before you text back “Sure!”',
        blocks: [
          component(prompts),
          p('Pause. Take a breath. Give yourself a minute to answer.'),
          component(exercise),
          component(followUp),
        ],
      },
      {
        id: 'possibility',
        scene: 'energy',
        eyebrow: 'Your erotic energy',
        title: 'That second breath.',
        blocks: [
          p('You peel an orange. A little oil sprays onto your fingers. You lift them to your nose and take a second breath, just because it smells so good.'),
          p('That second breath interests me. You felt pleasure and chose to stay with it a little longer.'),
          p('When I talk about erotic energy, I’m talking about your life force, your vitality, <strong>the felt sense of wanting.</strong>'),
          p('Now think of a kiss you wished had lasted a little longer. Could you ask for another?'),
          component(`<aside class="study" aria-label="Research on intimacy">
            <p><strong>What happens when your pleasure matters, too?</strong> Researchers followed 122 couples for 21 days. On days when people focused on their partner’s sexual needs at the expense of their own, they reported less sexual satisfaction.</p>
            <a href="https://static1.squarespace.com/static/60465101340348032b488a55/t/6092bf3c85fe866bc422e58b/1620229949024/2019-JSPR-Impett-et-al.pdf" target="_blank" rel="noopener noreferrer">Read the couples study (PDF) ↗</a>
          </aside>`),
          fold('How does that feel in love and at work?',
            'With a partner, you ask for the kiss you’ve been thinking about all day.',
            'At work, you say the thing you usually save for the drive home.',
            'On a date, you arrive curious, not auditioning. You leave with energy left over, and you already know whether you want to see them again.'),
        ],
      },
      {
        id: 'next',
        scene: 'invitation',
        backdrop: `<div class="chapter-backdrop workbook-desk">
          <img src="${siteRoot}assets/results/media/magnet-workbook-desk.webp" width="1672" height="941" alt="The Magnet workbook shown printed beside a pen." loading="lazy">
        </div>`,
        eyebrow: 'The Magnet  /  Digital workbook',
        title: 'What did you almost say?',
        blocks: [
          p('<strong>“I loved that first kiss. Can we go that slowly again?”</strong>'),
          p('Find words for a date or a tough meeting. Write your version, then revisit how it went.'),
          component(insideWorkbook(siteRoot)),
          component(
            '<button class="chapter-action" type="button" data-order aria-haspopup="dialog" aria-controls="order">Get my workbook · $12</button>',
          ),
          { role: 'download-status', html: '12-page fillable PDF and online Map. Type your answers or print a copy.' },
          p('<a class="quietlink" href="#practice">Back to my practice ↑</a>'),
        ],
      },
    ],
    sections: profile.sections.filter((s) => resultJourney.includes(s.id)),
  };
}

function scoreHelp(profile) {
  const rows = Object.keys(profile.scores).map((key) => {
    const score = displayScore(profile.scores[key]);
    const guide = profile.scoreGuide[key];
    return `<details>
      <summary>${traitIcon(key)}<span>${traitDefinitions[key].name}</span><strong>${score}</strong></summary>
      <p>${guide.definition}</p>
      <p>${guide.levels[score].relationship}</p>
    </details>`;
  }).join('');
  return `<dialog id="score-key" aria-labelledby="score-title">
    <form method="dialog"><button autofocus aria-label="Close scores">×</button></form>
    <h2 id="score-title">Your four traits</h2>
    <p>You might hear the hesitation in someone else’s yes before you hear it in your own. Choose a trait to see an example.</p>
    <p><strong>High</strong> means a trait comes easily. <strong>Medium</strong> means it varies. <strong>Low</strong> means it may take more effort under pressure.</p>
    ${rows}
    <p class="score-note">Use these answers as a starting point for reflection. Keep what fits.</p>
  </dialog>`;
}

export function renderMagnetFlow(profile, siteRoot) {
  const result = initialResult(profile, siteRoot);
  return `<div id="flow">
    <header class="result-masthead"><div class="result-signature" role="img" aria-label="Tracy Allyn"><span></span></div></header>
    <main class="result-main" id="main-content" tabindex="-1">
      ${renderHero(result, 'Your result', siteRoot)}
      ${renderReport(result, siteRoot)}
    </main>
    ${reader}
    ${scoreHelp(result)}
    <dialog id="emails" aria-labelledby="dialogtitle">
      <h2 id="dialogtitle" tabindex="-1" autofocus>The next two days</h2>
      <h3>Day 2 &nbsp; / &nbsp; Come back to your words</h3>
      <p>Find a quiet spot. Reread your sentence or play your recording. Say the sentence silently. Do you feel your shoulders drop or your breath deepen? Stay with what you notice for thirty to sixty seconds.</p>
      <h3>Day 3 &nbsp; / &nbsp; Catch the moment</h3>
      <p>Remember a date or meeting when you adjusted to what someone else wanted. Did you hold your breath or start talking faster? Notice what happened in your body, then read or listen to your sentence again. What do you want to say this time?</p>
      <p class="save-explanation">This file includes the instructions only. Save your own sentence separately if you want to keep it.</p>
      <form method="dialog">
        <button type="button" class="save-practices" id="save-practices">Save Days 2 and 3 (.txt)</button>
        <button class="panel-action">Back to the practice</button>
      </form>
    </dialog>
  </div>`;
}
