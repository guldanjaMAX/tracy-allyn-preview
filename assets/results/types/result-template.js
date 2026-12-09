// Copy this module into the matching named type file when its copy is ready.
// catalog.js registers result types. This worksheet itself has no reader-facing route.
// Build with node scripts/build-magnet.mjs <registered-slug>, or view result.html?type=<registered-slug>.
export default {
  slug: '',
  name: '',
  heroIntro: '',             // The context for this quiz result.
  promise: '',               // Something this reader would recognize before hearing a trait label.
  recognitionExamples: [],   // Short everyday examples can take the place of the opening sentence.
  superpower: '',            // presence, steadiness, attunement, or authority.
  growthEdge: '',            // The trait Tracy wants this reader to practice.
  openings: {
    introduction: {
      title: 'A note from Tracy',
      copy: '',              // An actual line from her letter or a reviewed adaptation.
    },
    superpower: {
      eyebrow: 'Your strength',
      title: '',             // What do people trust or appreciate about this person?
      subhead: '',
      copy: '',              // Give one scene that shows the effect on someone else.
    },
    shadow: {
      eyebrow: 'Your blind spot',
      title: '',             // Where can this same quality cost the reader something?
      subhead: '',
      copy: '',              // Describe the experience from the reader’s side.
    },
    practice: {
      title: '',             // Tracy’s named first step for this particular type.
      subhead: '',           // Why this practice fits the pattern the reader just recognized.
      copy: '',              // The setting or question that starts the practice.
    },
    news: {
      title: '',             // What can they actually do next?
      copy: '',              // Next day's practice or the next available resource.
    },
  },
  sections: [
    { id: 'opening', blocks: [] },
    { id: 'superpower', blocks: [] },
    { id: 'shadow', blocks: [] },
    { id: 'practice', blocks: [{ kind: 'paragraph', html: '' }] },
    { id: 'news', blocks: [] },
  ],
  // Optional fields, once supported by this type’s source material:
  // element, shape, scores, scoreGuide, chapterImages, and extra sections such as scores or invitation.
  // scores uses the four trait keys above, each with { band: 'Low' | 'Medium' | 'High', value: null }
  // or an actual 0–10 value. A shape uses a registered layout in themes.js.
  // For responsive photographs, use the desktop and mobile chapterImages entries in magnet.js as examples.
};
