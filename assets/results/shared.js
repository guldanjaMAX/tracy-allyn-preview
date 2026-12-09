export const quizName = "What type of lover are you in leadership?";

// Published profiles share the reader's path. Each type provides its own copy and practice.
export const resultJourney = ['opening', 'superpower', 'shadow', 'practice', 'news'];

export function sectionAnchor(id) {
  return id === 'opening' ? 'introduction' : id;
}

export function extendedSections(profile) {
  return profile.sections.filter(section => section.id !== 'contents' && !resultJourney.includes(section.id));
}

export const traitDefinitions = {
  "presence": {
    "name": "Presence",
    "definition": "The state of inhabiting your own body in the current moment, bringing undivided attention to your internal physical signals, thoughts, and emotions as they happen without distraction from the past or future."
  },
  "steadiness": {
    "name": "Grounded steadiness",
    "definition": "The capacity to maintain a calm, regulated nervous system under acute pressure—slowing down reactivity to make clear, unhurried decisions while broadcasting a physiological steadiness that down-regulates stress and anchors the room or partner."
  },
  "attunement": {
    "name": "Attunement",
    "definition": "The ability to perceive unspoken shifts in another person or group through subtle bodily cues and respond in real time to guide relational outcomes."
  },
  "authority": {
    "name": "Inner authority",
    "definition": "Standing firmly in your own somatic truth and direction while remaining open to others—initiating and holding boundaries without approval-seeking, people-pleasing, defensiveness, or dominance."
  }
};

export const readingTitle = "How to read your quiz results";

export const readingBlocks = [
  {
    "kind": "paragraph",
    "html": "Your result has two parts."
  },
  {
    "kind": "paragraph",
    "html": "<strong>Four scores.</strong> One for each trait that great leaders and great lovers share:"
  },
  {
    "kind": "list",
    "items": [
      "presence,",
      "grounded steadiness,",
      "attunement,",
      "and inner authority."
    ]
  },
  {
    "kind": "paragraph",
    "html": "<strong>One type.</strong> Your type comes from the shape of all four scores together, not from any single one."
  },
  {
    "kind": "paragraph",
    "role": "score-interpretation",
    "html": "A high score means that capacity is available to you most of the time, including under pressure. A lower score means it is stretched. It is there, and it goes offline when the stakes rise: on a date you care about, or in a meeting that matters."
  },
  {
    "kind": "paragraph",
    "role": "score-interpretation",
    "html": "These levels describe a pattern. Think about a recent conversation and notice which parts feel familiar to you."
  },
  {
    "kind": "paragraph",
    "html": "This is a self-assessment, not a diagnosis. Read it for recognition. Keep what fits."
  }
];

export const sharedUnwritten = {
  "kind": "placeholder",
  "role": "shared-copy",
  "html": "[Tracy to write: the section shared by every type]"
};
