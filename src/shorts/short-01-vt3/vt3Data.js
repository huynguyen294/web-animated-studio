export const VT3_FPS = 30;

// Change to e.g. 1.12 or 1.15 if you want to test faster playback directly in Studio
export const VT3_AUDIO_SPEED = 1;

const s = (f) => Math.round(f / VT3_AUDIO_SPEED);

export const VT3_ASSETS = {
  fullAudio: 'short-01-vt3/audio/en/full.mp3',
  sfxWhoosh: 'sfx/whoosh.mp3',
  sfxPop: 'sfx/pop.mp3',
  claudeVideo:
    'short-01-vt3/raw/How we built Artifacts with Claude - YouTube - Trim.mp4',
  antigravityImage: 'short-01-vt3/raw/image.png',
  aiArtifactsIcon: 'ai-artifacts-icon.png',
};

export const VT3_SFX_VOLUMES = {
  whoosh: 0.22,
  pop: 0.18,
};

/**
 * Frame timings strictly aligned to measured silence boundaries of the new
 * public/short-01-vt3/audio/en/full.mp3 (43.81s file -> trimmed 0.17s lead &
 * 0.24s tail silence = 43.40s / 1302f @ 30fps for an instant Sentence Loop).
 */
export const VT3_TIMINGS = {
  audioTrimStartFrames: 5, // trims 0.17s leading silence so frame 0 hits "If you use..." instantly
  transitionFrames: 12,
  totalFrames: s(1302), // 43.40s @ 1.0x
  section1: {
    from: 0,
    durationInFrames: s(173), // Global 0..173 (speech 1..161)
    beat2At: s(104),
  },
  section2: {
    from: s(161),
    durationInFrames: s(441), // Global 161..602 (2A speech 171..357, 2B speech 367..590)
    screen2AEnd: s(201), // Local 0..201 (Global 161..362)
    screen2BStart: s(201), // Local 201..441 (Global 362..602)
    claudeFastEnd: s(36), // Local 0..36 @ 2.2x skips prompt typing -> 36..201 @ 0.83x shows Artifact
    agPillsAt: s(110), // Local2B 110 (Global 472) -> "dynamic intermediates"
  },
  section3: {
    from: s(590),
    durationInFrames: s(181), // Global 590..771 (speech 599..759)
    pillRevealAt: s(130), // Global 720 -> right on "AI Artifacts."
    badgeRevealAt: s(140),
  },
  section4: {
    from: s(759),
    durationInFrames: s(203), // Global 759..962 (speech 769..950)
  },
  section5: {
    from: s(950),
    durationInFrames: s(352), // Global 950..1302 (speech 961..1302)
    heroCardAt: s(110), // Global 1060 -> right on "these live outside the chat."
    loopCueAt: s(329), // Global 1279 -> right on "And that's why..."
  },
};

export const VT3_SEC1_TO_SEC2_FRAMES =
  VT3_TIMINGS.section2.from + VT3_TIMINGS.section2.durationInFrames;

export const VT3_TOTAL_FRAMES = VT3_TIMINGS.totalFrames;

export const VT3_COPY = {
  section1: {
    beat1Line1: [
      { text: 'If', at: s(0), muted: true },
      { text: 'you', at: s(5), muted: true },
      { text: 'use', at: s(10), muted: true },
      { text: 'coding agents', at: s(17), bold: true, accent: '#38bdf8' },
    ],
    beat1Line2: [
      { text: 'like', at: s(40), muted: true },
      { text: 'Codex,', at: s(48), bold: true },
      { text: 'Cursor,', at: s(63), bold: true },
      { text: 'or', at: s(76), muted: true },
      { text: 'Claude Code', at: s(82), bold: true, accent: '#D97757' },
    ],
    beat2Line1: [
      { text: "you're", at: s(106), muted: true },
      { text: 'still', at: s(114), muted: true },
    ],
    beat2Box: {
      text: 'Missing Artifacts.',
      at: s(126),
    },
  },
  section2A: {
    line1: [
      { text: 'Claude.ai', at: s(10), bold: true, accent: '#D97757' },
      { text: 'first introduced', at: s(28), muted: true },
    ],
    line2: [
      { text: 'Artifacts', at: s(56), box: true, boxBg: '#141720', boxColor: '#f8fafc', elevatedDark: true },
      { text: 'beside chat', at: s(98), bold: true },
    ],
    youtube: {
      channelName: 'Claude',
      handle: 'Anthropic · Official',
      videoTitle: 'How we built Artifacts with Claude',
      viewsMeta: 'Clean side-by-side space to view & refine outputs',
      durationLabel: '3:11',
      startTimeLabel: '0:03',
    },
  },
  section2B: {
    line1: [
      { text: 'Google Antigravity', at: s(5), bold: true, accent: '#60a5fa' },
      { text: 'brought', at: s(34), muted: true },
    ],
    line2: [
      { text: 'Artifacts', at: s(46), bold: true },
      { text: 'to', at: s(60), muted: true },
      { text: 'Coding Agents', at: s(68), box: true, boxBg: '#141720', boxColor: '#38bdf8', elevatedDark: true },
    ],
    youtube: {
      channelName: 'Google Antigravity',
      handle: 'Google · Official',
      videoTitle: 'How to better understand, follow, and collaborate with the agent',
      viewsMeta: "Dynamic intermediates · Agent's intent & progress",
      durationLabel: '1:32',
      startTimeLabel: '0:28',
    },
    highlightsLabel: 'Dynamic Intermediates',
    highlights: [
      { text: "Agent's Intent", at: s(172), accent: '#60a5fa' },
      { text: 'Live Progress', at: s(198), accent: '#34d399' },
    ],
  },
  section3: {
    line1: [
      { text: 'One extension', at: s(9), bold: true },
      { text: 'already brings', at: s(32), muted: true },
    ],
    line2: [
      { text: 'that same capability', at: s(56), bold: true },
    ],
    line3: [
      { text: 'to', at: s(88), muted: true },
      { text: 'multiple clients', at: s(96), bold: true, accent: '#38bdf8' },
    ],
    productName: 'AI ARTIFACTS',
    badgePrimary: '8.5K+ downloads',
    badgeSecondary: 'VS Code & Open VSX',
  },
  section4: {
    eyebrow: 'ONE EXTENSION · MULTIPLE CLIENTS',
    heading: 'Same Artifact Workflow',
    clients: [
      { name: 'Codex', at: s(36) },
      { name: 'Cursor', at: s(56) },
      { name: 'Claude Code', at: s(68) },
    ],
    moreAt: s(86),
    bullets: [
      { text: 'Codex, Cursor, Claude Code & more', at: s(36) },
      { text: 'Real Artifacts inside your editor', at: s(92) },
      { text: 'Exact same workflow everywhere', at: s(136) },
    ],
  },
  section5: {
    leadLine1: [
      { text: 'Even better,', at: s(11), bold: true, accent: '#34d399' },
    ],
    leadLine2: [
      { text: 'while', at: s(37), muted: true },
      { text: 'others', at: s(45), muted: true },
      { text: 'tie Artifacts', at: s(55), bold: true },
      { text: 'to a single chat,', at: s(75), muted: true },
    ],
    heroHeading: 'Lives Outside the Chat.',
    bullets: [
      { text: 'Not tied to a single chat', at: s(130) },
      { text: 'Shared workflow across providers', at: s(178) },
      { text: 'Collaborate on the same Artifact', at: s(252) },
    ],
    loopCue: "And that's why...",
  },
};
