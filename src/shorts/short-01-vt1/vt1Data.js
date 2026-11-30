export const VT1_BGM = {
  src: 'bgm/digital-corporate-260757.mp3',
  volume: 0.06,
  fadeInFrames: 30,
};

export const VT1_TIMINGS = {
  section1: {
    durationInFrames: 600,
    introEndFrame: 54,
    videoSrc: 'short-01-vt1/edited/vt1-sec1-demo_9x16.mp4',
    playbackRate: 1,
  },
  section2: {
    durationInFrames: 495,
    pivotFrame: 252,
  },
  section3: {
    durationInFrames: 540,
    videoSrc: 'short-01-vt1/edited/vt1-sec3-install_9x16.mp4',
    playbackRate: 1,
    readyAt: 476,
    clientsCallout: { start: 258, end: 424 },
  },
};

export const VT1_TOTAL_FRAMES =
  VT1_TIMINGS.section1.durationInFrames +
  VT1_TIMINGS.section2.durationInFrames +
  VT1_TIMINGS.section3.durationInFrames;

export const VT1_SECTIONS = {
  section1: {
    audio: {
      src: 'short-01-vt1/audio/en/sec1.mp3',
      playbackRate: 1,
    },
    headerPhases: [
      {
        start: 54,
        end: 188,
        step: '01 / 03',
        accent: '#38bdf8',
        line1: 'WHAT IS AN ARTIFACT?',
        line2: 'ASK AI WHILE PLANNING',
      },
      {
        start: 188,
        end: 344,
        step: '01 / 03',
        accent: '#38bdf8',
        line1: 'MARKDOWN PREVIEW',
        line2: 'DIAGRAMS · TABLES · CODE',
      },
      {
        start: 344,
        end: 464,
        step: '01 / 03',
        accent: '#fbbf24',
        line1: 'COMMENT INLINE',
        line2: 'THEN HIT REVIEW',
      },
      {
        start: 464,
        end: 600,
        step: '01 / 03',
        accent: '#34d399',
        line1: 'UPDATED IN PLACE',
        line2: 'NO MANUAL REWRITING',
      },
    ],
    captions: [
      {
        start: 0,
        end: 48,
        accent: '#38bdf8',
        text: 'What is an artifact?',
      },
      {
        start: 58,
        end: 188,
        accent: '#38bdf8',
        text: 'For example, when planning with AI, I just ask it to create an artifact—',
      },
      {
        start: 192,
        end: 282,
        accent: '#38bdf8',
        text: 'and it opens a clean Markdown preview beside the chat,',
      },
      {
        start: 282,
        end: 342,
        accent: '#38bdf8',
        text: 'with diagrams, tables, and code.',
      },
      {
        start: 352,
        end: 424,
        accent: '#fbbf24',
        text: 'Highlight any part to leave inline comments,',
      },
      {
        start: 424,
        end: 456,
        accent: '#fbbf24',
        text: 'then hit Review.',
      },
      {
        start: 468,
        end: 582,
        accent: '#34d399',
        text: 'The AI reads your feedback and updates the doc right in place.',
      },
    ],
  },
  section2: {
    audio: {
      src: 'short-01-vt1/audio/en/sec2.mp3',
      playbackRate: 1,
    },
    headerPhases: [
      {
        start: 0,
        end: 252,
        step: '02 / 03',
        accent: '#fbbf24',
        line1: 'WHY YOU NEED IT',
        line2: 'CHAT VS. ARTIFACT',
      },
      {
        start: 252,
        end: 495,
        step: '02 / 03',
        accent: '#34d399',
        line1: 'CHAT VS. ARTIFACT',
        line2: 'ONE SOURCE OF TRUTH',
      },
    ],
    captions: [
      {
        start: 0,
        end: 34,
        accent: '#fbbf24',
        text: 'Why do you need it?',
      },
      {
        start: 40,
        end: 86,
        accent: '#fbbf24',
        text: 'Because chat is temporary—',
      },
      {
        start: 93,
        end: 244,
        accent: '#fbbf24',
        text: "plans get buried after a few replies, threads get compacted, and you can't share them out.",
      },
      {
        start: 254,
        end: 364,
        accent: '#34d399',
        text: 'An artifact keeps one clean source of truth outside chat—',
      },
      {
        start: 368,
        end: 474,
        accent: '#34d399',
        text: 'easy to review, save, or continue in another AI.',
      },
    ],
  },
  section3: {
    audio: {
      src: 'short-01-vt1/audio/en/sec3.mp3',
      playbackRate: 1,
    },
    headerPhases: [
      {
        start: 0,
        end: 186,
        step: '03 / 03',
        accent: '#38bdf8',
        line1: 'HOW TO GET STARTED',
        line2: 'SEARCH AI ARTIFACTS',
      },
      {
        start: 186,
        end: 246,
        step: '03 / 03',
        accent: '#38bdf8',
        line1: 'STEP 02 · SETUP',
        line2: 'CLICK RUN INSTALLER',
      },
      {
        start: 246,
        end: 434,
        step: '03 / 03',
        accent: '#fbbf24',
        line1: 'STEP 03 · CONNECT',
        line2: 'PICK YOUR AI CLIENTS',
      },
      {
        start: 434,
        end: 476,
        step: '03 / 03',
        accent: '#38bdf8',
        line1: 'STEP 04 · RELOAD',
        line2: 'RELOAD WINDOW',
      },
      {
        start: 476,
        end: 540,
        step: '✓ READY',
        accent: '#34d399',
        line1: "YOU'RE ALL SET!",
        line2: 'READY TO REVIEW ARTIFACTS',
      },
    ],
    captions: [
      {
        start: 0,
        end: 58,
        accent: '#38bdf8',
        text: 'So, how do you get started?',
      },
      {
        start: 67,
        end: 178,
        accent: '#38bdf8',
        text: 'Search AI Artifacts in Extensions and click Install.',
      },
      {
        start: 194,
        end: 236,
        accent: '#38bdf8',
        text: 'Click Run Installer.',
      },
      {
        start: 252,
        end: 375,
        accent: '#fbbf24',
        text: 'It works with Codex, Cursor, Claude Code, VS Code, and more—',
      },
      {
        start: 377,
        end: 426,
        accent: '#fbbf24',
        text: 'just pick yours and hit OK.',
      },
      {
        start: 439,
        end: 512,
        accent: '#38bdf8',
        readyAccent: '#34d399',
        readyAt: 474,
        text: "Reload your window, and you're all set.",
      },
    ],
  },
};
