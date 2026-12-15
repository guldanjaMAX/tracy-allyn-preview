// Reviewed initial result. The full map has its own route and does not render here.
import { resultJourney } from '../shared.js';
import { renderHero } from '../chrome.js';
import { renderReport } from '../report.js';

const switches = `<div class="moments">
  <div role="group" aria-label="Choose a situation">
    <button data-example="love" aria-controls="love" aria-pressed="true">On a date</button>
    <button data-example="close" aria-controls="close" aria-pressed="false">With a partner</button>
    <button data-example="work" aria-controls="work" aria-pressed="false">At work</button>
  </div>
</div>`;
const stories = `<div class="stories" aria-live="polite" aria-atomic="true">
  <div id="love" data-cue="Picture a text asking where you’d like to go on your next date." data-stem="I am the person who says where I’d love to go." data-voice="I’d love to go dancing. Are you up for it?">
    <p>It’s the big, loud laugh your best friend knows. Usually you catch it halfway out and check their face. Tonight you finish the story.</p>
    <p>On the walk home, you text first.</p>
    <blockquote>“I had such a good time. Want to go dancing Friday?”</blockquote>
  </div>
  <div id="close" hidden data-title="You ask for the kiss you’ve been thinking about all day." data-cue="Picture a moment when you’d like to slow things down with your partner." data-stem="I am the person who asks for more time together." data-voice="Can we stay here a little longer?">
    <p>You can feel your partner getting ready to move on. You’d usually follow their lead. This time you notice how much you want to linger.</p>
    <blockquote>“Could we just kiss for a while? I love this part.”</blockquote>
  </div>
  <div id="work" hidden data-title="You say the thing you usually save for the drive home." data-cue="Picture the next time someone asks you to take on one more thing." data-stem="I am the person who asks for the time I need." data-voice="I can do Monday. Would that work?">
    <p>Everyone’s nodding as your team promises Friday. Your stomach tightens. You know whose weekend it will take to pull that off.</p>
    <p>This time you speak while everyone’s still at the table.</p>
    <blockquote>“Friday means working through the weekend. I can do Monday.”</blockquote>
  </div>
</div>`;
const exercise = `<div class="exercise">
  <label for="sentence">I am the person who…</label>
  <textarea id="sentence" rows="2" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Finish the sentence here, or on paper." aria-describedby="privacy"></textarea>
  <small id="privacy">Your words stay on this page and clear when you reload.</small>
  <details class="wordhelp"><summary>Show me an example</summary><p id="model"></p></details>
  <button type="button" id="speak" aria-expanded="false" aria-controls="ritual">Practice saying it</button>
  <div id="ritual" hidden><p id="readback" aria-live="polite"></p>
    <p>Open your phone’s voice recorder. Say your sentence slowly ten times and keep the recording for tomorrow.</p>
    <p>Next time someone asks, say one thing you’d like. It can be this simple.</p><blockquote id="voice"></blockquote>
  </div>
</div>`;
const followUp = `<div class="start">
  <p>Tomorrow, listen back and notice where you feel your words in your body.</p>
  <button id="follow" aria-haspopup="dialog">See Days 2 &amp; 3</button>
</div>`;

const component = (html) => ({ kind: 'component', html });
const p = (html) => ({ html });
const fold = (title, ...lines) => ({ kind: 'disclosure', title, blocks: lines.map(p) });
const head = (html) => ({ kind: 'subhead', html });

