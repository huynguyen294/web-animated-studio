import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Check, FileCode2, MessageSquare, Sparkles, X, Zap } from 'lucide-react';
import { ChunkedKaraoke, InlineTitle, MinimalBackdrop } from './shared.jsx';

const V2_HOOK_PHRASES = [
  {
    start: 0,
    end: 150,
    accent: '#fb7185',
    text: 'Stop losing long AI plans inside chat scroll or broken review threads.',
  },
  {
    start: 150,
    end: 315,
    accent: '#38bdf8',
    text: 'My AI opens a preview page in VS Code where I comment inline and refine in place.',
  },
  {
    start: 315,
    end: 450,
    accent: '#34d399',
    text: 'Once finalized outside chat, the AI reads and executes straight from one complete plan.',
  },
];

const VSCodeMiniLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M17.5 2L22 4.2V19.8L17.5 22L8.2 13.8L4 17L2 15.8L6.1 12L2 8.2L4 7L8.2 10.2L17.5 2ZM17.5 6.3L11.2 12L17.5 17.7V6.3Z"
      fill="#38bdf8"
    />
  </svg>
);

export const Section1HookV2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isScene1A = frame < 150;
  const isScene1B = frame >= 150 && frame < 315;
  const isScene1C = frame >= 315;

  const activeAccent = isScene1C
    ? '#34d399'
    : isScene1B
    ? '#38bdf8'
    : '#fb7185';

  // --- Scene 1A: VS Comparison Card ---
  const leftCardPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 135, mass: 0.75 },
  });
  const vsBadgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 165, mass: 0.6 },
  });
  const rightCardPop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 14, stiffness: 135, mass: 0.75 },
  });

  // --- Scene 1B: Minimal VS Code Window ---
  const scene1BLocal = Math.max(0, frame - 150);
  const vscodeEnter = spring({
    frame: scene1BLocal,
    fps,
    config: { damping: 15, stiffness: 130, mass: 0.8 },
  });
  const comment1Pop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.6 },
  });
  const comment2Pop = spring({
    frame: Math.max(0, frame - 215),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.6 },
  });
  const isRound2 = frame >= 265;
  const reviewCount = frame >= 255 ? 0 : frame >= 215 ? 2 : frame >= 185 ? 1 : 0;

  // --- Scene 1C: Stacked Execution Pills ---
  const pill1Pop = spring({
    frame: Math.max(0, frame - 322),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.7 },
  });
  const pill2Pop = spring({
    frame: Math.max(0, frame - 365),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.7 },
  });
  const cablePulse = ((frame - 340) * 0.035) % 1;

  return (
    <AbsoluteFill>
      <MinimalBackdrop
        slideLabel="01 / 08"
        totalFrames={450}
        accent={activeAccent}
      />

      {/* Centered Content Zone (Leaves huge breathing room top & bottom) */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          bottom: 390,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* SCENE 1A: Side-by-Side VS Comparison */}
        {isScene1A && (
          <div style={{ width: '100%' }}>
            <InlineTitle
              whiteText="Chat Plan"
              accentText="vs Artifact"
              accent="#34d399"
              enterFrame={0}
            />

            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'stretch',
                justifyContent: 'space-between',
                gap: 22,
                width: '100%',
              }}
            >
              {/* Left Card: In Chat Sidebar */}
              <div
                style={{
                  flex: 1,
                  padding: '32px 24px',
                  borderRadius: 26,
                  backgroundColor: 'rgba(18, 12, 28, 0.88)',
                  border: '1.5px solid rgba(251, 113, 133, 0.45)',
                  boxShadow: '0 22px 54px rgba(0, 0, 0, 0.45)',
                  transform: `translateY(${interpolate(
                    leftCardPop,
                    [0, 1],
                    [26, 0]
                  )}px) scale(${interpolate(leftCardPop, [0, 1], [0.95, 1])})`,
                  opacity: interpolate(frame, [6, 16], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 26,
                }}
              >
                <div
                  style={{
                    alignSelf: 'center',
                    padding: '8px 18px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(251, 113, 133, 0.14)',
                    border: '1px solid rgba(251, 113, 133, 0.45)',
                    color: '#fda4af',
                    fontSize: 21,
                    fontWeight: 800,
                  }}
                >
                  In Chat Sidebar
                </div>

                {[
                  { title: '200-Line Scroll', sub: 'Cramped narrow box' },
                  { title: '2–3 Chat Replies', sub: 'Breaks review flow' },
                  { title: 'Plan Gets Buried', sub: 'Lost in chat history' },
                ].map((row) => (
                  <div
                    key={row.title}
                    style={{
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 25,
                        fontWeight: 800,
                        color: '#fecdd3',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                      }}
                    >
                      <X size={20} color="#fb7185" />
                      <span>{row.title}</span>
                    </div>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: 'rgba(203, 213, 225, 0.65)',
                      }}
                    >
                      {row.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Center VS Pill */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) scale(${vsBadgePop})`,
                  width: 62,
                  height: 62,
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
                  color: '#0f172a',
                  fontSize: 22,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 32px rgba(251, 191, 36, 0.55)',
                  zIndex: 10,
                }}
              >
                VS
              </div>

              {/* Right Card: Artifact Preview */}
              <div
                style={{
                  flex: 1,
                  padding: '32px 24px',
                  borderRadius: 26,
                  backgroundColor: 'rgba(12, 22, 34, 0.9)',
                  border: '1.5px solid rgba(52, 211, 153, 0.55)',
                  boxShadow:
                    '0 22px 54px rgba(0, 0, 0, 0.45), 0 0 34px rgba(52, 211, 153, 0.14)',
                  transform: `translateY(${interpolate(
                    rightCardPop,
                    [0, 1],
                    [26, 0]
                  )}px) scale(${interpolate(rightCardPop, [0, 1], [0.95, 1])})`,
                  opacity: interpolate(frame, [52, 64], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 26,
                }}
              >
                <div
                  style={{
                    alignSelf: 'center',
                    padding: '8px 18px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(16, 185, 129, 0.16)',
                    border: '1px solid rgba(52, 211, 153, 0.5)',
                    color: '#6ee7b7',
                    fontSize: 21,
                    fontWeight: 800,
                  }}
                >
                  Artifact Preview
                </div>

                {[
                  { title: 'Dedicated Tab', sub: 'Opens outside chat' },
                  { title: 'Inline Comments', sub: 'On exact sections' },
                  { title: 'Refined In Place', sub: 'Never lost in scroll' },
                ].map((row) => (
                  <div
                    key={row.title}
                    style={{
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 25,
                        fontWeight: 800,
                        color: '#ecfdf5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                      }}
                    >
                      <Check size={20} color="#34d399" />
                      <span>{row.title}</span>
                    </div>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: 'rgba(167, 243, 208, 0.72)',
                      }}
                    >
                      {row.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SCENE 1B: Clean Minimal VS Code Window Preview */}
        {isScene1B && (
          <div style={{ width: '100%' }}>
            <InlineTitle
              whiteText="Review Inside"
              accentText="VS Code"
              accent="#38bdf8"
              enterFrame={150}
            />

            <div
              style={{
                width: '100%',
                borderRadius: 26,
                backgroundColor: 'rgba(13, 17, 29, 0.94)',
                border: `2px solid ${
                  isRound2 ? 'rgba(52, 211, 153, 0.65)' : 'rgba(56, 189, 248, 0.5)'
                }`,
                boxShadow: '0 28px 70px rgba(0, 0, 0, 0.65)',
                overflow: 'hidden',
                transform: `scale(${interpolate(vscodeEnter, [0, 1], [0.94, 1])})`,
                opacity: interpolate(scene1BLocal, [0, 12], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              {/* Minimal VS Code Title + Tab Bar */}
              <div
                style={{
                  padding: '14px 22px',
                  backgroundColor: '#111625',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <VSCodeMiniLogo />
                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#64748b',
                    }}
                  >
                    webhook.js
                  </span>
                  <div
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(56, 189, 248, 0.14)',
                      border: '1px solid rgba(56, 189, 248, 0.45)',
                      color: '#f8fafc',
                      fontSize: 18,
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                    }}
                  >
                    <Sparkles size={16} color="#fbbf24" />
                    <span>Retry Plan</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      backgroundColor: isRound2
                        ? 'rgba(16, 185, 129, 0.18)'
                        : reviewCount > 0
                        ? '#fbbf24'
                        : 'rgba(251, 191, 36, 0.16)',
                      color: isRound2
                        ? '#34d399'
                        : reviewCount > 0
                        ? '#0f172a'
                        : '#fbbf24',
                      fontSize: 17,
                      fontWeight: 800,
                    }}
                  >
                    {isRound2
                      ? '✓ Round 2 Updated'
                      : reviewCount > 0
                      ? `Review (${reviewCount})`
                      : 'Round 1'}
                  </span>
                </div>
              </div>

              {/* 3 Large, Scannable Preview Blocks */}
              <div
                style={{
                  padding: '26px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                }}
              >
                {/* Block 1 */}
                <div
                  style={{
                    position: 'relative',
                    padding: '18px 22px',
                    borderRadius: 18,
                    backgroundColor:
                      frame >= 185 && !isRound2
                        ? 'rgba(251, 191, 36, 0.1)'
                        : 'rgba(30, 41, 59, 0.5)',
                    border: isRound2
                      ? '1.5px solid rgba(52, 211, 153, 0.55)'
                      : frame >= 185
                      ? '1.5px solid #fbbf24'
                      : '1px solid rgba(148, 163, 184, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: '#f8fafc',
                      }}
                    >
                      1. Architecture Diagram
                    </div>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: isRound2 ? '#6ee7b7' : '#94a3b8',
                        marginTop: 4,
                      }}
                    >
                      {isRound2
                        ? 'Event → Backoff → DLQ + Alert Guard'
                        : 'Event → Backoff → Dead-Letter'}
                    </div>
                  </div>

                  {frame >= 185 && !isRound2 && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 14px',
                        borderRadius: 12,
                        backgroundColor: 'rgba(251, 191, 36, 0.16)',
                        border: '1px solid #fbbf24',
                        color: '#fde68a',
                        fontSize: 17,
                        fontWeight: 800,
                        transform: `scale(${comment1Pop})`,
                      }}
                    >
                      <MessageSquare size={16} />
                      <span>Add edge-case guard</span>
                    </div>
                  )}
                </div>

                {/* Block 2 */}
                <div
                  style={{
                    position: 'relative',
                    padding: '18px 22px',
                    borderRadius: 18,
                    backgroundColor:
                      frame >= 215 && !isRound2
                        ? 'rgba(251, 191, 36, 0.1)'
                        : 'rgba(30, 41, 59, 0.5)',
                    border: isRound2
                      ? '1.5px solid rgba(52, 211, 153, 0.55)'
                      : frame >= 215
                      ? '1.5px solid #fbbf24'
                      : '1px solid rgba(148, 163, 184, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: '#f8fafc',
                      }}
                    >
                      2. Implementation Tasks
                    </div>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: isRound2 ? '#6ee7b7' : '#94a3b8',
                        marginTop: 4,
                      }}
                    >
                      {isRound2
                        ? '11 concrete steps + 429 retry'
                        : '7 checklist tasks'}
                    </div>
                  </div>

                  {frame >= 215 && !isRound2 && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 14px',
                        borderRadius: 12,
                        backgroundColor: 'rgba(251, 191, 36, 0.16)',
                        border: '1px solid #fbbf24',
                        color: '#fde68a',
                        fontSize: 17,
                        fontWeight: 800,
                        transform: `scale(${comment2Pop})`,
                      }}
                    >
                      <MessageSquare size={16} />
                      <span>Expand API steps</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 1C: Stacked Execution Pills (Capybara 00:38 style) */}
        {isScene1C && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <InlineTitle
              whiteText="Execute From"
              accentText="One Plan"
              accent="#34d399"
              enterFrame={315}
            />

            {/* Pill 1 */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                transform: `translateY(${interpolate(
                  pill1Pop,
                  [0, 1],
                  [22, 0]
                )}px) scale(${interpolate(pill1Pop, [0, 1], [0.92, 1])})`,
                opacity: interpolate(frame, [322, 334], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '20px 38px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(16, 185, 129, 0.16)',
                  border: '2px solid rgba(52, 211, 153, 0.75)',
                  boxShadow: '0 0 36px rgba(16, 185, 129, 0.25)',
                  color: '#ecfdf5',
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                <Check size={30} color="#34d399" />
                <span>Finalized Plan Artifact</span>
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#94a3b8',
                }}
              >
                Single source of truth outside chat
              </div>
            </div>

            {/* Connector */}
            <svg
              width="40"
              height="96"
              style={{
                margin: '14px 0',
                opacity: interpolate(frame, [345, 360], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <line
                x1="20"
                y1="0"
                x2="20"
                y2="96"
                stroke="#34d399"
                strokeWidth="3.5"
                strokeDasharray="8 7"
                strokeDashoffset={-frame * 3}
              />
              <circle cx="20" cy={cablePulse * 96} r="6.5" fill="#34d399" />
            </svg>

            {/* Pill 2 */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                transform: `translateY(${interpolate(
                  pill2Pop,
                  [0, 1],
                  [22, 0]
                )}px) scale(${interpolate(pill2Pop, [0, 1], [0.92, 1])})`,
                opacity: interpolate(frame, [365, 378], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '20px 38px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(56, 189, 248, 0.16)',
                  border: '2px solid rgba(56, 189, 248, 0.75)',
                  boxShadow: '0 0 36px rgba(56, 189, 248, 0.25)',
                  color: '#f0f9ff',
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                <Zap size={30} color="#fbbf24" />
                <span>AI Executes Code Directly</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontFamily: "'JetBrains Mono', Consolas, monospace",
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#7dd3fc',
                }}
              >
                <FileCode2 size={20} />
                <span>webhook.js · handler.js · retry.test.js</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <ChunkedKaraoke phrases={V2_HOOK_PHRASES} defaultAccent={activeAccent} />
    </AbsoluteFill>
  );
};
