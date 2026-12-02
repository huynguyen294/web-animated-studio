import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  FilePlus2,
  Layers,
  MessageSquarePlus,
  RefreshCw,
  Server,
  Zap,
} from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import {
  SectionAudio,
  StandaloneBgm,
  useShort1Locale,
} from './locales/LocaleContext.jsx';

const ARCHITECTURE_PILLARS = [
  {
    id: 'skill',
    step: '01',
    title: 'AI Skill',
    subtitle: 'create-review-artifact',
    desc: 'Teaches agent review lifecycle & rules',
    color: '#fbbf24',
    enterFrame: 12,
    Icon: BookOpen,
  },
  {
    id: 'mcp',
    step: '02',
    title: 'MCP Server',
    subtitle: '10 Lifecycle Tools',
    desc: 'create · inspect · read · update · wait',
    color: '#38bdf8',
    enterFrame: 36,
    Icon: Server,
  },
  {
    id: 'infra',
    step: '03',
    title: 'IDE Review UI',
    subtitle: 'Schema v6 Engine',
    desc: 'Preview UI, comments & round tokens',
    color: '#34d399',
    enterFrame: 60,
    Icon: Layers,
  },
];

const PHASE_METADATA = [
  {
    step: '03 · ARCH',
    accent: '#38bdf8',
    line1: 'SKILL + MCP',
    line2: '+ IDE INFRASTRUCTURE',
  },
  {
    step: '03 · CAPABILITIES',
    accent: '#38bdf8',
    line1: 'WHAT THIS GIVES YOUR AI',
    line2: 'CREATE ARTIFACTS',
  },
  {
    step: '03 · CAPABILITIES',
    accent: '#38bdf8',
    line1: 'WHAT THIS GIVES YOUR AI',
    line2: 'AUTO-OPEN PREVIEW UI',
  },
  {
    step: '03 · CAPABILITIES',
    accent: '#fbbf24',
    line1: 'WHAT THIS GIVES YOUR AI',
    line2: 'INLINE COMMENTS',
  },
  {
    step: '03 · CAPABILITIES',
    accent: '#34d399',
    line1: 'WHAT THIS GIVES YOUR AI',
    line2: 'REFINE IN PLACE',
  },
];

const CORE_CAPABILITIES_META = [
  {
    num: '01',
    title: 'Create Artifact',
    desc: 'AI generates a structured plan, design, or spec outside the chat thread.',
    tag: 'create_artifact()',
    doneLabel: 'Created',
    accent: '#38bdf8',
    Icon: FilePlus2,
  },
  {
    num: '02',
    title: 'Auto-Open Preview UI',
    desc: 'Extension pops open rendered tables, Shiki code & Mermaid diagrams in VS Code.',
    tag: 'Dedicated Editor Tab',
    doneLabel: 'Rendered',
    accent: '#38bdf8',
    Icon: Eye,
  },
  {
    num: '03',
    title: 'Comment Inline',
    desc: 'Highlight any block, table row, or diagram to batch multiple comments.',
    tag: 'Multi-Block Review',
    doneLabel: 'Batched',
    accent: '#fbbf24',
    Icon: MessageSquarePlus,
  },
  {
    num: '04',
    title: 'Read & Refine In Place',
    desc: 'AI reads submitted comments, answers in chat & updates Round 1 → Round 2.',
    tag: 'wait + update_artifact()',
    doneLabel: 'Refined',
    accent: '#34d399',
    Icon: RefreshCw,
  },
];

