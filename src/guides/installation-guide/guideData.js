export const GUIDE_BGM = {
  src: "bgm/Sizzr - Schwartzy.mp3",
  volume: 0.2,
  fadeInFrames: 30,
  startFromSeconds: 15,
  endAtSeconds: 173,
};

export const GUIDE_TRANSITION_FRAMES = 15; // 0.50s horizontal Slide overlap

export const GUIDE_TIMINGS = {
  section1: {
    durationInFrames: 1110, // 37.00s at 30fps synced to en/sec1.mp3 (36.68s)
    videoSrc: "installation-guide/edited/sec1-intro_16x9.mp4",
    playbackRate: 1,
  },
  section2: {
    durationInFrames: 1185, // 39.50s at 30fps synced to en/sec2.mp3 (39.00s)
    videoSrc: "installation-guide/edited/sec2-install_16x9.mp4",
    playbackRate: 1,
  },
  section3: {
    durationInFrames: 1524, // 50.80s at 30fps synced to en/sec3.mp3 (50.21s)
    videoSrc: "installation-guide/edited/sec3-quickstart_16x9.mp4",
    playbackRate: 1,
  },
  section4: {
    durationInFrames: 1698, // 56.60s at 30fps synced to en/sec4.mp3 (56.03s)
    videoSrc: "installation-guide/edited/sec4-troubleshoot_16x9.mp4",
    playbackRate: 1,
  },
  section5: {
    durationInFrames: 300, // 10.00s at 30fps synced to en/sec5.mp3 (8.91s)
    videoSrc: null,
    playbackRate: 1,
  },
};

export const GUIDE_SEC1_TO_SEC2_FRAMES =
  GUIDE_TIMINGS.section1.durationInFrames + GUIDE_TIMINGS.section2.durationInFrames - GUIDE_TRANSITION_FRAMES;

export const GUIDE_SEC1_TO_SEC3_FRAMES =
  GUIDE_SEC1_TO_SEC2_FRAMES + GUIDE_TIMINGS.section3.durationInFrames - GUIDE_TRANSITION_FRAMES;

export const GUIDE_SEC1_TO_SEC4_FRAMES =
  GUIDE_SEC1_TO_SEC3_FRAMES + GUIDE_TIMINGS.section4.durationInFrames - GUIDE_TRANSITION_FRAMES;

export const GUIDE_TOTAL_FRAMES =
  GUIDE_SEC1_TO_SEC4_FRAMES + GUIDE_TIMINGS.section5.durationInFrames - GUIDE_TRANSITION_FRAMES;