function initialResult(profile) {
  return {
    ...profile,
    heroKicker: 'YOU AT YOUR HIGHEST POTENTIAL',
    heroPromise: 'People tell you things they hadn’t planned to say out loud.',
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
          {
            ...fold(
              'Read the rest of the letter',
              'Let me tell you what I wish someone had told me.',
              '<strong>You do not have to perform to be loved.</strong>',
              'This report is a gentle opening. Toward greater authenticity. Toward knowing your worth. Toward effort that comes from desire, and generates more energy as a result. Toward coming home to your whole self.',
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
          p(
            'Someone gets interrupted at dinner. Everyone else moves on. A few minutes later you turn back to them and ask.',
          ),
          p('You see their shoulders drop. They get to finish the story.'),
          p(
            '<strong>That’s attunement.</strong> You heard the change in their voice. You remembered the word they stopped on.',
          ),
          fold(
            'At work',
            'You hear the hesitation behind a roomful of nods. You close your laptop and ask, “What feels risky?”',
          ),
          fold(
            'In love',
            'You feel your partner go quiet. You slow down and ask, “Would you like me to stay close?”',
          ),
        ],
      },
      {
        id: 'pattern',
        scene: 'shadow',
        eyebrow: 'Your blind spot  /  Inner authority',
        title: 'You read the room before you read yourself.',
        blocks: [
          p(
            'On a date, you notice which stories make them lean in. You tell more of those. The one you were excited to share gets left out.',
          ),
          p(
            '<em>“By the end of the night, they like me—and I still don’t know if they’ve actually met me.”</em>',
          ),
          p(
            'At work, you might wait to hear what everyone else thinks before deciding how much of your own opinion to share.',
          ),
          p(
            '<strong>Inner authority</strong> is trusting what you want enough to say it, even when you can’t tell how it will land.',
          ),
        ],
      },
      {
        id: 'possibility',
        controls: switches,
        scene: 'energy',
        eyebrow: 'What changes for you',
        title: 'You’re laughing so hard you forget to wonder if they like you.',
        blocks: [component(stories), p('<a class="quietlink" href="#practice">Try it now ↓</a>')],
      },
      {
        id: 'practice',
        scene: 'practice',
        eyebrow: 'Day 1  /  Practicing inner authority',
        title: 'Before you say “whatever works for you”…',
        blocks: [
          p(
            '<span id="cue">Picture a text asking where you’d like to go on your next date.</span> Take a breath. Notice what happens in your chest or belly.',
          ),
          head('“What would I want if I weren’t trying to be liked?”'),
          p('Give yourself a minute. Write one sentence in your own words.'),
          component(exercise),
          component(followUp),
        ],
      },
      {
        id: 'next',
        scene: 'invitation',
        eyebrow: 'Your Erotic Leadership Map  /  $12',
        title: 'Where else are you saying yes when you want to say no?',
        blocks: [
          p(
            'Your full report follows that moment from the meeting room to the bedroom. See how your four traits work together and find a practice for the moment you start to lose track of what you want.',
          ),
          fold(
            'What’s in the $12 map?',
            'Explore your strengths, the habits that can leave you feeling unknown, and what to try when you catch yourself adjusting to someone else. The map includes your four trait scores and examples for love and leadership.',
          ),
          component(
            '<button class="chapter-action" type="button" data-order aria-haspopup="dialog" aria-controls="order">Get my full map · $12</button>',
          ),
          { role: 'download-status', html: 'Read online or download the 12-page workbook.' },
          p('<a class="quietlink" href="#practice">Back to Day 1 ↑</a>'),
        ],
      },
    ],
    sections: profile.sections.filter((s) => resultJourney.includes(s.id)),
  };
}

export function renderMagnetFlow(profile, siteRoot) {
  const result = initialResult(profile);
  return `<div id="flow">
    <header class="result-masthead"><div class="result-signature" role="img" aria-label="Tracy Allyn"><span></span></div><a href="#practice">Try Day 1 ↓</a></header>
    <main class="result-main" id="main-content" tabindex="-1">
      ${renderHero(result, 'Your result', siteRoot)}
      ${renderReport(result, siteRoot)}
    </main>
    <dialog id="emails" aria-labelledby="dialogtitle">
      <h2 id="dialogtitle" tabindex="-1" autofocus>The next two days</h2>
      <h3>Day 2 &nbsp; / &nbsp; Listen back</h3>
      <p>Find a quiet spot and play your recording. Say the sentence silently. Do you feel your shoulders drop or your breath deepen? Stay with what you notice for thirty to sixty seconds.</p>
      <h3>Day 3 &nbsp; / &nbsp; Catch the moment</h3>
      <p>Remember a date or meeting when you adjusted to what someone else wanted. Did you hold your breath or start talking faster? Notice what happened in your body, then play your recording again. What do you want to say this time?</p>
      <form method="dialog">
        <button class="panel-action">Back to the practice</button>
      </form>
    </dialog>
  </div>`;
}
