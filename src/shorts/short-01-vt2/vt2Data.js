export const VT2_BGM = {
  src: 'bgm/digital-corporate-260757.mp3',
  volume: 0.05,
  fadeInFrames: 30,
};

export const VT2_TIMINGS = {
  section1: {
    durationInFrames: 708,
    videoSrc: 'short-01-vt2/edited/vt2-sec1-demo_9x16.mp4',
    playbackRate: 1,
    round2PillAt: 612,
  },
  section2: {
    durationInFrames: 342,
    videoSrc: 'short-01-vt2/edited/vt2-sec2-demo_9x16.mp4',
    playbackRate: 1,
  },
  section3: {
    durationInFrames: 396,
    videoSrc: 'short-01-vt2/edited/vt2-sec3-demo_9x16.mp4',
    playbackRate: 1,
    passedPillAt: 312,
  },
  section4: {
    durationInFrames: 282,
    followAt: 196,
    clickAt: 222,
  },
};

export const VT2_SEC1_TO_SEC2_FRAMES =
  VT2_TIMINGS.section1.durationInFrames +
  VT2_TIMINGS.section2.durationInFrames;

export const VT2_SEC1_TO_SEC3_FRAMES =
  VT2_SEC1_TO_SEC2_FRAMES +
  VT2_TIMINGS.section3.durationInFrames;

export const VT2_TOTAL_FRAMES =
  VT2_SEC1_TO_SEC3_FRAMES +
  VT2_TIMINGS.section4.durationInFrames;

export const VT2_SECTIONS = {
  section1: {
    audio: {
      src: 'short-01-vt2/audio/en/sec1.mp3',
      playbackRate: 1,
    },
    headerPhases: [
      {
        start: 0,
        end: 172,
        step: 'STEP 1 / 3',
        accent: '#38bdf8',
        line1: 'PLAN OUTSIDE CHAT',
        line2: 'REQUEST AN ARTIFACT',
      },
      {
        start: 172,
        end: 372,
        step: 'STEP 1 / 3',
        accent: '#38bdf8',
        line1: 'SPACIOUS PREVIEW',
        line2: 'DIAGRAMS · TABLES · LONG DOCS',
      },
      {
        start: 372,
        end: 532,
        step: 'STEP 1 / 3',
        accent: '#fbbf24',
        line1: 'BATCH INLINE REVIEW',
        line2: 'COMMENT · HIT REVIEW',
      },
      {
        start: 532,
        end: 708,
        step: 'STEP 1 / 3',
        accent: '#34d399',
        line1: 'ROUND 2 IN PLACE',
        line2: 'CONFIRMED IN CHAT',
      },
    ],
    captions: [
      {
        start: 0,
        end: 168,
        accent: '#38bdf8',
        text: 'Stop letting your agent dump plans into chat. Ask it to open an artifact instead.',
      },
      {
        start: 174,
        end: 368,
        accent: '#38bdf8',
        text: 'The artifact opens beside chat so you are able to read long plans, diagrams, and multi-column tables easily.',
      },
      {
        start: 374,
        end: 528,
        accent: '#fbbf24',
        text: 'Rather than replying piece by piece, leave inline comments and submit one batch review.',
      },
      {
        start: 534,
        end: 696,
        accent: '#34d399',
        text: 'The agent reads your comments, confirms them in chat, and updates the plan in place to Round 2.',
      },
    ],
  },
  section2: {
    audio: {
      src: 'short-01-vt2/audio/en/sec2.mp3',
      playbackRate: 1,
    },
    headerPhases: [
      {
        start: 0,
        end: 174,
        step: 'STEP 2 / 3',
        accent: '#38bdf8',
        line1: 'KEEP CONTEXT SAFE',
        line2: 'ASK SIDE QUESTIONS FREELY',
      },
      {
        start: 174,
        end: 342,
        step: 'STEP 2 / 3',
        accent: '#34d399',
        line1: 'CLOSE & REOPEN',
        line2: 'ROUND 2 COMES BACK INTACT',
      },
    ],
    captions: [
      {
        start: 0,
        end: 170,
        accent: '#38bdf8',
        text: 'Because the plan lives outside chat, you can ask side questions without losing it in scroll history.',
      },
      {
        start: 176,
        end: 332,
        accent: '#34d399',
        text: 'Even if you close the tab, telling the agent to reopen it brings Round 2 back intact.',
      },
    ],
  },
  section3: {
    audio: {
      src: 'short-01-vt2/audio/en/sec3.mp3',
      playbackRate: 1,
    },
    headerPhases: [
      {
        start: 0,
        end: 70,
        step: 'STEP 3 / 3',
        accent: '#34d399',
        line1: 'APPROVE & SHIP',
        line2: 'JUST CLICK PROCEED',
      },
      {
        start: 70,
        end: 230,
        step: 'STEP 3 / 3',
        accent: '#38bdf8',
        line1: 'ONE FINAL PLAN',
        line2: 'ZERO DRAFT CONFUSION',
      },
      {
        start: 230,
        end: 396,
        step: 'STEP 3 / 3',
        accent: '#34d399',
        line1: 'REAL WORKING CODE',
        line2: '7 / 7 UNIT TESTS PASS',
      },
    ],
    captions: [
      {
        start: 0,
        end: 68,
        accent: '#34d399',
        text: "When you're ready, just click Proceed.",
      },
      {
        start: 72,
        end: 226,
        accent: '#38bdf8',
        text: 'The agent follows the final plan, never confused by older drafts from chat discussions.',
      },
      {
        start: 232,
        end: 384,
        accent: '#34d399',
        text: 'Every Round 2 edit lands in the real code, and all 7 unit tests pass.',
      },
    ],
  },
  section4: {
    audio: {
      src: 'short-01-vt2/audio/en/sec4.mp3',
      playbackRate: 1,
    },
    captions: [
      {
        start: 0,
        end: 192,
        accent: '#38bdf8',
        text: 'AI Artifacts brings this to your agent for free on Codex, Cursor, Claude Code, and VS Code.',
      },
      {
        start: 196,
        end: 268,
        accent: '#34d399',
        text: 'Follow for more coding agent tips.',
      },
    ],
  },
};
