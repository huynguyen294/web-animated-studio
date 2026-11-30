import { SHORT1_BGM } from './bgm.js';

export const short1En = {
  lang: 'en',
  bgm: SHORT1_BGM,
  timings: {
    section1: {
      durationInFrames: 830,
      beats: [0, 168, 400, 644, 830],
    },
    section2: {
      durationInFrames: 360,
      phase2Start: 130,
      counterRange: [12, 92],
      connectorStart: 86,
      connectorEnd: 124,
      clientEnterFrames: [162, 192, 220, 248, 276, 298, 314],
    },
    section3: {
      durationInFrames: 705,
      phases: [0, 195, 324, 468, 582, 705],
    },
    section4: {
      durationInFrames: 825,
      videoSrc: 'short-01/edited/ai-artifacts-install_9x16_28s.mp4',
      playbackRate: 1,
      readyAt: 780,
      headerPhases: [
        {
          start: 0,
          end: 165,
          step: '01 / 04',
          accent: '#38bdf8',
          line1: 'STEP 01 · INSTALL',
          line2: 'SEARCH AI ARTIFACTS',
        },
        {
          start: 165,
          end: 323,
          step: '01 / 04',
          accent: '#38bdf8',
          line1: 'STEP 01 · OTHER IDEs',
          line2: 'OPEN VSX & GITHUB',
        },
        {
          start: 323,
          end: 446,
          step: '02 / 04',
          accent: '#38bdf8',
          line1: 'STEP 02 · SETUP',
          line2: 'CLICK RUN INSTALLER',
        },
        {
          start: 446,
          end: 600,
          step: '03 / 04',
          accent: '#fbbf24',
          line1: 'STEP 03 · CONNECT',
          line2: 'SELECT YOUR AI CLIENTS',
        },
        {
          start: 600,
          end: 780,
          step: '04 / 04',
          accent: '#38bdf8',
          line1: 'STEP 04 · RELOAD',
          line2: 'RELOAD & NEW CHAT',
        },
        {
          start: 780,
          end: 825,
          step: '✓ READY',
          accent: '#34d399',
          line1: "YOU'RE ALL SET",
          line2: 'READY TO REVIEW ARTIFACTS',
        },
      ],
    },
    section5: {
      durationInFrames: 1392,
      videoSrc: 'short-01/edited/short1-sec5-demo_9x16_v2.mp4',
      playbackRate: 1,
      headerPhases: [
        {
          start: 0,
          end: 395,
          step: '01 / 05',
          accent: '#38bdf8',
          line1: 'STEP 01 · PROMPT & PREVIEW',
          line2: 'AUTO-RENDER ARTIFACT',
        },
        {
          start: 395,
          end: 690,
          step: '02 / 05',
          accent: '#fbbf24',
          line1: 'STEP 02 · INLINE COMMENTS',
          line2: 'BATCH REVIEW & ROUND 2',
        },
        {
          start: 690,
          end: 830,
          step: '03 / 05',
          accent: '#a78bfa',
          line1: 'STEP 03 · TAB RECOVERY',
          line2: 'REOPEN INSTANTLY',
        },
        {
          start: 830,
          end: 1025,
          step: '04 / 05',
          accent: '#34d399',
          line1: 'STEP 04 · EXECUTE PLAN',
          line2: 'READ & IMPLEMENT CODE',
        },
        {
          start: 1025,
          end: 1392,
          step: '05 / 05',
          accent: '#38bdf8',
          line1: 'STEP 05 · CODE REVIEW',
          line2: 'CROSS-AGENT VERIFICATION',
        },
      ],
    },
    section6: {
      durationInFrames: 825,
      beats: [0, 195, 540, 825],
    },
    section7: {
      durationInFrames: 375,
    },
  },
  sections: {
    section1: {
      audio: {
        src: 'short-01/audio/en/sec1.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 168,
          accent: '#38bdf8',
          text: "My coding agent opens a clean, readable Markdown preview outside the chat whenever I'm planning with it.",
        },
        {
          start: 168,
          end: 400,
          accent: '#38bdf8',
          text: 'I can select any text to leave comments, ask questions, or drop unused scope—and send it all back to the agent in one batch.',
        },
        {
          start: 400,
          end: 644,
          accent: '#38bdf8',
          text: 'From there, the agent refines the plan right in place—no cramped chat scrolling, no broken review flow, and never buried in history.',
        },
        {
          start: 644,
          end: 830,
          accent: '#34d399',
          text: 'And because it lives outside chat, the AI executes straight from one complete, finalized plan.',
        },
      ],
    },
    section2: {
      audio: {
        src: 'short-01/audio/en/sec2.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 130,
          accent: '#38bdf8',
          text: 'How did I set this up? With the AI Artifacts extension for VS Code—',
        },
        {
          start: 130,
          end: 360,
          accent: '#38bdf8',
          text: 'working seamlessly with Cursor, Claude Code, Codex, GitHub Copilot, Windsurf, Cline, and Antigravity.',
        },
      ],
    },
    section3: {
      audio: {
        src: 'short-01/audio/en/sec3.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 195,
          accent: '#38bdf8',
          text: 'Under the hood, it pairs a built-in Skill, local MCP Server, and IDE review UI—',
        },
        {
          start: 195,
          end: 324,
          accent: '#38bdf8',
          text: 'letting your AI create structured plans and specs outside the chat,',
        },
        {
          start: 324,
          end: 468,
          accent: '#38bdf8',
          text: 'auto-open them in a rendered Preview UI with tables, code, and Mermaid,',
        },
        {
          start: 468,
          end: 582,
          accent: '#fbbf24',
          text: 'let you highlight any section to leave inline comments and questions,',
        },
        {
          start: 582,
          end: 705,
          accent: '#34d399',
          text: 'and read all your feedback at once to refine the document in place.',
        },
      ],
    },
    section4: {
      audio: {
        src: 'short-01/audio/en/sec4.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 165,
          accent: '#38bdf8',
          text: 'To try it out, search AI Artifacts in VS Code Extensions and click Install.',
        },
        {
          start: 165,
          end: 323,
          accent: '#38bdf8',
          text: 'For other IDEs, find it on Open VSX or download it from GitHub Releases.',
        },
        {
          start: 323,
          end: 446,
          accent: '#38bdf8',
          text: 'When the setup prompt pops up in the corner, click Run Installer.',
        },
        {
          start: 446,
          end: 600,
          accent: '#fbbf24',
          text: 'From there, just select the AI clients you use and hit OK to run the installer.',
        },
        {
          start: 600,
          end: 825,
          accent: '#38bdf8',
          readyAccent: '#34d399',
          readyAt: 780,
          text: "Once setup finishes, click Reload Window—then start a new chat so your agent loads the tools, and you're all set.",
        },
      ],
    },
    section5: {
      audio: {
        src: 'short-01/audio/en/sec5.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 95,
          accent: '#38bdf8',
          text: 'To create your first artifact, simply ask your agent.',
        },
        {
          start: 111,
          end: 226,
          accent: '#38bdf8',
          text: 'Right away, it opens an enhanced markdown preview beside the chat,',
        },
        {
          start: 236,
          end: 388,
          accent: '#38bdf8',
          text: 'bringing your plan to life with visual mermaid diagrams, structured tables, and clean code specs.',
        },
        {
          start: 407,
          end: 480,
          accent: '#fbbf24',
          text: 'I can highlight any text to leave inline comments.',
        },
        {
          start: 498,
          end: 578,
          accent: '#fbbf24',
          text: 'Hit review, and the agent addresses every comment,',
        },
        {
          start: 585,
          end: 685,
          accent: '#fbbf24',
          text: 'applying the requested fixes directly into Round 2 in place.',
        },
        {
          start: 700,
          end: 825,
          accent: '#a78bfa',
          text: 'And if I ever close the tab, I simply ask the agent to reopen it instantly.',
        },
        {
          start: 838,
          end: 905,
          accent: '#34d399',
          text: 'The plan looks solid, so I hit proceed.',
        },
        {
          start: 918,
          end: 1020,
          accent: '#34d399',
          text: 'The AI reads the finalized plan and executes it right away.',
        },
        {
          start: 1032,
          end: 1155,
          accent: '#38bdf8',
          text: 'Next, to have another AI review the work, I click inspect artifact.',
        },
        {
          start: 1172,
          end: 1295,
          accent: '#38bdf8',
          text: 'The new AI reviews the code against our plan and outputs a complete report.',
        },
        {
          start: 1304,
          end: 1380,
          accent: '#34d399',
          text: 'Confirming our artifact is ready to ship.',
        },
      ],
    },
    section6: {
      audio: {
        src: 'short-01/audio/en/sec6.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 195,
          accent: '#38bdf8',
          text: "That's just one artifact. What if a bigger feature spans multiple documents, chats, and AI agents?",
        },
        {
          start: 195,
          end: 365,
          accent: '#a78bfa',
          text: 'With a Work Session, you organize plans, reference docs, and shared instructions in one place.',
        },
        {
          start: 365,
          end: 540,
          accent: '#a78bfa',
          text: 'Whenever you start a new chat or switch AIs, just hit Connect to load everything with full context.',
        },
        {
          start: 540,
          end: 668,
          accent: '#34d399',
          text: 'Even better, pair Codex to build while Claude waits in the Waiting Room—',
        },
        {
          start: 668,
          end: 825,
          accent: '#34d399',
          text: 'then Codex automatically wakes Claude up to review the work, zero copy-paste.',
        },
      ],
    },
    section7: {
      audio: {
        src: 'short-01/audio/en/sec7.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 195,
          accent: '#f59e0b',
          text: "If you want me to make the next video on Work Sessions and multi-agent workflows, just comment 'Multi-Agent Workflow'.",
        },
        {
          start: 195,
          end: 375,
          accent: '#34d399',
          text: 'And try it today—search AI Artifacts in VS Code Marketplace or Open VSX.',
        },
      ],
    },
  },
};