export const GUIDE_SECTIONS = {
  section1: {
    audio: {
      src: "installation-guide/audio/en/sec1.mp3",
      playbackRate: 1,
    },
    captions: [
      {
        start: 0,
        end: 120,
        accent: "#38bdf8",
        text: "Welcome to the installation guide for AI Artifacts,",
      },
      {
        start: 120,
        end: 223,
        accent: "#34d399",
        text: "an open-source VS Code extension with over 8,000 downloads.",
      },
      {
        start: 240,
        end: 416,
        accent: "#38bdf8",
        text: "It gives your AI coding agents the ability to create and review interactive artifacts right inside your IDE.",
      },
      {
        start: 437,
        end: 579,
        accent: "#fbbf24",
        text: "Through MCP and agent skills, it works with Cursor, Codex, Claude,",
      },
      {
        start: 588,
        end: 699,
        accent: "#fbbf24",
        text: "GitHub Copilot, Cline, Windsurf, and Antigravity.",
      },
      {
        start: 718,
        end: 889,
        accent: "#38bdf8",
        text: "Your agent can generate a clean artifact outside chat for plans, designs, and technical docs.",
      },
      {
        start: 901,
        end: 1048,
        accent: "#34d399",
        text: "You can leave inline feedback directly on the document, run structured review rounds, and more.",
      },
      {
        start: 1066,
        end: 1094,
        accent: "#34d399",
        text: "Let's get started.",
      },
    ],
  },
  section2: {
    audio: {
      src: "installation-guide/audio/en/sec2.mp3",
      playbackRate: 1,
    },
    captions: [
      {
        start: 0,
        end: 81,
        accent: "#38bdf8",
        text: "First, open Extensions in your IDE,",
      },
      {
        start: 88,
        end: 175,
        accent: "#38bdf8",
        text: "search for AI Artifacts, and click Install.",
      },
      {
        start: 192,
        end: 296,
        accent: "#38bdf8",
        text: "You can install it from the VS Code Marketplace or Open VSX.",
      },
      {
        start: 316,
        end: 461,
        accent: "#fbbf24",
        leftOffset: 560,
        rightOffset: 60,
        text: "After installing, you'll see a notification to set up AI Artifacts for your AI clients.",
      },
      {
        start: 475,
        end: 509,
        accent: "#34d399",
        leftOffset: 560,
        rightOffset: 60,
        text: "Click Run Installer,",
      },
      {
        start: 518,
        end: 620,
        accent: "#34d399",
        text: "select the clients you use, and click OK to run the installer.",
      },
      {
        start: 636,
        end: 684,
        accent: "#38bdf8",
        text: "If you don't see the notification,",
      },
      {
        start: 690,
        end: 844,
        accent: "#38bdf8",
        text: "open the Command Palette with Ctrl+Shift+P and search for AI Artifacts: Installer.",
      },
      {
        start: 856,
        end: 890,
        accent: "#34d399",
        text: "It opens the same picker.",
      },
      {
        start: 907,
        end: 1010,
        accent: "#fbbf24",
        leftOffset: 560,
        rightOffset: 60,
        text: "Once the installer finishes, a Reload Window notification appears.",
      },
      {
        start: 1022,
        end: 1053,
        accent: "#34d399",
        leftOffset: 560,
        rightOffset: 60,
        text: "Click Reload Window,",
      },
      {
        start: 1061,
        end: 1161,
        accent: "#34d399",
        text: "start a new chat so your agent loads the new tools, and you're all set.",
      },
    ],
  },
  section3: {
    audio: {
      src: "installation-guide/audio/en/sec3.mp3",
      playbackRate: 1,
    },
    captions: [
      {
        start: 0,
        end: 88,
        accent: "#38bdf8",
        text: "Now let's run a quick test to make sure everything works.",
      },
      {
        start: 100,
        end: 195,
        accent: "#38bdf8",
        text: "In a new chat, ask your agent to write a plan",
      },
      {
        start: 195,
        end: 295,
        accent: "#38bdf8",
        text: "and mention the word artifact so your agent knows to open the review UI.",
      },
      {
        start: 326,
        end: 468,
        accent: "#38bdf8",
        text: "Your agent automatically creates and opens a clean Markdown document right beside the chat,",
      },
      {
        start: 474,
        end: 604,
        accent: "#38bdf8",
        text: "complete with rendered Mermaid diagrams, formatted tables, and readable code blocks.",
      },
      {
        start: 629,
        end: 747,
        accent: "#fbbf24",
        text: "When something needs changes, highlight any section to leave an inline comment,",
      },
      {
        start: 753,
        end: 868,
        accent: "#fbbf24",
        text: "or add a general comment for the whole artifact using the General feedback button.",
      },
      {
        start: 890,
        end: 1022,
        accent: "#fbbf24",
        text: "Once you've added your comments, click Review to send everything to your agent in one batch.",
      },
      {
        start: 1043,
        end: 1170,
        accent: "#34d399",
        text: "In the chat, your agent acknowledges your feedback and applies the edits,",
      },
      {
        start: 1170,
        end: 1291,
        accent: "#34d399",
        text: "updating the document in place to Round 2 so you can check every change immediately.",
      },
      {
        start: 1313,
        end: 1344,
        accent: "#38bdf8",
        text: "Once the plan looks good,",
      },
      {
        start: 1352,
        end: 1376,
        accent: "#34d399",
        text: "click Proceed.",
      },
      {
        start: 1393,
        end: 1498,
        accent: "#34d399",
        text: "Your agent picks up the approved plan and starts writing the code right away.",
      },
    ],
  },
  section4: {
    audio: {
      src: "installation-guide/audio/en/sec4.mp3",
      playbackRate: 1,
    },
    captions: [
      {
        start: 0,
        end: 44,
        accent: "#34d399",
        text: "That's the basic workflow.",
      },
      {
        start: 62,
        end: 184,
        accent: "#38bdf8",
        text: "Next, I'll show you how to troubleshoot if your agent can't open an artifact.",
      },
      {
        start: 197,
        end: 335,
        accent: "#38bdf8",
        text: "First, open your agent's customization settings, go to MCP servers,",
      },
      {
        start: 343,
        end: 438,
        accent: "#34d399",
        text: "and make sure AI Artifacts is enabled and running properly.",
      },
      {
        start: 451,
        end: 640,
        accent: "#38bdf8",
        text: "Next, switch to Skills and search for create-review-artifact and work-session to confirm both are loaded.",
      },
      {
        start: 652,
        end: 753,
        accent: "#fbbf24",
        text: "If the MCP server isn't loaded, you can configure it manually.",
      },
      {
        start: 766,
        end: 833,
        accent: "#38bdf8",
        text: "Open your client's MCP config file,",
      },
      {
        start: 843,
        end: 977,
        accent: "#fbbf24",
        text: "run the AI Artifacts: Copy MCP Configuration command from the Command Palette,",
      },
      {
        start: 986,
        end: 1056,
        accent: "#34d399",
        leftOffset: 60,
        rightOffset: 540,
        text: "and paste the JSON directly into your config.",
      },
      {
        start: 1067,
        end: 1244,
        accent: "#38bdf8",
        text: "For skills, AI Artifacts always stores them in ~/.agents/skills/ inside your home directory.",
      },
      {
        start: 1259,
        end: 1413,
        accent: "#fbbf24",
        text: "Just open that folder and ask your agent to copy both skills into your client's own skills directory,",
      },
      {
        start: 1420,
        end: 1496,
        accent: "#fbbf24",
        text: "since each client stores skills in a different place.",
      },
      {
        start: 1504,
        end: 1614,
        accent: "#38bdf8",
        text: "Once both are in place, reload your window or restart your client,",
      },
      {
        start: 1619,
        end: 1676,
        accent: "#34d399",
        text: "start a new chat, and you're good to go.",
      },
    ],
  },
  section5: {
    audio: {
      src: "installation-guide/audio/en/sec5.mp3",
      playbackRate: 1,
    },
    captions: [
      {
        start: 0,
        end: 155,
        accent: "#38bdf8",
        text: "You can install AI Artifacts from the VS Code Marketplace, Open VSX, or GitHub.",
      },
      {
        start: 169,
        end: 219,
        accent: "#fbbf24",
        text: "All links are in the description below.",
      },
      {
        start: 239,
        end: 266,
        accent: "#34d399",
        text: "Thanks for watching.",
      },
    ],
  },
};
