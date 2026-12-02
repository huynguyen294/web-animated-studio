import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Blocks,
  CheckCircle2,
  FileCode2,
  Files,
  GitBranch,
  MessageSquare,
  Play,
  Search,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import { KineticHeader } from '../../components/legacy/KineticHeader.jsx';
import { KaraokeCaptions } from '../../components/legacy/KaraokeCaptions.jsx';
import {
  SectionAudio,
  StandaloneBgm,
  useShort1Locale,
} from './locales/LocaleContext.jsx';

const LONG_CHAT_SECTIONS = [
  {
    heading: '1. Architecture Overview',
    body: 'Route incoming webhook payloads into an async worker queue with signature validation.',
  },
  {
    heading: '2. Retry Policy & Backoff',
    body: 'Use exponential backoff with ±25% jitter across 5 attempts and honor HTTP 429 headers.',
  },
  {
    heading: '3. Queue Worker & DLQ',
    body: 'Move exhausted events into a dead-letter queue with alerting and manual replay hooks.',
  },
  {
    heading: '4. Database Schema',
    body: 'Persist delivery_attempts, next_retry_at, status_code, and idempotency_key columns.',
  },
  {
    heading: '5. Edge Cases & Timeouts',
    body: 'Handle downstream 5s timeouts, payload size caps, and duplicate delivery bursts.',
  },
  {
    heading: '6. Testing Matrix',
    body: 'Verify retry intervals, jitter bounds, DLQ routing, and signature tampering rejection.',
  },
  {
    heading: '7. Rollout & Monitoring',
    body: 'Enable behind a feature flag for 10% traffic while watching latency & failure rate.',
  },
];

const INITIAL_CODE_LINES = [
  "import { verifySig } from './crypto';",
  "import { enqueueRetry } from './queue';",
  '',
  'export async function handleWebhook(req, res) {',
  '  const sig = req.headers["x-webhook-sig"];',
  '  if (!verifySig(req.rawBody, sig)) {',
  '    return res.status(401).json({ ok: false });',
  '  }',
  '',
  '  // TODO: add exponential backoff + DLQ',
  '  const job = await enqueueRetry(req.body);',
  '  return res.status(202).json({ queued: job.id });',
  '}',
];

const VSCodeLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M17.5 2L22 4.2V19.8L17.5 22L8.2 13.8L4 17L2 15.8L6.1 12L2 8.2L4 7L8.2 10.2L17.5 2ZM17.5 6.3L11.2 12L17.5 17.7V6.3Z"
      fill="#38bdf8"
    />
  </svg>
);

