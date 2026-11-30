import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BookOpen, Check, Layers, Server } from 'lucide-react';
import { ChunkedKaraoke, InlineTitle, MinimalBackdrop } from './shared.jsx';

const PILL_STACK = [
  {
    title: 'Built-In AI Skill',
    sub: 'Teaches the review workflow',
    color: '#fbbf24',
    enterFrame: 12,
    Icon: BookOpen,
  },
  {
    title: 'Local MCP Server',
    sub: '10 artifact lifecycle tools',
    color: '#38bdf8',
    enterFrame: 48,
    Icon: Server,
  },
  {
    title: 'IDE Preview UI',
    sub: 'Rendered inside VS Code',
    color: '#ec4899',
    enterFrame: 84,
    Icon: Layers,
  },
];

const CAPABILITY_STEPS = [
  {
    num: '1',
    title: 'Create Artifact',
    sub: 'Plans, designs & specs outside chat',
    color: '#fbbf24',
    start: 160,
    end: 255,
  },
  {
    num: '2',
    title: 'Auto-Open Preview',
    sub: 'Tables, Shiki code & Mermaid UI',
    color: '#38bdf8',
    start: 255,
    end: 350,
  },
  {
    num: '3',
    title: 'Comment Inline',
    sub: 'Highlight blocks & batch feedback',
    color: '#ec4899',
    start: 350,
    end: 445,
  },
  {
    num: '4',
    title: 'Refine In Place',
    sub: 'AI updates Round 1 → Round 2',
    color: '#34d399',
    start: 445,
    end: 540,
  },
];

const V2_SEC3_PHRASES = [
  {
    start: 0,
    end: 150,
    accent: '#fbbf24',
    text: 'Under the hood, it adds a built-in AI Skill, a local MCP Server, and IDE preview UI.',
  },
  {
    start: 150,
    end: 255,
    accent: '#fbbf24',
    text: 'First, your AI creates plans or specs as artifacts outside chat.',
  },
  {
    start: 255,
    end: 350,
    accent: '#38bdf8',
    text: 'Second, it auto-opens a clean preview with tables, code, and Mermaid diagrams.',
  },
  {
    start: 350,
    end: 445,
    accent: '#ec4899',
    text: 'Third, you highlight exact sections and batch multiple inline comments.',
  },
  {
    start: 445,
    end: 540,
    accent: '#34d399',
    text: 'Fourth, the AI reads your feedback and updates the document in place.',
  },
];

export const Section3UnderTheHoodV2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isScreen3A = frame < 150;
  const activeCap =
    CAPABILITY_STEPS.find((s) => frame >= s.start && frame < s.end) ||
    CAPABILITY_STEPS[CAPABILITY_STEPS.length - 1];
  const activeAccent = isScreen3A ? '#fbbf24' : activeCap.color;

  return (
    <AbsoluteFill>
      <MinimalBackdrop
        slideLabel="03 / 08"
        totalFrames={540}
        accent={activeAccent}
      />

      {/* Centered Content Zone */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          bottom: 390,
          left: 84,
          right: 84,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* SCREEN 3A: 3 Stacked Pills (Capybara 00:38 style) */}
        {isScreen3A && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <InlineTitle
              whiteText="Built-In"
              accentText="Architecture"
              accent="#fbbf24"
              enterFrame={0}
            />

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 34,
                width: '100%',
              }}
            >
              {PILL_STACK.map((item) => {
                const pop = spring({
                  frame: Math.max(0, frame - item.enterFrame),
                  fps,
                  config: { damping: 14, stiffness: 140, mass: 0.7 },
                });
                const op = interpolate(
                  frame,
                  [item.enterFrame, item.enterFrame + 12],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                );
                const Icon = item.Icon;

                return (
                  <div
                    key={item.title}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                      opacity: op,
                      transform: `translateY(${interpolate(
                        pop,
                        [0, 1],
                        [22, 0]
                      )}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '18px 38px',
                        borderRadius: 9999,
                        backgroundColor: `${item.color}1a`,
                        border: `2px solid ${item.color}88`,
                        boxShadow: `0 0 36px ${item.color}28`,
                        color: '#ffffff',
                        fontSize: 32,
                        fontWeight: 900,
                      }}
                    >
                      <Icon size={28} color={item.color} />
                      <span>{item.title}</span>
                    </div>
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 600,
                        color: '#94a3b8',
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SCREEN 3B: Vertical 4-Step Timeline (Capybara 01:17 style) */}
        {!isScreen3A && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <InlineTitle
              whiteText="Core"
              accentText="Capabilities"
              accent={activeAccent}
              enterFrame={150}
            />

            <div
              style={{
                width: 780,
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: 44,
                paddingLeft: 20,
              }}
            >
              {/* Vertical dotted spine connecting the 4 nodes */}
              <div
                style={{
                  position: 'absolute',
                  left: 55,
                  top: 36,
                  bottom: 36,
                  width: 3,
                  backgroundImage:
                    'linear-gradient(to bottom, rgba(168, 85, 247, 0.55) 50%, transparent 50%)',
                  backgroundSize: '3px 16px',
                  opacity: interpolate(frame, [155, 175], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              />

              {CAPABILITY_STEPS.map((step) => {
                const hasEntered = frame >= step.start;
                const isActive = frame >= step.start && frame < step.end;
                const isDone = frame >= step.end;

                const pop = spring({
                  frame: Math.max(0, frame - step.start),
                  fps,
                  config: { damping: 14, stiffness: 140, mass: 0.75 },
                });

                const op = hasEntered
                  ? interpolate(frame, [step.start, step.start + 14], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })
                  : 0.16;

                return (
                  <div
                    key={step.num}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 30,
                      opacity: isDone ? 0.72 : op,
                      transform: hasEntered
                        ? `translateX(${interpolate(
                            pop,
                            [0, 1],
                            [22, 0]
                          )}px)`
                        : 'translateX(0px)',
                      position: 'relative',
                      zIndex: 2,
                    }}
                  >
                    {/* Gradient Circle Node */}
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: '9999px',
                        background: hasEntered
                          ? `linear-gradient(135deg, ${step.color}, #a855f7)`
                          : 'rgba(30, 41, 59, 0.6)',
                        border: isActive
                          ? '3px solid #ffffff'
                          : '1.5px solid rgba(255, 255, 255, 0.18)',
                        boxShadow: isActive
                          ? `0 0 36px ${step.color}88`
                          : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transform: isActive ? 'scale(1.08)' : 'scale(1)',
                      }}
                    >
                      {isDone ? (
                        <Check size={32} color="#ffffff" strokeWidth={3} />
                      ) : (
                        <span
                          style={{
                            fontSize: 28,
                            fontWeight: 900,
                            color: '#ffffff',
                          }}
                        >
                          {step.num}
                        </span>
                      )}
                    </div>

                    {/* Step Text (Clean, zero card border clutter) */}
                    <div>
                      <div
                        style={{
                          fontSize: 34,
                          fontWeight: 900,
                          color: isActive ? '#ffffff' : '#e2e8f0',
                          lineHeight: 1.15,
                        }}
                      >
                        {step.title}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 600,
                          color: isActive ? step.color : '#94a3b8',
                          marginTop: 6,
                        }}
                      >
                        {step.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <ChunkedKaraoke phrases={V2_SEC3_PHRASES} defaultAccent={activeAccent} />
    </AbsoluteFill>
  );
};
