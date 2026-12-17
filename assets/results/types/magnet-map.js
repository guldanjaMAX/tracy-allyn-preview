// The full report is a separate reading experience from the initial result.
// Editorial adaptation of Tracy's Magnet draft. The scenes and lines to try are illustrative.
export const magnetMap = {
  cover: {
    title: 'The Magnet',
    lead: '“I know they liked you,” your friend says. “But did you like them?”',
    copy: 'Perhaps you get home knowing exactly how they felt about you, and with no idea how you felt about them.',
  },
  chapters: [
    {
      id: 'pattern',
      label: 'Your four traits',
      title: 'Whose answer comes first?',
      photo: 'silk',
      side: 'left',
      tone: 'paper',
      lead: 'Think of the last time you said “I’m easy.” Did you have a preference?',
      copy: 'Attunement helps you hear the hesitation in someone else’s yes. Inner authority is trusting your own judgment enough to say what you want, even when they want something different.',
    },
    {
      id: 'gift',
      label: 'Attunement',
      title: 'You hear what they almost said.',
      photo: 'story-listening',
      side: 'right',
      tone: 'plum',
      lead: 'You’re across the table from someone you’ve just met. They’re telling a funny story about moving home. On one word their voice catches, and then the story carries on.',
      copy: 'Later, when the plates have been cleared, you say, “You mentioned you moved back for family. That sounded like it mattered.” They put down their glass. “Nobody ever asks about that.”',
      folds: [
        [
          'What did you notice in yourself?',
          'Name one small shift you caught in someone today. A paused breath, a flat tone, a sudden quiet.',
          'Where did you feel it first? What did you do next to smooth, adapt, or respond?',
          'While you were reading them, what did you feel—and what did you actually want?',
        ],
        [
          'When your partner goes quiet',
          'You might feel a heaviness in your chest. Pause. “Would you like me to stay close, or would some space feel better?” Give them time to answer.',
          'What would feel good to you right now, too?',
        ],
      ],
    },
    {
      id: 'cost',
      label: 'Inner authority',
      title: '“But I’m decisive.”',
      photo: 'rehearsal-chairs',
      side: 'left',
      tone: 'paper',
      lead: 'I believe you. So was I.',
      copy: 'Ask the people who worked for me and they would tell you I was supremely confident, and that I made the hard decisions when the time came. They would be right. What they could not see was how tight my body was. Or how long I kept perfecting something that was already finished.',
      folds: [
        [
          'How much did that decision cost you?',
          'You might agree with leadership in one room and with your team in the next, and mean it both times.',
          'Think about your last hard decision. When the meeting ended, how much of it did you take home?',
        ],
        [
          'An exercise in noticing',
          'Over the next two days, see if you catch yourself softening a sentence halfway through, adding one more explanation after your point was already made, or saying yes and feeling your stomach drop.',
          'If it happens, give yourself a moment to notice the sensation. You can take your time. “Let me think about that. I’ll get back to you after lunch.”',
        ],
        [
          'Tracy’s perspective on the nervous system',
          'These are Tracy’s words for a pattern she explores in coaching. The quiz can’t tell you what your nervous system is doing or whether an exercise changes it. Keep what fits.',
          '“You can look—and genuinely feel—confident and decisive on the surface while your nervous system is running a quiet, exhausting high-alert program underneath.”',
          '“It is a rewiring: bringing what your body is still holding into line with the life you have now.”',
        ],
      ],
    },
    {
      id: 'moments',
      label: 'Love & leadership',
      title: 'What would you say out loud?',
      photo: 'potential-garden',
      side: 'right',
      tone: 'plum',
      flip: true,
      lead: 'Choose a moment you know. Try the words in your own voice.',
    },
    {
      id: 'desire',
      label: 'Erotic energy',
      title: 'That little “I want more”',
      photo: 'energy-gesture',
      side: 'left',
      tone: 'forest',
      lead: 'You peel an orange. A little oil sprays onto your fingers. You lift them to your nose and take a second breath, just because it smells so good.',
      copy: 'That second breath interests me. You felt pleasure and chose to stay with it a little longer. That’s where I’d start with erotic energy, the felt sense of wanting. This begins as solo work. No partner required.',
      folds: [
        [
          'Try it right now',
          'Run a fingertip along your sleeve. Would you like a lighter touch, more pressure, or to stop?',
          'A sensation gives you a reason to pause. You get to decide what it means.',
        ],
        [
          'Take it into a meeting',
          'Think of the last project that made you lean forward as someone described it. What part did you want to do? Try asking for that part before volunteering for the work nobody wants.',
        ],
      ],
    },
    {
      id: 'practice',
      label: 'Three-day practice',
      title: 'One sentence of your own.',
      photo: 'contents-book',
      side: 'right',
      tone: 'paper',
      flip: true,
      lead: 'Use one sentence for all three days. If you already wrote or recorded yours with the quiz, go straight to Day 2.',
    },
    {
      id: 'week',
      label: 'The week ahead',
      title: 'Let someone get to know you.',
      photo: 'offers-coast',
      side: 'left',
      tone: 'paper',
      lead: 'Pick one conversation you’re likely to have this week. What do you want the other person to know?',
      copy: 'Say the part you usually leave out. “I liked you. I was hoping you’d ask me out again.” Or, “I had a lovely time and I don’t want a second date.”',
      signoff: 'I’d love for you to come home from that conversation knowing a little more about yourself. And for the person across the table to have met a little more of you.',
    },
  ],
  traits: {
    attunement: {
      open: 'You can still hear what you want while you are listening to what they need.',
      stretched: 'You decide what a silence means and hurry to make the other person feel better.',
      try: '“I noticed you got quiet. What’s going on for you?”',
    },
    authority: {
      open: 'You know what you want before you ask anyone’s opinion.',
      stretched: 'Your opinions wait for permission, your no waits until it is welcome, and your laugh gets calibrated.',
      try: '“I have a different idea. Can we talk about both?”',
    },
    presence: {
      open: 'On a date, you know what you are feeling while you are feeling it, including whether you are enjoying yourself.',
      stretched: 'In a meeting, you rehearse your next line while someone else is still talking. In bed, you track your partner’s pleasure and lose your own.',
      try: 'Before answering, feel your feet on the floor and ask, “What am I feeling right now?”',
    },
    steadiness: {
      open: 'You can let a silence, an unanswered text, or an open decision sit.',
      stretched: 'Some days you shrink when you walk in. Other days you overcompensate and talk too much or too loudly.',
      try: 'After asking a question, give the other person one more breath to answer.',
    },
  },
  moments: [
    {
      id: 'date',
      label: 'On a date',
      photo: 'potential-garden',
      scene:
        'Their face lights up as they tell you about their favorite hike. Somehow you’ve agreed to meet at the trailhead at six on Saturday morning, and you’re already dreading the alarm.',
      signal:
        'You like them. You also hate getting up early. What would you suggest if you knew they already liked you?',
      words: '“I’d love to see you again. Six is early for me. Would you like to meet for lunch instead?”',
      practice: 'I am the person who says how I’d love to spend Saturday.',
    },
    {
      id: 'partner',
      label: 'With a partner',
      photo: 'story-lover',
      scene:
        'You feel your partner lean in. You match their pace without thinking. Then you remember how much you liked the first slow kiss, the one that made you want another.',
      signal:
        'Do you want to linger, change something or stop? Ask for what you want and let your partner answer, too. Either of you can change your mind.',
      words: '“I loved that first kiss. Can we go that slowly again?”',
      practice: 'I am the person who asks for a slow kiss.',
    },
    {
      id: 'work',
      label: 'At work',
      photo: 'shadow-stage',
      scene:
        'Everyone nods at the Friday deadline. The person who has to deliver the work goes quiet. You’re already counting the hours you could put in on Thursday night.',
      signal:
        'Before you volunteer your evening, ask yourself, “What do I usually wait until the drive home to say?”',
      words: '“I noticed a pause when we said Friday. What are we missing? I’d like us to move the review to Monday.”',
      practice: 'I am the person who asks for the time I need.',
    },
  ],
  days: [
    {
      title: 'Name what you want',
      question: 'What do I desire in this moment?',
      copy: 'Picture a date or a meeting. Here or on paper, finish “I am the person who…” in your own words. Choose one thing you can do.',
      field: 'My sentence',
      hint: 'I am the person who…',
      end: 'Save your sentence for tomorrow. If you’d like to hear your voice, use your phone to record yourself saying it slowly ten times.',
    },
    {
      title: 'Listen to your own voice',
      question: 'Where do your words land?',
      copy: 'Find a quiet spot. Reread yesterday’s sentence or play your recording. Say the sentence silently. Do your shoulders drop? Does your breath deepen?',
      field: 'What I noticed',
      hint: 'As I took in my words, I noticed…',
      end: 'Stay with what you notice for 30 to 60 seconds. If nothing stands out, keep breathing. You can try again later.',
    },
    {
      title: 'Catch the moment you adjust',
      question: 'When did you start to change your answer?',
      copy: 'Remember a date or meeting when you adjusted to what someone else wanted. Did you hold your breath or start talking faster? Reread your sentence or listen to it again.',
      field: 'The cue I want to remember',
      hint: 'When I notice… I’ll pause and…',
      end: 'Choose one small response to try next time. You can ask for a pause, say what you prefer or take more time to decide.',
    },
  ],
};