const CapabilityMiniPreview = ({ cap, frame, isDone }) => {
  const local = Math.max(0, frame - cap.startFrame);
  const cardDuration = Math.max(60, cap.endFrame - cap.startFrame);
  const progress = local / cardDuration;

  if (cap.num === '01') {
    const step = progress > 0.5 ? 2 : progress > 0.24 ? 1 : 0;
    return (
      <div
        style={{
          marginTop: 6,
          padding: '8px 12px',
          borderRadius: 11,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(148, 163, 184, 0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 13,
          fontWeight: 700,
          fontFamily: "'JetBrains Mono', Consolas, monospace",
        }}
      >
        <span style={{ color: '#e2e8f0' }}>
          {step === 0
            ? 'plan · design · spec'
            : step === 1
            ? '→ writing artifact.md'
            : '✓ Saved outside chat'}
        </span>
        <span style={{ color: isDone ? '#34d399' : '#38bdf8' }}>
          {isDone ? '✓' : '●'}
        </span>
      </div>
    );
  }

  if (cap.num === '02') {
    return (
      <div
        style={{
          marginTop: 6,
          padding: '8px 12px',
          borderRadius: 11,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(148, 163, 184, 0.18)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: 12.5,
          fontWeight: 800,
        }}
      >
        {['Tables', 'Shiki Code', 'Mermaid'].map((chip, idx) => {
          const lit = progress >= 0.12 + idx * 0.2;
          return (
            <span
              key={chip}
              style={{
                padding: '3px 8px',
                borderRadius: 7,
                backgroundColor: lit
                  ? 'rgba(56, 189, 248, 0.18)'
                  : 'rgba(30, 41, 59, 0.65)',
                color: lit ? '#bae6fd' : '#64748b',
                border: lit
                  ? '1px solid rgba(56, 189, 248, 0.45)'
                  : '1px solid transparent',
              }}
            >
              {chip}
            </span>
          );
        })}
      </div>
    );
  }

  if (cap.num === '03') {
    const count =
      progress >= 0.62 ? 3 : progress >= 0.4 ? 2 : progress >= 0.18 ? 1 : 0;
    return (
      <div
        style={{
          marginTop: 6,
          padding: '8px 12px',
          borderRadius: 11,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(148, 163, 184, 0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 13,
          fontWeight: 800,
        }}
      >
        <span style={{ color: '#e2e8f0' }}>Select block → Add comment</span>
        <span
          style={{
            padding: '3px 10px',
            borderRadius: 8,
            backgroundColor: count > 0 ? '#fbbf24' : 'rgba(148, 163, 184, 0.14)',
            color: count > 0 ? '#0f172a' : '#cbd5e1',
          }}
        >
          Review ({count})
        </span>
      </div>
    );
  }

  const pct = interpolate(
    local,
    [Math.round(cardDuration * 0.16), Math.round(cardDuration * 0.82)],
    [0, 100],
    {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        marginTop: 6,
        padding: '8px 12px',
        borderRadius: 11,
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        border: '1px solid rgba(148, 163, 184, 0.18)',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12.5,
          fontWeight: 800,
          color: '#a7f3d0',
        }}
      >
        <span>
          {pct >= 99
            ? '✓ Round 2 Updated In Place'
            : 'Applying Round 1 feedback...'}
        </span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div
        style={{
          height: 5,
          borderRadius: 9999,
          backgroundColor: 'rgba(30, 41, 59, 0.9)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            borderRadius: 9999,
            background: 'linear-gradient(90deg, #10b981, #34d399)',
          }}
        />
      </div>
    </div>
  );
};

export const Section3UnderTheHood = ({ frameOffset = 0, lang }) => {
  const rawFrame = useCurrentFrame();
  const frame = rawFrame + frameOffset;
  const { fps } = useVideoConfig();
  const locale = useShort1Locale(lang);
  const phaseBoundaries = locale.timings.section3.phases;
  const PHASE1_START = phaseBoundaries[1];

  const timedPhases = PHASE_METADATA.map((phase, idx) => ({
    ...phase,
    start: phaseBoundaries[idx],
    end: phaseBoundaries[idx + 1],
  }));

  const coreCapabilities = CORE_CAPABILITIES_META.map((cap, idx) => ({
    ...cap,
    startFrame: phaseBoundaries[idx + 1],
    endFrame: phaseBoundaries[idx + 2],
  }));

  const currentPhase =
    timedPhases.find((p) => frame >= p.start && frame < p.end) ||
    timedPhases[timedPhases.length - 1];

  const headerLocalFrame = Math.max(0, frame - currentPhase.start);
  const headerEnter = spring({
    frame: headerLocalFrame,
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });
  const headerY = interpolate(headerEnter, [0, 1], [18, 0]);
  const headerBlur = interpolate(headerLocalFrame, [0, 10], [7, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headerOpacity = interpolate(headerLocalFrame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isPhase0 = frame < PHASE1_START;
  const connectorPulse = (frame * 0.032) % 1;

  // Karaoke captions
  const captions = locale.sections.section3.captions;
  const currentCaption =
    captions.find((c) => frame >= c.start && frame < c.end) ||
    captions[captions.length - 1];
  const words = currentCaption.text.split(' ');
  const duration = currentCaption.end - currentCaption.start;
  const elapsed = Math.max(0, frame - currentCaption.start);
  const wordProgress = Math.min(1, elapsed / (duration * 0.88));
  const activeWordCount = Math.max(1, Math.ceil(wordProgress * words.length));

  return (
    <AbsoluteFill>
      <StandaloneBgm lang={lang} frameOffset={frameOffset} />
      <SectionAudio
        audio={locale.sections.section3.audio}
        frameOffset={frameOffset}
      />
      <BackgroundCanvas frameOffset={185} />

      {/* Top Kinetic Header */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 0,
          right: 0,
          height: 340,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 48,
          paddingRight: 48,
          textAlign: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 20px',
            borderRadius: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(148, 163, 184, 0.24)',
            marginBottom: 20,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '9999px',
              backgroundColor: currentPhase.accent,
            }}
          />
          <span
            style={{
              color: '#cbd5e1',
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            VS CODE · AI ARTIFACTS
          </span>
          <span
            style={{
              color: currentPhase.accent,
              fontSize: 20,
              fontWeight: 800,
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            {currentPhase.step}
          </span>
        </div>

        <div
          style={{
            transform: `translateY(${headerY}px)`,
            filter: `blur(${headerBlur}px)`,
            opacity: headerOpacity,
          }}
        >
          <div
            style={{
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: currentPhase.accent,
              textShadow: `0 0 24px ${currentPhase.accent}28`,
              textTransform: 'uppercase',
            }}
          >
            {currentPhase.line1}
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#f8fafc',
              textTransform: 'uppercase',
              marginTop: 6,
            }}
          >
            {currentPhase.line2}
          </div>
        </div>
      </div>

      {/* Middle Visual Stage (Vertically Centered) */}
      <div
        style={{
          position: 'absolute',
          top: 385,
          left: 0,
          right: 0,
          height: 1140,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 52,
          paddingRight: 52,
        }}
      >
        {/* PART A: 3-Pillar Architecture Bridge */}
        <div
          style={{
            width: 976,
            padding: '18px 18px',
            borderRadius: 24,
            backgroundColor: isPhase0
              ? 'rgba(15, 20, 34, 0.82)'
              : 'rgba(13, 17, 29, 0.5)',
            border: isPhase0
              ? '1.5px solid rgba(56, 189, 248, 0.45)'
              : '1px solid rgba(148, 163, 184, 0.16)',
            boxShadow: isPhase0 ? '0 18px 46px rgba(0, 0, 0, 0.5)' : 'none',
            opacity: isPhase0 ? 1 : 0.72,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
              padding: '0 6px',
            }}
          >
            <span
              style={{
                fontSize: 14.5,
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: isPhase0 ? '#7dd3fc' : '#94a3b8',
              }}
            >
              EXTENSION INFRASTRUCTURE STACK
            </span>
            <span
              style={{
                fontSize: 13.5,
                fontWeight: 800,
                color: isPhase0 ? '#38bdf8' : '#34d399',
              }}
            >
              {isPhase0 ? '● INSTALLED BY EXTENSION' : '✓ READY'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'stretch',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            {ARCHITECTURE_PILLARS.map((pillar, idx) => {
              const pop = spring({
                frame: Math.max(0, frame - pillar.enterFrame),
                fps,
                config: { damping: 15, stiffness: 135, mass: 0.75 },
              });
              const op = interpolate(
                frame,
                [pillar.enterFrame, pillar.enterFrame + 12],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              const Icon = pillar.Icon;

              return (
                <React.Fragment key={pillar.id}>
                  <div
                    style={{
                      flex: 1,
                      padding: '16px 15px',
                      borderRadius: 16,
                      background:
                        'linear-gradient(180deg, rgba(24, 33, 54, 0.96) 0%, rgba(15, 22, 38, 0.95) 100%)',
                      border: isPhase0
                        ? `2px solid ${pillar.color}`
                        : `1.5px solid ${pillar.color}66`,
                      boxShadow: isPhase0
                        ? `0 16px 40px rgba(0, 0, 0, 0.5), 0 0 28px ${pillar.color}33`
                        : '0 10px 24px rgba(0, 0, 0, 0.35)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                      opacity: op,
                      transform: `translateY(${interpolate(
                        pop,
                        [0, 1],
                        [18, 0]
                      )}px) scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          backgroundColor: `${pillar.color}22`,
                          border: `1px solid ${pillar.color}66`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon size={19} color={pillar.color} />
                      </div>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', Consolas, monospace",
                          fontSize: 13.5,
                          fontWeight: 800,
                          color: pillar.color,
                          padding: '2px 8px',
                          borderRadius: 9999,
                          backgroundColor: `${pillar.color}1e`,
                        }}
                      >
                        {pillar.step}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 900,
                        color: '#ffffff',
                        lineHeight: 1.15,
                        marginTop: 2,
                      }}
                    >
                      {pillar.title}
                    </div>

                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', Consolas, monospace",
                        fontSize: 13,
                        fontWeight: 700,
                        color: pillar.color,
                      }}
                    >
                      {pillar.subtitle}
                    </div>

                    <div
                      style={{
                        fontSize: 14.5,
                        fontWeight: 600,
                        color: '#cbd5e1',
                        lineHeight: 1.35,
                      }}
                    >
                      {pillar.desc}
                    </div>
                  </div>

                  {idx < ARCHITECTURE_PILLARS.length - 1 && (
                    <div
                      style={{
                        width: 24,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        opacity: op,
                      }}
                    >
                      <svg
                        width="24"
                        height="20"
                        style={{ overflow: 'visible' }}
                      >
                        <line
                          x1="0"
                          y1="10"
                          x2="24"
                          y2="10"
                          stroke="rgba(148, 163, 184, 0.45)"
                          strokeWidth="2.5"
                          strokeDasharray="5 4"
                          strokeDashoffset={-frame * 2}
                        />
                        <circle
                          cx={connectorPulse * 24}
                          cy="10"
                          r="3.5"
                          fill="#38bdf8"
                        />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Vertical Bridge from Architecture Stack -> 4 Capabilities */}
        <div
          style={{
            width: 976,
            height: 74,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: interpolate(
              frame,
              [PHASE1_START - 15, PHASE1_START + 5],
              [0.25, 1],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }
            ),
          }}
        >
          <svg
            width="976"
            height="74"
            style={{ position: 'absolute', inset: 0 }}
          >
            <line
              x1="488"
              y1="0"
              x2="488"
              y2="74"
              stroke="rgba(148, 163, 184, 0.4)"
              strokeWidth="2.5"
              strokeDasharray="7 6"
              strokeDashoffset={-frame * 2.2}
            />
            {frame >= PHASE1_START - 10 && (
              <circle
                cx="488"
                cy={connectorPulse * 74}
                r="5"
                fill={currentPhase.accent}
              />
            )}
          </svg>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 18px',
              borderRadius: 9999,
              backgroundColor: 'rgba(13, 17, 29, 0.96)',
              border: '1px solid rgba(148, 163, 184, 0.28)',
              color: '#e2e8f0',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            <Zap size={14} color={currentPhase.accent} />
            <span>WHAT THIS GIVES YOUR AI</span>
          </div>
        </div>

        {/* PART B: 4 Core Capabilities (2x2 Spotlight Grid) */}
        <div
          style={{
            width: 976,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 18,
            }}
          >
            {coreCapabilities.map((cap) => {
              const hasEntered = frame >= cap.startFrame;
              const isActive =
                frame >= cap.startFrame && frame < cap.endFrame;
              const isDone = frame >= cap.endFrame;

              const pop = spring({
                frame: Math.max(0, frame - cap.startFrame),
                fps,
                config: { damping: 15, stiffness: 135, mass: 0.75 },
              });

              const Icon = cap.Icon;

              if (!hasEntered) {
                return (
                  <div
                    key={cap.num}
                    style={{
                      height: 242,
                      padding: '22px 24px',
                      borderRadius: 20,
                      backgroundColor: 'rgba(13, 17, 29, 0.34)',
                      border: '1px dashed rgba(148, 163, 184, 0.18)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 10,
                      opacity: 0.4,
                    }}
                  >
                    <Icon size={24} color="#64748b" />
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#64748b',
                      }}
                    >
                      {cap.title}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={cap.num}
                  style={{
                    height: 242,
                    padding: '20px 22px',
                    borderRadius: 20,
                    backgroundColor: isActive
                      ? 'rgba(15, 21, 36, 0.96)'
                      : 'rgba(13, 17, 29, 0.82)',
                    border: isActive
                      ? `2px solid ${cap.accent}`
                      : '1px solid rgba(148, 163, 184, 0.18)',
                    boxShadow: isActive
                      ? `0 18px 46px rgba(0, 0, 0, 0.55), 0 0 26px ${cap.accent}22`
                      : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: isDone ? 0.72 : 1,
                    transform: `scale(${
                      isActive
                        ? interpolate(pop, [0, 1], [0.94, 1.02])
                        : 1
                    })`,
                    zIndex: isActive ? 10 : 2,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 11,
                          backgroundColor: isActive
                            ? `${cap.accent}1a`
                            : 'rgba(148, 163, 184, 0.08)',
                          border: isActive
                            ? `1px solid ${cap.accent}55`
                            : '1px solid rgba(148, 163, 184, 0.16)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon
                          size={20}
                          color={isActive ? cap.accent : '#94a3b8'}
                        />
                      </div>

                      {isDone ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            fontSize: 13,
                            fontWeight: 800,
                            color: '#34d399',
                            padding: '4px 10px',
                            borderRadius: 9999,
                            backgroundColor: 'rgba(16, 185, 129, 0.12)',
                            border: '1px solid rgba(52, 211, 153, 0.3)',
                          }}
                        >
                          <CheckCircle2 size={13} />
                          <span>{cap.doneLabel}</span>
                        </span>
                      ) : (
                        <span
                          style={{
                            fontFamily: "'JetBrains Mono', Consolas, monospace",
                            fontSize: 12.5,
                            fontWeight: 800,
                            color: cap.accent,
                            padding: '4px 10px',
                            borderRadius: 8,
                            backgroundColor: `${cap.accent}14`,
                            border: `1px solid ${cap.accent}35`,
                          }}
                        >
                          {cap.tag}
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: 23,
                        fontWeight: 900,
                        color: isActive ? '#ffffff' : '#e2e8f0',
                        lineHeight: 1.15,
                      }}
                    >
                      {cap.title}
                    </div>

                    <div
                      style={{
                        fontSize: 15.5,
                        fontWeight: 600,
                        color: '#cbd5e1',
                        lineHeight: 1.38,
                        marginTop: 6,
                      }}
                    >
                      {cap.desc}
                    </div>
                  </div>

                  <CapabilityMiniPreview
                    cap={cap}
                    frame={frame}
                    isDone={isDone}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Karaoke Captions */}
      <div
        style={{
          position: 'absolute',
          bottom: 115,
          left: 54,
          right: 54,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            maxWidth: 940,
            padding: '20px 30px',
            borderRadius: 22,
            backgroundColor: 'rgba(10, 12, 22, 0.8)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(148, 163, 184, 0.16)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 31,
              lineHeight: 1.38,
              fontWeight: 800,
              letterSpacing: '-0.01em',
            }}
          >
            {words.map((word, idx) => {
              const isActive = idx < activeWordCount;
              const isCurrent = idx === activeWordCount - 1;
              return (
                <span
                  key={`${currentCaption.start}-${idx}`}
                  style={{
                    color: isCurrent
                      ? currentCaption.accent
                      : isActive
                      ? '#ffffff'
                      : 'rgba(203, 213, 225, 0.42)',
                    marginRight: idx === words.length - 1 ? 0 : 9,
                    display: 'inline-block',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