const SelectionPopover = ({
  quote,
  commentText,
  visibleFrame,
  closeFrame,
  frame,
  fps,
  tone = '#f59e0b',
}) => {
  if (frame < visibleFrame || frame >= closeFrame) {
    return null;
  }

  const enter = spring({
    frame: Math.max(0, frame - visibleFrame),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.65 },
  });
  const exitOpacity =
    frame >= closeFrame - 6
      ? interpolate(frame, [closeFrame - 6, closeFrame], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  return (
    <div
      style={{
        marginTop: 8,
        width: 390,
        padding: '10px 12px',
        borderRadius: 9,
        backgroundColor: '#1e2433',
        border: '1px solid #334155',
        boxShadow: '0 10px 26px rgba(0, 0, 0, 0.52)',
        transform: `translateY(${interpolate(enter, [0, 1], [6, 0])}px) scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
        transformOrigin: 'top left',
        opacity: exitOpacity,
        zIndex: 25,
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: '#94a3b8',
          fontStyle: 'italic',
          borderLeft: `2.5px solid ${tone}`,
          paddingLeft: 8,
          marginBottom: 8,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        "{quote}"
      </div>
      <div
        style={{
          padding: '7px 10px',
          borderRadius: 5,
          backgroundColor: '#111622',
          border: '1px solid #38bdf8',
          color: '#f1f5f9',
          fontSize: 13.5,
          fontWeight: 600,
          marginBottom: 8,
        }}
      >
        {commentText}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 8,
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        <span
          style={{
            padding: '4px 10px',
            borderRadius: 5,
            color: '#94a3b8',
            border: '1px solid rgba(148, 163, 184, 0.28)',
          }}
        >
          Cancel
        </span>
        <span
          style={{
            padding: '4px 12px',
            borderRadius: 5,
            backgroundColor: '#0078d4',
            color: '#ffffff',
          }}
        >
          Comment
        </span>
      </div>
    </div>
  );
};

const InlineHighlightText = ({
  text,
  selectStart,
  markStart,
  clearFrame,
  frame,
  badgeNumber,
  tone = '#f59e0b',
  bgTint = 'rgba(245, 158, 11, 0.24)',
}) => {
  const isCleared = frame >= clearFrame;
  const isMarked = !isCleared && frame >= markStart;
  const isSelecting = !isCleared && !isMarked && frame >= selectStart;

  const selectPct = isSelecting
    ? interpolate(frame, [selectStart, markStart], [15, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 100;

  if (isCleared) {
    return <span>{text}</span>;
  }

  if (isMarked) {
    return (
      <span
        style={{
          backgroundColor: bgTint,
          borderBottom: `2px solid ${tone}`,
          borderRadius: 2,
          padding: '1px 4px',
          color: '#f8fafc',
        }}
      >
        {text}
        {badgeNumber && (
          <sup
            style={{
              marginLeft: 4,
              fontSize: 11,
              fontWeight: 800,
              color: tone,
            }}
          >
            #{badgeNumber}
          </sup>
        )}
      </span>
    );
  }

  if (isSelecting) {
    return (
      <span
        style={{
          position: 'relative',
          padding: '1px 3px',
          borderRadius: 2,
          background: `linear-gradient(90deg, rgba(38, 79, 120, 0.9) ${selectPct}%, transparent ${selectPct}%)`,
          color: '#ffffff',
        }}
      >
        {text}
      </span>
    );
  }

  return <span>{text}</span>;
};

export const Section1Hook = ({ frameOffset = 0, lang }) => {
  const rawFrame = useCurrentFrame();
  const frame = rawFrame + frameOffset;
  const { fps } = useVideoConfig();
  const locale = useShort1Locale(lang);
  const [, BEAT2_START, BEAT3_START, BEAT4_START, SECTION1_END] =
    locale.timings.section1.beats;
  const beat2Duration = BEAT3_START - BEAT2_START;
  const beat4Duration = SECTION1_END - BEAT4_START;
  const comment1Select = BEAT2_START + Math.round(beat2Duration * 0.06);
  const comment1Mark = comment1Select + 10;
  const comment2Select = BEAT2_START + Math.round(beat2Duration * 0.28);
  const comment2Mark = comment2Select + 10;
  const comment3Select = BEAT2_START + Math.round(beat2Duration * 0.5);
  const comment3Mark = comment3Select + 10;
  const batchClickStart = BEAT2_START + Math.round(beat2Duration * 0.72);
  const batchSendingEnd = BEAT3_START - 12;

  // --- Right Chat Sidebar Collapse (open in Beat 1, collapses at Beat 2) ---
  const chatWidth = interpolate(
    frame,
    [0, BEAT2_START - 2, BEAT2_START + 22, SECTION1_END],
    [268, 268, 0, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const chatOpacity = interpolate(
    frame,
    [BEAT2_START - 2, BEAT2_START + 16],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const chatScrollOffset = interpolate(frame, [0, 56], [0, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scrollbarTopPct = interpolate(frame, [0, 56], [8, 68], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Beat 1 gentle Markdown scroll once opened so long planning preview stays alive ---
  const docGentleDrift = interpolate(
    frame,
    [65, BEAT2_START - 8, BEAT2_START + 16],
    [0, -18, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // --- User prompt + AI tool call animations in Beat 1 ---
  const userPromptPop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 145, mass: 0.7 },
  });
  const toolCallPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 145, mass: 0.7 },
  });

  // --- Preview Tab appearance inside VS Code Editor ---
  const tabOpen = frame >= 30;
  const tabSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.7 },
  });
  const previewReveal = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 15, stiffness: 120, mass: 0.85 },
  });

  // --- SVG Glowing Beam (Right Chat -> New Editor Tab in Beat 1) ---
  const beamProgress = interpolate(frame, [28, 55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beamOpacity = interpolate(frame, [28, 36, 76, 95], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Beat 2: Selection Comments & Batched Review State ---
  const isBatchSending =
    frame >= batchClickStart && frame < batchSendingEnd;
  const isBatchReturned =
    frame >= batchSendingEnd && frame < BEAT3_START + 36;
  const isRound2 = frame >= BEAT3_START + 36;
  const isFinalized = frame >= BEAT4_START;

  const commentCount =
    frame >= BEAT3_START + 10
      ? 0
      : frame >= comment3Mark + 14
      ? 3
      : frame >= comment2Mark + 14
      ? 2
      : frame >= comment1Mark + 14
      ? 1
      : 0;

  const batchFlyProgress = interpolate(
    frame,
    [batchClickStart + 2, batchSendingEnd],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // --- Beat 3: Round 1 -> Round 2 Shimmer & In-Place Update ---
  const scanlineProgress = interpolate(
    frame,
    [BEAT3_START + 16, BEAT3_START + 56],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const rollbackCollapse = interpolate(
    frame,
    [BEAT3_START + 30, BEAT3_START + 62],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // --- Beat 4: VS Code Integrated Terminal Panel Slide-up ---
  const beat4Split = interpolate(
    frame,
    [BEAT4_START - 4, BEAT4_START + 26],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const previewPaneHeight = interpolate(beat4Split, [0, 1], [972, 448]);
  const cableZoneHeight = interpolate(beat4Split, [0, 1], [0, 68]);
  const terminalHeight = interpolate(beat4Split, [0, 1], [0, 456]);
  const cablePulse = ((frame - BEAT4_START) * 0.038) % 1;

  // --- Restrained Cohesive Accent Colors ---
  const accentColor = isFinalized ? '#34d399' : '#38bdf8';

  const statusText = isFinalized
    ? 'Artifact Approved'
    : isRound2
    ? 'Round 2 · Updated In Place'
    : isBatchSending || isBatchReturned
    ? 'Batch Sent to Agent'
    : commentCount > 0
    ? `${commentCount} Comments Pending`
    : tabOpen
    ? 'artifact.md · Round 1'
    : 'Plan Too Long in Chat';

  // --- Pain-Killer Footer Pill ---
  let painPill = null;
  if (frame >= 36 && frame < BEAT2_START - 2) {
    painPill = {
      type: 'pain-killed',
      text: 'No cramped 200-line chat scroll',
    };
  } else if (frame >= BEAT2_START + 6 && frame < BEAT3_START - 2) {
    painPill = {
      type: 'pain-killed',
      text: 'No fragmented replies or manual quoting',
    };
  } else if (frame >= BEAT3_START + 6 && frame < BEAT4_START - 2) {
    painPill = {
      type: 'contrast',
      bad: 'Lost after 2–3 chat replies',
      good: 'Refined in place across rounds',
    };
  } else if (frame >= BEAT4_START + 10) {
    painPill = {
      type: 'good',
      text: '100% Aligned with Finalized Plan Outside Chat',
    };
  }

  return (
    <AbsoluteFill>
      <StandaloneBgm lang={lang} frameOffset={frameOffset} />
      <SectionAudio
        audio={locale.sections.section1.audio}
        frameOffset={frameOffset}
      />
      <BackgroundCanvas frameOffset={frameOffset} />
      <KineticHeader
        frameOffset={frameOffset}
        beats={locale.timings.section1.beats}
      />

      {/* Middle 64% Main Stage */}
      <div
        style={{
          position: 'absolute',
          top: 345,
          left: 0,
          right: 0,
          height: 1210,
          overflow: 'hidden',
        }}
      >
        {/* VS CODE WINDOW SHELL (Minimal Dark Palette) */}
        <div
          style={{
            position: 'absolute',
            top: 18,
            left: 34,
            width: 1012,
            height: 1090,
            borderRadius: 22,
            backgroundColor: '#0b0e18',
            border: isFinalized
              ? '1.5px solid rgba(52, 211, 153, 0.45)'
              : '1.5px solid rgba(148, 163, 184, 0.22)',
            boxShadow: '0 24px 70px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* 1. VS Code Title Bar (44px) */}
          <div
            style={{
              height: 44,
              backgroundColor: '#101420',
              borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
              padding: '0 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(239, 68, 68, 0.8)',
                  }}
                />
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(245, 158, 11, 0.8)',
                  }}
                />
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                  }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <VSCodeLogo />
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#e2e8f0',
                    letterSpacing: '0.01em',
                  }}
                >
                  Visual Studio Code — webhook-service
                </span>
              </div>
            </div>

            <div
              style={{
                fontSize: 12.5,
                fontWeight: 700,
                color: '#94a3b8',
                padding: '4px 10px',
                borderRadius: 9999,
                backgroundColor: 'rgba(148, 163, 184, 0.1)',
                border: '1px solid rgba(148, 163, 184, 0.18)',
              }}
            >
              VS Code · Cursor · Windsurf · Antigravity
            </div>
          </div>

          {/* 2. VS Code Main Workspace (1016px height) */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Left Activity Bar (48px) */}
            <div
              style={{
                width: 48,
                backgroundColor: '#0d101b',
                borderRight: '1px solid rgba(148, 163, 184, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: 16,
                gap: 22,
                flexShrink: 0,
              }}
            >
              <Files size={20} color="#475569" />
              <Search size={20} color="#475569" />
              <GitBranch size={20} color="#475569" />
              <Blocks size={20} color="#475569" />
              {/* Active AI Artifacts Extension Icon */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 38,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 2,
                    bottom: 2,
                    width: 3,
                    borderRadius: '0 4px 4px 0',
                    backgroundColor: accentColor,
                  }}
                />
                <Sparkles size={21} color={accentColor} />
              </div>
            </div>

            {/* Center Editor Group */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative',
                backgroundColor: '#0b0e18',
              }}
            >
              {/* Editor Tab Bar (44px) */}
              <div
                style={{
                  height: 44,
                  backgroundColor: '#0f1320',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                  display: 'flex',
                  alignItems: 'stretch',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    padding: '0 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    borderRight: '1px solid rgba(148, 163, 184, 0.12)',
                    backgroundColor: tabOpen ? 'transparent' : '#0b0e18',
                    borderTop: tabOpen
                      ? '2px solid transparent'
                      : '2px solid #38bdf8',
                    color: tabOpen ? '#64748b' : '#e2e8f0',
                    fontSize: 14.5,
                    fontWeight: 700,
                  }}
                >
                  <FileCode2 size={16} color={tabOpen ? '#64748b' : '#38bdf8'} />
                  <span>webhook.js</span>
                </div>

                {tabOpen && (
                  <div
                    style={{
                      padding: '0 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      backgroundColor: '#0e111a',
                      borderRight: '1px solid rgba(148, 163, 184, 0.14)',
                      borderTop: `2px solid ${accentColor}`,
                      color: '#f8fafc',
                      fontSize: 14,
                      fontWeight: 700,
                      transform: `scale(${tabSpring})`,
                      transformOrigin: 'left center',
                    }}
                  >
                    <Sparkles size={14} color={accentColor} />
                    <span>artifact.md</span>
                    <span
                      style={{
                        fontSize: 10.5,
                        padding: '1px 6px',
                        borderRadius: 4,
                        backgroundColor: 'rgba(148, 163, 184, 0.14)',
                        color: '#94a3b8',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                      }}
                    >
                      Preview
                    </span>
                  </div>
                )}
              </div>

              {/* Editor Content Area (972px total height) */}
              <div
                style={{
                  height: 972,
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Initial Code View in webhook.js */}
                {previewReveal < 0.99 && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      padding: '24px 20px',
                      fontFamily: "'JetBrains Mono', Consolas, monospace",
                      fontSize: 17,
                      lineHeight: 1.85,
                      color: '#94a3b8',
                      opacity: 1 - previewReveal,
                    }}
                  >
                    {INITIAL_CODE_LINES.map((code, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: 20 }}>
                        <span
                          style={{
                            width: 28,
                            textAlign: 'right',
                            color: '#475569',
                            userSelect: 'none',
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span
                          style={{
                            color: code.startsWith('//')
                              ? '#94a3b8'
                              : code.startsWith('import') ||
                                code.startsWith('export')
                              ? '#38bdf8'
                              : '#cbd5e1',
                          }}
                        >
                          {code || ' '}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Upper Pane: Real AI Artifacts Markdown Preview Webview */}
                {frame >= 32 && (
                  <div
                    style={{
                      height: previewPaneHeight,
                      position: 'relative',
                      overflow: 'hidden',
                      opacity: previewReveal,
                      transform: `scale(${interpolate(previewReveal, [0, 1], [0.97, 1])})`,
                      transformOrigin: 'top right',
                      display: 'flex',
                      flexDirection: 'column',
                      backgroundColor: '#0e111a',
                      borderBottom: isFinalized
                        ? '1.5px solid rgba(52, 211, 153, 0.5)'
                        : 'none',
                    }}
                  >
                    {/* VS Code Breadcrumb Path Bar */}
                    {!isFinalized && (
                      <div
                        style={{
                          height: 26,
                          padding: '0 18px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontSize: 11.5,
                          color: '#64748b',
                          borderBottom: '1px solid rgba(148, 163, 184, 0.08)',
                          backgroundColor: '#0e111a',
                          flexShrink: 0,
                        }}
                      >
                        <span>.ai-artifacts</span>
                        <span>›</span>
                        <span>webhook-retry-plan</span>
                        <span>›</span>
                        <span style={{ color: '#cbd5e1', fontWeight: 600 }}>
                          artifact.md
                        </span>
                      </div>
                    )}

                    {/* Webview Sticky Topbar (Matches ReviewApp.tsx) */}
                    <div
                      style={{
                        padding: isFinalized ? '9px 18px' : '11px 18px',
                        borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                        backgroundColor: 'rgba(18, 22, 33, 0.96)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexShrink: 0,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            letterSpacing: '0.12em',
                            color: isFinalized
                              ? '#34d399'
                              : isRound2
                              ? '#38bdf8'
                              : '#94a3b8',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <span>
                            {isRound2 || isFinalized ? 'ROUND 2' : 'ROUND 1'} ·
                            IMPLEMENTATION PLAN
                          </span>
                          <span style={{ opacity: 0.65, fontSize: 10 }}>✎</span>
                        </div>
                        <div
                          style={{
                            fontSize: 18,
                            fontWeight: 700,
                            color: '#f1f5f9',
                            marginTop: 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <span>Webhook Retry Plan</span>
                          <span
                            style={{
                              opacity: 0.5,
                              fontSize: 12,
                              fontWeight: 500,
                            }}
                          >
                            ✎
                          </span>
                        </div>
                      </div>

                      {/* Real Extension Topbar Actions: Copy, Save, Inspect + Review (n) + Proceed */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          flexShrink: 0,
                        }}
                      >
                        {/* 3 subtle icon buttons */}
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            color: '#94a3b8',
                            marginRight: 2,
                          }}
                        >
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <rect
                                x="5.5"
                                y="5.5"
                                width="8"
                                height="8"
                                rx="1.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                              <path
                                d="M10.5 5.5v-2A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h2"
                                stroke="currentColor"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </div>
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M2.5 2.5h8.9l2.1 2.1v8.9h-11v-11Z"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M5 2.5v4h6v-4M5 13.5V9h6v4.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="m6.1 9.9-1.2 1.2a2.83 2.83 0 0 1-4-4l2.2-2.2a2.83 2.83 0 0 1 4 0"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                              />
                              <path
                                d="m9.9 6.1 1.2-1.2a2.83 2.83 0 0 1 4 4l-2.2 2.2a2.83 2.83 0 0 1-4 0"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                              />
                              <path
                                d="m5.6 10.4 4.8-4.8"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                              />
                            </svg>
                          </div>
                        </div>

                        {!isFinalized && (
                          <div
                            style={{
                              padding: '6px 12px',
                              borderRadius: 6,
                              backgroundColor:
                                isBatchSending || commentCount > 0
                                  ? '#0078d4'
                                  : 'transparent',
                              color:
                                isBatchSending || commentCount > 0
                                  ? '#ffffff'
                                  : '#64748b',
                              border:
                                isBatchSending || commentCount > 0
                                  ? '1px solid #38bdf8'
                                  : '1px solid rgba(148, 163, 184, 0.25)',
                              boxShadow: isBatchSending
                                ? '0 0 18px rgba(56, 189, 248, 0.55)'
                                : 'none',
                              fontSize: 13.5,
                              fontWeight: 700,
                              opacity:
                                !isBatchSending && commentCount === 0
                                  ? 0.6
                                  : 1,
                            }}
                          >
                            {isBatchSending
                              ? 'Sending…'
                              : `Review (${commentCount})`}
                          </div>
                        )}

                        <div
                          style={{
                            padding: '6px 14px',
                            borderRadius: 6,
                            backgroundColor: isFinalized
                              ? '#10b981'
                              : '#0e639c',
                            color: isFinalized ? '#052e16' : '#ffffff',
                            border: isFinalized
                              ? '1px solid #34d399'
                              : '1px solid rgba(56, 189, 248, 0.3)',
                            fontSize: 13.5,
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          {isFinalized && <Play size={12} />}
                          <span>{isFinalized ? 'Approved' : 'Proceed'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Notice Banner (Batch sent or Artifact approved) */}
                    {(isBatchReturned || isFinalized) && (
                      <div
                        style={{
                          padding: '7px 18px',
                          borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                          backgroundColor: isFinalized
                            ? 'rgba(16, 185, 129, 0.12)'
                            : 'rgba(56, 189, 248, 0.1)',
                          color: isFinalized ? '#6ee7b7' : '#7dd3fc',
                          fontSize: 12.5,
                          fontWeight: 600,
                          flexShrink: 0,
                        }}
                      >
                        {isFinalized
                          ? 'Artifact approved. Return to the AI chat to continue.'
                          : 'Review comments returned to the waiting AI turn.'}
                      </div>
                    )}

                    {/* Review Utility Bar (Sessions + General feedback + View comments badge) */}
                    {!isFinalized && (
                      <div
                        style={{
                          padding: '9px 18px 2px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          flexShrink: 0,
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '4px 10px',
                            borderRadius: 6,
                            border: '1px solid rgba(148, 163, 184, 0.22)',
                            fontSize: 12,
                            fontWeight: 600,
                            color: '#cbd5e1',
                          }}
                        >
                          <span>Sessions</span>
                          <span
                            style={{
                              minWidth: 17,
                              height: 17,
                              padding: '0 5px',
                              borderRadius: 9,
                              backgroundColor: '#0078d4',
                              color: '#ffffff',
                              fontSize: 11,
                              display: 'grid',
                              placeItems: 'center',
                              fontWeight: 700,
                            }}
                          >
                            1
                          </span>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <div
                            style={{
                              padding: '4px 10px',
                              borderRadius: 6,
                              border: '1px solid rgba(148, 163, 184, 0.22)',
                              fontSize: 12,
                              fontWeight: 600,
                              color: '#94a3b8',
                            }}
                          >
                            General feedback
                          </div>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              padding: '4px 10px',
                              borderRadius: 6,
                              border:
                                commentCount > 0
                                  ? '1px solid rgba(245, 158, 11, 0.5)'
                                  : '1px solid rgba(148, 163, 184, 0.22)',
                              backgroundColor:
                                commentCount > 0
                                  ? 'rgba(245, 158, 11, 0.08)'
                                  : 'transparent',
                              fontSize: 12,
                              fontWeight: 600,
                              color: '#e2e8f0',
                            }}
                          >
                            <MessageSquare size={12} color="#94a3b8" />
                            <span>View comments</span>
                            <span
                              style={{
                                minWidth: 17,
                                height: 17,
                                padding: '0 5px',
                                borderRadius: 9,
                                backgroundColor:
                                  commentCount > 0 ? '#f59e0b' : '#334155',
                                color:
                                  commentCount > 0 ? '#0f172a' : '#cbd5e1',
                                fontSize: 11,
                                display: 'grid',
                                placeItems: 'center',
                                fontWeight: 800,
                              }}
                            >
                              {commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Clean Unified Markdown Document Sheet (.artifact-document) */}
                    <div
                      style={{
                        flex: 1,
                        padding: isFinalized ? '10px 18px' : '10px 18px 16px',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          padding: isFinalized ? '11px 18px' : '22px 26px',
                          borderRadius: 12,
                          border: isFinalized
                            ? '1px solid rgba(52, 211, 153, 0.35)'
                            : '1px solid rgba(148, 163, 184, 0.2)',
                          backgroundColor: '#151926',
                          color: '#d4d8e2',
                          fontSize: isFinalized ? 14 : 16,
                          lineHeight: isFinalized ? 1.5 : 1.65,
                          position: 'relative',
                          overflow: 'hidden',
                        }}
                      >
                        {/* Scanline Shimmer in Beat 3 */}
                        {frame >= BEAT3_START + 16 &&
                          frame <= BEAT3_START + 56 && (
                            <div
                              style={{
                                position: 'absolute',
                                left: 0,
                                right: 0,
                                top: `${scanlineProgress * 100}%`,
                                height: 4,
                                background:
                                  'linear-gradient(90deg, transparent, #38bdf8, transparent)',
                                boxShadow: '0 0 22px 6px rgba(56, 189, 248, 0.45)',
                                zIndex: 30,
                              }}
                            />
                          )}

                        {/* Flying batch chips -> Review (3) */}
                        {batchFlyProgress > 0 && batchFlyProgress < 1 && (
                          <div
                            style={{
                              position: 'absolute',
                              right: interpolate(
                                batchFlyProgress,
                                [0, 1],
                                [160, 42]
                              ),
                              top: interpolate(
                                batchFlyProgress,
                                [0, 1],
                                [220, -6]
                              ),
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              padding: '5px 11px',
                              borderRadius: 9999,
                              backgroundColor: '#1e293b',
                              border: '1.5px solid #38bdf8',
                              color: '#e0f2fe',
                              fontSize: 12.5,
                              fontWeight: 800,
                              opacity: interpolate(
                                batchFlyProgress,
                                [0, 0.15, 0.85, 1],
                                [0, 1, 1, 0]
                              ),
                              transform: `scale(${interpolate(
                                batchFlyProgress,
                                [0, 1],
                                [1, 0.6]
                              )})`,
                              zIndex: 32,
                            }}
                          >
                            <span>#1 #2 #3 · 1 Batch → Agent</span>
                          </div>
                        )}

                        <div
                          style={{
                            transform: `translateY(${
                              isFinalized ? 0 : docGentleDrift
                            }px)`,
                          }}
                        >
                          {/* Intro Prose Paragraph (with Inline Selection #1) */}
                          <div
                            style={{
                              position: 'relative',
                              marginBottom: isFinalized ? 8 : 18,
                            }}
                          >
                            <p style={{ margin: 0, color: '#cbd5e1' }}>
                              Route{' '}
                              <code
                                style={{
                                  padding: '1px 6px',
                                  borderRadius: 4,
                                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                  fontFamily:
                                    "'JetBrains Mono', Consolas, monospace",
                                  fontSize: '0.9em',
                                  color: '#93c5fd',
                                }}
                              >
                                POST /webhooks
                              </code>{' '}
                              into an async worker queue with{' '}
                              <InlineHighlightText
                                text="exponential backoff"
                                selectStart={comment1Select}
                                markStart={comment1Mark}
                                clearFrame={BEAT3_START + 18}
                                frame={frame}
                                badgeNumber={1}
                              />
                              {isRound2 && (
                                <span
                                  style={{
                                    color: '#6ee7b7',
                                    fontWeight: 600,
                                  }}
                                >
                                  {' '}
                                  and HTTP 429 guardrails
                                </span>
                              )}
                              .
                            </p>

                            <div
                              style={{
                                position: 'absolute',
                                left: 400,
                                top: 28,
                                zIndex: 28,
                              }}
                            >
                              <SelectionPopover
                                quote="exponential backoff"
                                commentText="Add HTTP 429 retry-after handling"
                                visibleFrame={comment1Mark}
                                closeFrame={comment1Mark + 22}
                                frame={frame}
                                fps={fps}
                              />
                            </div>
                          </div>

                          {/* Heading 1: Rendered Mermaid Flow */}
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              paddingBottom: isFinalized ? 4 : 6,
                              marginBottom: isFinalized ? 7 : 12,
                              borderBottom:
                                '1px solid rgba(148, 163, 184, 0.16)',
                            }}
                          >
                            <span
                              style={{
                                fontSize: isFinalized ? 15.5 : 17.5,
                                fontWeight: 700,
                                color: '#f8fafc',
                              }}
                            >
                              1. Retry Architecture
                            </span>
                            <span
                              style={{
                                fontSize: 11,
                                fontWeight: 700,
                                color: isRound2 ? '#34d399' : '#64748b',
                                fontFamily:
                                  "'JetBrains Mono', Consolas, monospace",
                              }}
                            >
                              {isRound2 ? '✓ updated in place' : 'mermaid'}
                            </span>
                          </div>

                          <div
                            style={{
                              padding: isFinalized ? '7px 10px' : '13px 16px',
                              borderRadius: 8,
                              backgroundColor: '#0f131d',
                              border: '1px solid rgba(148, 163, 184, 0.16)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                              marginBottom: isFinalized ? 9 : 18,
                            }}
                          >
                            {[
                              'Webhook Event',
                              'Exponential Backoff',
                              isRound2
                                ? 'DLQ + 429 Guard'
                                : 'Dead-Letter Queue',
                            ].map((node, idx) => (
                              <React.Fragment key={node}>
                                <div
                                  style={{
                                    flex: 1,
                                    padding: isFinalized
                                      ? '6px 6px'
                                      : '9px 10px',
                                    borderRadius: 7,
                                    backgroundColor:
                                      idx === 2 && isRound2
                                        ? 'rgba(16, 185, 129, 0.14)'
                                        : '#171d2c',
                                    border:
                                      idx === 2 && isRound2
                                        ? '1px solid rgba(52, 211, 153, 0.55)'
                                        : '1px solid rgba(148, 163, 184, 0.22)',
                                    textAlign: 'center',
                                    fontSize: isFinalized ? 13 : 14.5,
                                    fontWeight: 600,
                                    color: '#f1f5f9',
                                  }}
                                >
                                  {node}
                                </div>
                                {idx < 2 && (
                                  <span
                                    style={{
                                      color: '#64748b',
                                      fontWeight: 800,
                                      fontSize: 15,
                                    }}
                                  >
                                    →
                                  </span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>

                          {/* Heading 2: Rendered Markdown Table & Checkboxes */}
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              paddingBottom: isFinalized ? 4 : 6,
                              marginBottom: isFinalized ? 7 : 12,
                              borderBottom:
                                '1px solid rgba(148, 163, 184, 0.16)',
                            }}
                          >
                            <span
                              style={{
                                fontSize: isFinalized ? 15.5 : 17.5,
                                fontWeight: 700,
                                color: '#f8fafc',
                              }}
                            >
                              2. Retry Policy & Checklist
                            </span>
                            {isRound2 && (
                              <span
                                style={{
                                  fontSize: 11.5,
                                  fontWeight: 700,
                                  color: '#34d399',
                                }}
                              >
                                ✓ 10s cap added
                              </span>
                            )}
                          </div>

                          <div
                            style={{
                              position: 'relative',
                              borderRadius: 6,
                              border: '1px solid rgba(148, 163, 184, 0.18)',
                              marginBottom: isFinalized ? 8 : 14,
                              fontSize: isFinalized ? 13 : 14.5,
                            }}
                          >
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: '1.3fr 1fr 1.2fr',
                                padding: isFinalized ? '5px 10px' : '7px 14px',
                                backgroundColor: '#1b2030',
                                borderBottom:
                                  '1px solid rgba(148, 163, 184, 0.18)',
                                color: '#94a3b8',
                                fontWeight: 700,
                              }}
                            >
                              <span>Strategy</span>
                              <span>Max Retries</span>
                              <span>Timeout / Jitter</span>
                            </div>
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: '1.3fr 1fr 1.2fr',
                                padding: isFinalized ? '5px 10px' : '8px 14px',
                                backgroundColor: '#121622',
                                color: '#e2e8f0',
                                fontWeight: 600,
                              }}
                            >
                              <span>Async Queue</span>
                              <span>
                                <InlineHighlightText
                                  text="5 attempts"
                                  selectStart={comment2Select}
                                  markStart={comment2Mark}
                                  clearFrame={BEAT3_START + 18}
                                  frame={frame}
                                  badgeNumber={2}
                                />
                              </span>
                              <span
                                style={{
                                  color: isRound2 ? '#6ee7b7' : '#e2e8f0',
                                }}
                              >
                                {isRound2
                                  ? '10s cap · ±25% + 429'
                                  : '±25% jitter'}
                              </span>
                            </div>

                            <div
                              style={{
                                position: 'absolute',
                                left: 310,
                                top: 68,
                                zIndex: 28,
                              }}
                            >
                              <SelectionPopover
                                quote="5 attempts"
                                commentText="Question: cap timeout per retry at 10s?"
                                visibleFrame={comment2Mark}
                                closeFrame={comment2Mark + 22}
                                frame={frame}
                                fps={fps}
                              />
                            </div>
                          </div>

                          {/* Markdown Task Checkboxes */}
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: isFinalized ? 4 : 7,
                              fontSize: isFinalized ? 13 : 14.5,
                              color: '#cbd5e1',
                              marginBottom: isFinalized ? 0 : 16,
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                              }}
                            >
                              <span
                                style={{
                                  width: 14,
                                  height: 14,
                                  borderRadius: 3,
                                  border: '1.5px solid #475569',
                                  display: 'inline-block',
                                }}
                              />
                              <span>
                                Validate webhook signature & idempotency key
                              </span>
                            </div>
                            {!isFinalized && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 8,
                                }}
                              >
                                <span
                                  style={{
                                    width: 14,
                                    height: 14,
                                    borderRadius: 3,
                                    border: '1.5px solid #475569',
                                    display: 'inline-block',
                                  }}
                                />
                                <span>
                                  Implement backoff scheduler & dead-letter
                                  worker
                                </span>
                              </div>
                            )}
                            {isRound2 && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 8,
                                  color: '#6ee7b7',
                                  fontWeight: 600,
                                  borderLeft: '2.5px solid #34d399',
                                  paddingLeft: 8,
                                }}
                              >
                                <span
                                  style={{
                                    width: 14,
                                    height: 14,
                                    borderRadius: 3,
                                    backgroundColor: '#0e639c',
                                    color: '#ffffff',
                                    fontSize: 10,
                                    display: 'grid',
                                    placeItems: 'center',
                                    fontWeight: 900,
                                  }}
                                >
                                  ✓
                                </span>
                                <span>
                                  Honor HTTP 429 Retry-After & 10s per-attempt
                                  cap
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Fenced Code Block (Shiki-style Markdown block in Beats 1-3) */}
                          {!isFinalized && (
                            <div
                              style={{
                                borderRadius: 8,
                                border: isRound2
                                  ? '1px solid rgba(52, 211, 153, 0.35)'
                                  : '1px solid rgba(148, 163, 184, 0.18)',
                                backgroundColor: '#0f131d',
                                padding: '10px 14px',
                                marginBottom: 18,
                                fontFamily:
                                  "'JetBrains Mono', Consolas, monospace",
                                fontSize: 13,
                                lineHeight: 1.55,
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  fontSize: 11,
                                  color: '#64748b',
                                  marginBottom: 5,
                                }}
                              >
                                <span>js · backoff.js</span>
                                <span>
                                  {isRound2 ? 'updated' : 'copy'}
                                </span>
                              </div>
                              <div style={{ color: '#e2e8f0' }}>
                                <span style={{ color: '#c084fc' }}>export</span>{' '}
                                <span style={{ color: '#38bdf8' }}>
                                  const
                                </span>{' '}
                                nextDelay = (n) =&gt;{' '}
                                <span style={{ color: '#fbbf24' }}>
                                  Math.min
                                </span>
                                ({isRound2 ? '10_000' : '60_000'},{' '}
                                {isRound2 ? 'retryAfter ?? ' : ''}500 * 2 ** n);
                              </div>
                            </div>
                          )}

                          {/* Heading 3: Unused Scope Collapsed Cleanly in Round 2 */}
                          {rollbackCollapse > 0.02 && !isFinalized && (
                            <div
                              style={{
                                position: 'relative',
                                maxHeight: 110 * rollbackCollapse,
                                opacity: rollbackCollapse,
                                overflow:
                                  rollbackCollapse < 0.99
                                    ? 'hidden'
                                    : 'visible',
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  paddingBottom: 5,
                                  marginBottom: 8,
                                  borderBottom:
                                    '1px solid rgba(148, 163, 184, 0.16)',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: 16.5,
                                    fontWeight: 700,
                                    color:
                                      frame >= comment3Mark
                                        ? '#fca5a5'
                                        : '#f8fafc',
                                    textDecoration:
                                      frame >= comment3Mark
                                        ? 'line-through'
                                        : 'none',
                                  }}
                                >
                                  3. Legacy XML Rollback
                                </span>
                              </div>
                              <p
                                style={{
                                  margin: 0,
                                  fontSize: 14,
                                  color: '#94a3b8',
                                }}
                              >
                                Keep{' '}
                                <InlineHighlightText
                                  text="manual XML rollback scripts"
                                  selectStart={comment3Select}
                                  markStart={comment3Mark}
                                  clearFrame={BEAT3_START + 26}
                                  frame={frame}
                                  badgeNumber={3}
                                  tone="#f87171"
                                  bgTint="rgba(248, 113, 113, 0.22)"
                                />{' '}
                                synced with legacy nightly cron jobs.
                              </p>

                              <div
                                style={{
                                  position: 'absolute',
                                  left: 50,
                                  bottom: 58,
                                  zIndex: 28,
                                }}
                              >
                                <SelectionPopover
                                  quote="manual XML rollback scripts"
                                  commentText="Drop this section — unused for this scope"
                                  visibleFrame={comment3Mark}
                                  closeFrame={comment3Mark + 22}
                                  frame={frame}
                                  fps={fps}
                                  tone="#f87171"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Beat 4: Vertical SVG Circuit Connector Zone inside VS Code Editor */}
                {beat4Split > 0.01 && (
                  <div
                    style={{
                      height: cableZoneHeight,
                      position: 'relative',
                      backgroundColor: '#090c15',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <svg width="964" height="68" style={{ display: 'block' }}>
                      <line
                        x1="482"
                        y1="0"
                        x2="482"
                        y2="68"
                        stroke="#34d399"
                        strokeWidth="3.5"
                        strokeDasharray="8 7"
                        strokeDashoffset={-frame * 3}
                      />
                      <circle
                        cx="482"
                        cy={cablePulse * 68}
                        r="6.5"
                        fill="#34d399"
                      />
                    </svg>
                    <div
                      style={{
                        position: 'absolute',
                        left: 505,
                        padding: '4px 12px',
                        borderRadius: 9999,
                        backgroundColor: 'rgba(6, 78, 59, 0.72)',
                        border: '1px solid rgba(52, 211, 153, 0.45)',
                        color: '#a7f3d0',
                        fontSize: 12.5,
                        fontWeight: 800,
                      }}
                    >
                      AI reads finalized artifact → writes code
                    </div>
                  </div>
                )}

                {/* Beat 4: VS Code Integrated Bottom Panel */}
                {beat4Split > 0.01 && (
                  <div
                    style={{
                      height: terminalHeight,
                      backgroundColor: '#0b0e18',
                      borderTop: '1.5px solid rgba(52, 211, 153, 0.5)',
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        padding: '11px 22px',
                        backgroundColor: '#101420',
                        borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: '#64748b' }}>
                          PROBLEMS
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: '#64748b' }}>
                          OUTPUT
                        </span>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            color: '#34d399',
                            fontSize: 13.5,
                            fontWeight: 800,
                            borderBottom: '2px solid #34d399',
                            paddingBottom: 3,
                          }}
                        >
                          <Terminal size={15} />
                          <span>AGENT EXECUTION · WORKSPACE</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8 }}>
                        {['Cursor', 'Claude Code', 'Codex'].map((client) => (
                          <span
                            key={client}
                            style={{
                              fontSize: 12,
                              fontWeight: 700,
                              color: '#cbd5e1',
                              padding: '3px 9px',
                              borderRadius: 9999,
                              backgroundColor: 'rgba(148, 163, 184, 0.1)',
                              border: '1px solid rgba(148, 163, 184, 0.2)',
                            }}
                          >
                            {client}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '18px 22px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14,
                      }}
                    >
                      {[
                        {
                          file: 'src/webhook/retry.js',
                          desc: 'Exponential backoff + jitter + 429 guard',
                          start: BEAT4_START + Math.round(beat4Duration * 0.12),
                          end: BEAT4_START + Math.round(beat4Duration * 0.42),
                        },
                        {
                          file: 'src/api/handler.js',
                          desc: 'Idempotency key & structured response',
                          start: BEAT4_START + Math.round(beat4Duration * 0.24),
                          end: BEAT4_START + Math.round(beat4Duration * 0.56),
                        },
                        {
                          file: 'tests/retry.test.js',
                          desc: 'Edge-case & dead-letter verification',
                          start: BEAT4_START + Math.round(beat4Duration * 0.36),
                          end: BEAT4_START + Math.round(beat4Duration * 0.72),
                        },
                      ].map((item) => {
                        const pct = interpolate(
                          frame,
                          [item.start, item.end],
                          [0, 100],
                          {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp',
                          }
                        );
                        const done = pct >= 99;

                        return (
                          <div
                            key={item.file}
                            style={{
                              padding: '13px 16px',
                              borderRadius: 12,
                              backgroundColor: 'rgba(22, 29, 46, 0.65)',
                              border: done
                                ? '1px solid rgba(52, 211, 153, 0.45)'
                                : '1px solid rgba(148, 163, 184, 0.16)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: 8,
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 10,
                                }}
                              >
                                <FileCode2 size={17} color="#34d399" />
                                <span
                                  style={{
                                    fontFamily:
                                      "'JetBrains Mono', Consolas, monospace",
                                    fontSize: 17,
                                    fontWeight: 800,
                                    color: '#f8fafc',
                                  }}
                                >
                                  {item.file}
                                </span>
                                <span
                                  style={{
                                    fontSize: 14,
                                    color: '#94a3b8',
                                    fontWeight: 600,
                                  }}
                                >
                                  — {item.desc}
                                </span>
                              </div>
                              <span
                                style={{
                                  fontSize: 14.5,
                                  fontWeight: 800,
                                  color: done ? '#34d399' : '#94a3b8',
                                }}
                              >
                                {done ? '✓ Done' : `${Math.round(pct)}%`}
                              </span>
                            </div>

                            <div
                              style={{
                                height: 6,
                                borderRadius: 9999,
                                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                style={{
                                  width: `${pct}%`,
                                  height: '100%',
                                  borderRadius: 9999,
                                  background:
                                    'linear-gradient(90deg, #10b981, #34d399)',
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Secondary Sidebar: AI CHAT inside VS Code */}
            {chatWidth > 1 && (
              <div
                style={{
                  width: chatWidth,
                  opacity: chatOpacity,
                  borderLeft: '1px solid rgba(148, 163, 184, 0.16)',
                  backgroundColor: '#0e121e',
                  overflow: 'hidden',
                  flexShrink: 0,
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: 268,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: 44,
                      padding: '0 14px',
                      borderBottom: '1px solid rgba(148,163,184,0.14)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: '#101420',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 800,
                        color: '#cbd5e1',
                        letterSpacing: '0.06em',
                      }}
                    >
                      AI CHAT
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: '#fca5a5',
                        fontWeight: 800,
                        padding: '3px 8px',
                        borderRadius: 6,
                        backgroundColor: 'rgba(248, 113, 113, 0.12)',
                        border: '1px solid rgba(248, 113, 113, 0.28)',
                      }}
                    >
                      214 lines
                    </span>
                  </div>

                  <div
                    style={{
                      flex: 1,
                      padding: '12px 18px 12px 12px',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 8,
                        bottom: 185,
                        right: 5,
                        width: 4,
                        borderRadius: 9999,
                        backgroundColor: 'rgba(148, 163, 184, 0.14)',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          top: `${scrollbarTopPct}%`,
                          left: 0,
                          right: 0,
                          height: '22%',
                          borderRadius: 9999,
                          backgroundColor: '#f87171',
                        }}
                      />
                    </div>

                    <div
                      style={{
                        transform: `translateY(-${chatScrollOffset}px)`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 800,
                          color: '#f8fafc',
                          paddingBottom: 6,
                          borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                        }}
                      >
                        Webhook Retry Plan
                      </div>

                      {LONG_CHAT_SECTIONS.map((sec, i) => (
                        <div
                          key={i}
                          style={{
                            padding: '8px 10px',
                            borderRadius: 10,
                            backgroundColor: 'rgba(22, 29, 46, 0.65)',
                            border: '1px solid rgba(148, 163, 184, 0.12)',
                          }}
                        >
                          <div
                            style={{
                              fontSize: 12.5,
                              fontWeight: 800,
                              color: '#e2e8f0',
                              marginBottom: 4,
                            }}
                          >
                            {sec.heading}
                          </div>
                          <div
                            style={{
                              fontSize: 11.5,
                              lineHeight: 1.4,
                              color: 'rgba(148, 163, 184, 0.85)',
                            }}
                          >
                            {sec.body}
                          </div>
                        </div>
                      ))}

                      <div
                        style={{
                          alignSelf: 'flex-end',
                          maxWidth: '90%',
                          padding: '7px 10px',
                          borderRadius: '10px 10px 2px 10px',
                          backgroundColor: 'rgba(56, 189, 248, 0.14)',
                          border: '1px solid rgba(56, 189, 248, 0.35)',
                          color: '#e0f2fe',
                          fontSize: 11.5,
                          fontWeight: 700,
                          lineHeight: 1.35,
                        }}
                      >
                        Wait, what about step 2 retry delay?
                      </div>

                      <div
                        style={{
                          alignSelf: 'flex-start',
                          maxWidth: '94%',
                          padding: '7px 10px',
                          borderRadius: '10px 10px 10px 2px',
                          backgroundColor: 'rgba(127, 29, 29, 0.22)',
                          border: '1px solid rgba(248, 113, 113, 0.35)',
                          color: '#fecaca',
                          fontSize: 11.5,
                          fontWeight: 700,
                          lineHeight: 1.35,
                        }}
                      >
                        Updated snippet for step 2... (original plan buried ↑)
                      </div>
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        bottom: 12,
                        left: 10,
                        right: 10,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        paddingTop: 14,
                        background:
                          'linear-gradient(to top, rgba(14, 18, 30, 0.99) 78%, rgba(14, 18, 30, 0))',
                      }}
                    >
                      {frame >= 10 && (
                        <div
                          style={{
                            alignSelf: 'flex-end',
                            maxWidth: '94%',
                            padding: '9px 11px',
                            borderRadius: '12px 12px 2px 12px',
                            backgroundColor: 'rgba(56, 189, 248, 0.16)',
                            border: '1px solid rgba(56, 189, 248, 0.55)',
                            color: '#e0f2fe',
                            fontSize: 12.5,
                            fontWeight: 700,
                            lineHeight: 1.35,
                            transform: `scale(${userPromptPop})`,
                            transformOrigin: 'bottom right',
                          }}
                        >
                          Let's plan webhook retries—2–3 replies here and the plan gets buried.
                        </div>
                      )}

                      {frame >= 24 && (
                        <div
                          style={{
                            alignSelf: 'flex-start',
                            width: '100%',
                            padding: '8px 10px',
                            borderRadius: 10,
                            backgroundColor: 'rgba(15, 23, 42, 0.96)',
                            border: '1px solid rgba(56, 189, 248, 0.55)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 7,
                            transform: `scale(${toolCallPop})`,
                            transformOrigin: 'bottom left',
                          }}
                        >
                          <Zap size={14} color="#38bdf8" />
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 800,
                              color: '#e0f2fe',
                              lineHeight: 1.25,
                            }}
                          >
                            <span style={{ color: '#38bdf8' }}>
                              create_artifact()
                            </span>
                            <div
                              style={{
                                fontSize: 11,
                                color: '#94a3b8',
                                fontWeight: 700,
                              }}
                            >
                              Opening artifact.md →
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Animated SVG Glowing Beam: Right Chat Tool Call -> New Editor Tab */}
            {beamOpacity > 0 && (
              <svg
                width="1012"
                height="1016"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 30,
                  opacity: beamOpacity,
                }}
              >
                <defs>
                  <linearGradient id="beamGrad" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path
                  d="M 754 940 C 660 940, 620 40, 340 28"
                  fill="none"
                  stroke="url(#beamGrad)"
                  strokeWidth="3.5"
                  strokeDasharray="10 8"
                  strokeDashoffset={-frame * 4}
                />
                <circle
                  cx={interpolate(beamProgress, [0, 1], [754, 340])}
                  cy={interpolate(beamProgress, [0, 1], [940, 28])}
                  r="8.5"
                  fill="#38bdf8"
                />
              </svg>
            )}
          </div>

          {/* 3. VS Code Bottom Status Bar (30px) */}
          <div
            style={{
              height: 30,
              backgroundColor: isFinalized ? '#065f46' : '#0b4a78',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#f8fafc',
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <GitBranch size={13} />
                <span>main*</span>
              </div>
              <span>0 Errors · 0 Warnings</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span>AI Artifacts: Connected</span>
              <span
                style={{
                  padding: '1px 8px',
                  borderRadius: 4,
                  backgroundColor: 'rgba(0, 0, 0, 0.25)',
                }}
              >
                {statusText}
              </span>
            </div>
          </div>
        </div>

        {/* 4. Pain-Killer Status Footer Pill below VS Code Window */}
        {painPill && (
          <div
            style={{
              position: 'absolute',
              bottom: 22,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              gap: 16,
              zIndex: 25,
            }}
          >
            {painPill.type === 'contrast' ? (
              <>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '11px 22px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(127, 29, 29, 0.4)',
                    border: '1px solid rgba(248, 113, 113, 0.45)',
                    color: '#fecaca',
                    fontSize: 20,
                    fontWeight: 700,
                    textDecoration: 'line-through',
                  }}
                >
                  <X size={19} color="#f87171" />
                  <span>{painPill.bad}</span>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '11px 22px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(6, 78, 59, 0.5)',
                    border: '1px solid rgba(52, 211, 153, 0.5)',
                    color: '#a7f3d0',
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  <CheckCircle2 size={19} color="#34d399" />
                  <span>{painPill.good}</span>
                </div>
              </>
            ) : painPill.type === 'good' ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '11px 24px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(6, 78, 59, 0.55)',
                  border: '1.5px solid rgba(52, 211, 153, 0.55)',
                  color: '#a7f3d0',
                  fontSize: 21,
                  fontWeight: 800,
                }}
              >
                <Sparkles size={19} color="#34d399" />
                <span>{painPill.text}</span>
              </div>
            ) : (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '11px 24px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(127, 29, 29, 0.4)',
                  border: '1px solid rgba(248, 113, 113, 0.45)',
                  color: '#fecaca',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                <X size={19} color="#f87171" />
                <span>{painPill.text}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <KaraokeCaptions
        frameOffset={frameOffset}
        phrases={locale.sections.section1.captions}
      />
    </AbsoluteFill>
  );
};
