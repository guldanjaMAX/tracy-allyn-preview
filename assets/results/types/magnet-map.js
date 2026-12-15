// The full report is a separate reading experience from the initial result.
// Editorial adaptation of Tracy's Magnet draft. The scenes and lines to try are illustrative.
export const magnetMap = {
  cover: {
    title: 'The Magnet',
    lead: '“I know they liked you,” your friend says. “But did you like them?”',
    copy: 'You can name the exact moment your date relaxed. It takes you a little longer to answer her question.',
  },
  chapters: [
    {
      id: 'pattern',
      label: 'Your four traits',
      title: 'Whose answer comes first?',
      photo: 'silk',
      side: 'left',
      tone: 'paper',
      lead: 'You can hear the hesitation in someone else’s yes. How soon do you hear it in your own?',
      copy: 'In the Magnet pattern, attunement comes easily. Inner authority takes practice. That gap can put you halfway through making somebody else happy before you’ve asked yourself what you want.',
    },
    {
      id: 'gift',
      label: 'Attunement',
      title: 'You catch the part they almost skip.',
      photo: 'story-listening',
      side: 'right',
      tone: 'plum',
      lead: 'Across the table, a friend says the move is going to be great. They’re grinning when they tell you about the new job. Their voice gets softer when they mention their dad.',
      copy: '“What’s it going to be like, living so far from him?” You let the question sit. They tell you about their Sunday breakfasts. They hadn’t realized how much they were going to miss those mornings until you asked.',
      folds: [
        [
          'When you’re leading',
          'The client loves your pitch. Your team goes quiet. You pause before offering to handle the hardest part yourself. “Which part of this do we still need to talk about?”',
          'The designer tells you the brief changed yesterday. Giving her room to speak saved you from volunteering for the wrong job.',
        ],
        [
          'When you’re close',
          'Your partner goes still as you reach for them. You pause. “Would you like me to stay close, or would some space feel better?” Give them time to answer.',
          'You may know the tiniest shifts in their breathing. They’re still the one who can tell you what they want.',
        ],
      ],
    },
    {
      id: 'cost',
      label: 'Inner authority',
      title: 'When did dating turn into a second job?',
      photo: 'rehearsal-chairs',
      side: 'left',
      tone: 'paper',
      lead: 'You picked a place they’d love, kept the conversation going and made sure they got home okay. Now you’re sitting on the edge of your bed, exhausted.',
      copy: 'Being wanted can feel strangely lonely when you’ve spent the whole night trying to be easy to want. You wonder who would stay if you stopped auditioning.',
      folds: [
        [
          'The moment you adjust',
          'You spot a flicker of disappointment. Before they say a word, you’re already offering to change the plan. It happens so fast that being agreeable can feel like having no preference at all.',
        ],
        [
          'What it costs you',
          'Over time the people closest to you get very good at choosing things you once said were fine. They have no idea you long for a slow morning together. How would they? You’re usually the one who invites everybody over.',
        ],
        [
          'Where to interrupt it',
          'Catch the breath you hold just before you agree. Ask yourself, “What do I want here?” If it takes a minute to find out, try saying, “Let me think about that. I’ll get back to you after lunch.”',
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
      lead: 'Choose a moment you know. Take the words that sound like you into the practice.',
    },
    {
      id: 'desire',
      label: 'Erotic energy',
      title: 'Where do you feel a yes?',
      photo: 'energy-gesture',
      side: 'left',
      tone: 'forest',
      lead: 'Think of a kiss you wanted to last longer. What told you that you wanted more?',
      copy: 'Maybe you leaned in, or noticed your breathing slow. When I talk about erotic energy, I’m talking about your capacity to feel pleasure and desire in your own body. You can get acquainted with it in the middle of an ordinary day.',
      folds: [
        [
          'Try it with your next sip',
          'Hold a warm cup between your palms. Take one sip slowly. Notice the warmth, the taste and the moment you decide whether you want another. You can put the cup down. You can take your time.',
          'That small moment of choosing is what you’re practicing. A sensation is a reason to check in. You get to decide what it means.',
        ],
        [
          'Take it into a meeting',
          'Think of the last project that made you lean forward as someone described it. What part did you want to do? At your next planning meeting, try asking for that part before volunteering for the work nobody wants.',
        ],
      ],
    },
    {
      id: 'practice',
      label: 'Three-day practice',
      title: 'Hear yourself say it.',
      photo: 'contents-book',
      side: 'right',
      tone: 'paper',
      flip: true,
      lead: 'Use one sentence for all three days. If you made a recording with your quiz result, go straight to Day 2.',
    },
    {
      id: 'week',
      label: 'The week ahead',
      title: 'Let someone get to know you.',
      photo: 'offers-coast',
      side: 'left',
      tone: 'paper',
      lead: 'This week, notice one moment when you’re about to change your answer to make somebody else comfortable.',
      copy: 'Say the part you usually leave out. “I liked you. I was hoping you’d ask me out again.” Or, “I had a lovely time and I don’t want a second date.” When your friend asks you how it went, see if you can start with how you felt.',
      signoff: 'Your yes is real because your no is available.',
      folds: [
        [
          'A next step with Tracy',
          'Mastering Inner Authority is a two-hour class with Tracy ($47). Bring a moment when you knew what someone else wanted and lost track of your own answer. The class explores how to notice those signals and make a choice you can stand behind.',
        ],
      ],
    },
  ],
  traits: {
    attunement: {
      open: 'You can hear a change in tone and stay curious long enough to ask what happened.',
      stretched: 'You decide what a silence means and hurry to make the other person feel better.',
      try: '“I noticed you got quiet. What’s going on for you?”',
    },
    authority: {
      open: 'You know what you want and can ask for it even when someone else might want something different.',
      stretched: 'You find out what they prefer first and edit your answer to match.',
      try: '“I have a different idea. Can we talk about both?”',
    },
    presence: {
      open: 'You notice the warmth in your face, the question you want to ask and whether you’re enjoying yourself while it’s happening.',
      stretched: 'You watch yourself through their eyes. Your feelings catch up with you on the way home.',
      try: 'Before answering, feel your feet on the floor and ask, “What am I feeling right now?”',
    },
    steadiness: {
      open: 'You can let a question sit unanswered. You can take a breath and keep listening when someone disagrees.',
      stretched: 'As the stakes rise, you might withdraw or talk faster and longer to win the room back.',
      try: 'After asking a question, give the other person one more breath to answer.',
    },
  },
  moments: [
    {
      id: 'date',
      label: 'On a date',
      photo: 'potential-garden',
      scene:
        'They’d love another drink. You’re having a great time, and you’d still like to go home. You hear yourself asking for the wine list.',
      signal:
        'Notice the breath you hold while you work out how to leave without making it sound like a rejection.',
      words: '“I’m ready to call it a night. I’d love to see you again. How’s Sunday?”',
      practice: 'I am the person who ends a lovely evening when I’m ready.',
    },
    {
      id: 'partner',
      label: 'With a partner',
      photo: 'story-lover',
      scene:
        'Your partner makes that little sound you love. You know exactly what feels good to them. When they ask what you’d like, your mind goes blank.',
      signal:
        'Pause long enough to feel where you want their hand. You can always ask to stop or change your mind.',
      words: '“Could you put your hand here and go a little slower? I want to feel this.”',
      practice: 'I am the person who asks for the touch I want.',
    },
    {
      id: 'work',
      label: 'At work',
      photo: 'shadow-stage',
      scene:
        'A colleague starts presenting an idea you developed together. You can see how nervous they are, so you let them take the whole meeting. Again.',
      signal:
        'Feel the moment your chin lifts and you draw breath to speak. You can support your colleague and still take the floor.',
      words: '“I’ll take this part. I’d like to show everyone how I arrived at those numbers.”',
      practice: 'I am the person who speaks up for my part in the work.',
    },
  ],
  days: [
    {
      title: 'Name what you want',
      question: 'What do I desire in this moment?',
      copy: 'Picture a date or a meeting. Write one sentence in the present tense, beginning with “I am the person who…” If you get stuck, ask, “What would I want if I weren’t trying to be liked?”',
      field: 'My sentence',
      hint: 'I am the person who…',
      end: 'Use your phone’s voice recorder. Read your sentence slowly ten times. Keep the recording for tomorrow.',
    },
    {
      title: 'Listen to your own voice',
      question: 'Where do your words land?',
      copy: 'Sit somewhere quiet with your feet on the floor. Play yesterday’s recording. Say the sentence silently. Did your shoulders drop? Is there warmth anywhere, or a little more room to breathe?',
      field: 'What I noticed',
      hint: 'Listening back, I noticed…',
      end: 'Stay with what you notice for 30 to 60 seconds. If nothing stands out, keep breathing. You can try again later.',
    },
    {
      title: 'Catch the moment you adjust',
      question: 'What happens just before you give in?',
      copy: 'Recall a recent moment when you went along with someone else. Name one physical detail without judging it. Maybe you held your breath, lifted your chin or started talking faster.',
      field: 'The cue I want to remember',
      hint: 'When I notice… I’ll pause and…',
      end: 'Play your recording again. Notice what changes. Next time you feel that cue, pause and give yourself time to choose your words.',
    },
  ],
};
