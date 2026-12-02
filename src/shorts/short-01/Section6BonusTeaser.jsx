import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Archive,
  ArrowRight,
  BellRing,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  FolderKanban,
  Layers,
  Link2,
  MessageSquare,
  Sparkles,
  Square,
  Zap,
} from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import { KaraokeCaptions } from '../../components/legacy/KaraokeCaptions.jsx';
import {
  SectionAudio,
  StandaloneBgm,
  useShort1Locale,
} from './locales/LocaleContext.jsx';

const HEADER_METADATA = [
  {
    step: '06 · NEXT LEVEL 1/3',
    accent: '#38bdf8',
    line1: 'BEYOND ONE ARTIFACT',
    line2: 'MULTI-DOC · MULTI-AI',
    pillLabel: '01 Beyond 1 Doc',
  },
  {
    step: '06 · NEXT LEVEL 2/3',
    accent: '#a78bfa',
    line1: 'WORK SESSIONS',
    line2: 'ACROSS CHATS & AI AGENTS',
    pillLabel: '02 Work Sessions',
  },
  {
    step: '06 · NEXT LEVEL 3/3',
    accent: '#34d399',
    line1: 'MULTI-AGENT LOOPS',
    line2: 'CODEX ↔ CLAUDE · WAITING ROOM',
    pillLabel: '03 Multi-Agent',
  },
];

const clamp01 = (v) => Math.max(0, Math.min(1, v));

const SCALE_UP_BRANCHES = [
  {
    key: 'docs',
    tag: 'MULTI-DOC',
    title: 'Multiple Documents',
    desc: 'Plans, specs & review rounds across one feature',
    chips: ['Architecture', 'API Spec v2', 'Test Plan'],
    accent: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.45)',
    badgeText: '#bae6fd',
    Icon: FileText,
    endX: 156,
    path: 'M 488 0 C 488 38, 156 38, 156 76',
    startP: 0.24,
  },
  {
    key: 'chats',
    tag: 'MULTI-CHAT',
    title: 'Multiple Chats',
    desc: 'Fresh threads opened for design, build & debug',
    chips: ['Design Chat', 'Impl Thread', 'Debug Thread'],
    accent: '#a78bfa',
    bg: 'rgba(167, 139, 250, 0.12)',
    border: 'rgba(167, 139, 250, 0.45)',
    badgeText: '#ddd6fe',
    Icon: MessageSquare,
    endX: 488,
    path: 'M 488 0 L 488 76',
    startP: 0.42,
  },
  {
    key: 'agents',
    tag: 'MULTI-AGENT',
    title: 'Multiple AI Agents',
    desc: 'Different AI clients working on the same codebase',
    chips: ['Codex', 'Claude', 'Gemini'],
    accent: '#34d399',
    bg: 'rgba(52, 211, 153, 0.12)',
    border: 'rgba(52, 211, 153, 0.45)',
    badgeText: '#a7f3d0',
    Icon: Zap,
    endX: 820,
    path: 'M 488 0 C 488 38, 820 38, 820 76',
    startP: 0.58,
  },
];

const cubicPoint = (t, x0, x3) => {
  const u = 1 - t;
  // Control points: (x0, 38) and (x3, 38), y0 = 0, y3 = 76
  const x =
    u * u * u * x0 +
    3 * u * u * t * x0 +
    3 * u * t * t * x3 +
    t * t * t * x3;
  const y = 3 * u * u * t * 38 + 3 * u * t * t * 38 + t * t * t * 76;
  return { x, y };
};

const ScaleUpQuestionBeat = ({ frame, fps, start, end }) => {
  const duration = Math.max(1, end - start);
  const local = Math.max(0, frame - start);
  const p = clamp01(local / duration);

  const rootSpring = spring({
    frame: local,
    fps,
    config: { damping: 15, stiffness: 150, mass: 0.72 },
  });

  const calloutProgress = interpolate(p, [0.7, 0.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Top Compact Single Artifact Card */}
      <div
        style={{
          width: 520,
          padding: '20px 26px',
          borderRadius: 20,
          background:
            'linear-gradient(180deg, rgba(19, 27, 46, 0.96) 0%, rgba(12, 17, 30, 0.96) 100%)',
          border: '1.5px solid rgba(56, 189, 248, 0.52)',
          boxShadow:
            '0 18px 46px rgba(0, 0, 0, 0.55), 0 0 28px rgba(56, 189, 248, 0.16)',
          transform: `translateY(${interpolate(rootSpring, [0, 1], [16, 0])}px) scale(${interpolate(
            rootSpring,
            [0, 1],
            [0.94, 1]
          )})`,
          opacity: clamp01(rootSpring * 1.15),
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <FileText size={17} color="#38bdf8" />
            <span
              style={{
                fontSize: 13.5,
                fontWeight: 900,
                letterSpacing: '0.1em',
                color: '#7dd3fc',
              }}
            >
              SINGLE ARTIFACT
            </span>
          </div>
          <span
            style={{
              padding: '3px 10px',
              borderRadius: 9999,
              backgroundColor: 'rgba(56, 189, 248, 0.16)',
              border: '1px solid rgba(56, 189, 248, 0.42)',
              color: '#bae6fd',
              fontSize: 12.5,
              fontWeight: 800,
            }}
          >
            Round 2
          </span>
        </div>

        <div
          style={{
            fontSize: 24,
            fontWeight: 900,
            color: '#f8fafc',
            letterSpacing: '-0.015em',
          }}
        >
          Webhook Retry Plan
        </div>
        <div
          style={{
            marginTop: 5,
            fontSize: 14.5,
            fontWeight: 600,
            color: '#94a3b8',
            fontFamily: "'JetBrains Mono', Consolas, monospace",
          }}
        >
          1 doc · 1 chat thread · 1 AI agent
        </div>
      </div>

      {/* Animated SVG 3-Branch Fan-Out */}
      <svg
        width="976"
        height="76"
        viewBox="0 0 976 76"
        style={{ width: '100%', height: 76, overflow: 'visible' }}
      >
        {SCALE_UP_BRANCHES.map((branch) => {
          const lineStart = Math.max(0.08, branch.startP - 0.1);
          const lineP = interpolate(p, [lineStart, branch.startP + 0.04], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const dotPt = cubicPoint(lineP, 488, branch.endX);
          return (
            <g key={branch.key}>
              <path
                d={branch.path}
                fill="none"
                stroke={branch.accent}
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeOpacity={0.28 + 0.62 * lineP}
              />
              {lineP > 0.03 && (
                <circle
                  cx={dotPt.x}
                  cy={dotPt.y}
                  r={5.5}
                  fill={branch.accent}
                  opacity={lineP < 0.98 ? 1 : 0.75}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* 3-Column Scale-Up Cards */}
      <div
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
        }}
      >
        {SCALE_UP_BRANCHES.map((branch) => {
          const cardOpacity = interpolate(
            p,
            [branch.startP, branch.startP + 0.1],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const Icon = branch.Icon;
          return (
            <div
              key={branch.key}
              style={{
                padding: '22px 20px',
                borderRadius: 22,
                background:
                  'linear-gradient(180deg, rgba(17, 24, 42, 0.95) 0%, rgba(11, 15, 28, 0.96) 100%)',
                border: `1.5px solid ${branch.border}`,
                boxShadow: `0 18px 42px rgba(0, 0, 0, 0.5), 0 0 24px ${branch.bg}`,
                opacity: cardOpacity,
                transform: `translateY(${interpolate(cardOpacity, [0, 1], [18, 0])}px) scale(${interpolate(
                  cardOpacity,
                  [0, 1],
                  [0.95, 1]
                )})`,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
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
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: branch.bg,
                    border: `1px solid ${branch.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={22} color={branch.accent} />
                </div>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 9999,
                    backgroundColor: branch.bg,
                    color: branch.badgeText,
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: '0.07em',
                  }}
                >
                  {branch.tag}
                </span>
              </div>

              <div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: '#f8fafc',
                    lineHeight: 1.2,
                  }}
                >
                  {branch.title}
                </div>
                <div
                  style={{
                    marginTop: 7,
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#94a3b8',
                    lineHeight: 1.4,
                  }}
                >
                  {branch.desc}
                </div>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {branch.chips.map((chip) => (
                  <div
                    key={chip}
                    style={{
                      padding: '9px 12px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(15, 23, 42, 0.85)',
                      border: `1px solid ${branch.border}`,
                      color: '#e2e8f0',
                      fontSize: 14.5,
                      fontWeight: 700,
                      fontFamily: "'JetBrains Mono', Consolas, monospace",
                    }}
                  >
                    {chip}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Question Callout */}
      <div
        style={{
          marginTop: 24,
          width: '100%',
          padding: '18px 26px',
          borderRadius: 18,
          backgroundColor: 'rgba(15, 22, 38, 0.92)',
          border: '1.5px solid rgba(56, 189, 248, 0.5)',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          opacity: calloutProgress,
          transform: `translateY(${interpolate(calloutProgress, [0, 1], [12, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: '9999px',
            backgroundColor: 'rgba(56, 189, 248, 0.2)',
            border: '1.5px solid #38bdf8',
            color: '#7dd3fc',
            fontSize: 19,
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          ?
        </div>
        <span
          style={{
            fontSize: 22,
            fontWeight: 900,
            color: '#f8fafc',
            letterSpacing: '-0.01em',
          }}
        >
          How do you keep all of them in sync?
        </span>
      </div>
    </div>
  );
};

const MultiAgentHandoffBeat = ({ frame, fps, start, end }) => {
  const duration = Math.max(1, end - start);
  const local = Math.max(0, frame - start);
  const p = clamp01(local / duration);

  const stageSpring = spring({
    frame: local,
    fps,
    config: { damping: 15, stiffness: 138, mass: 0.76 },
  });

  const isWorkFinished = p >= 0.34;
  const isSubmitting = p >= 0.38 && p < 0.52;
  const isWaking = p >= 0.48 && p < 0.66;
  const isDelivered = p >= 0.66;

  const finishPacketY = interpolate(p, [0.38, 0.52], [4, 78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wakePacketY = interpolate(p, [0.52, 0.68], [80, 8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const calloutStart = Math.round(duration * 0.64);
  const calloutSpring = spring({
    frame: Math.max(0, local - calloutStart),
    fps,
    config: { damping: 15, stiffness: 145, mass: 0.75 },
  });
  const calloutOpacity = interpolate(p, [0.64, 0.76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        transform: `translateY(${interpolate(stageSpring, [0, 1], [18, 0])}px)`,
      }}
    >
      {/* Top Row: Author Agent (Codex) & Reviewer Agent (Claude) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
        }}
      >
        {/* Left Card: AUTHOR AGENT (Codex) */}
        <div
          style={{
            padding: '22px 24px',
            borderRadius: 22,
            background:
              'linear-gradient(180deg, rgba(20, 29, 48, 0.95) 0%, rgba(13, 18, 32, 0.95) 100%)',
            border: isWorkFinished
              ? '1.5px solid rgba(56, 189, 248, 0.72)'
              : '1.5px solid rgba(56, 189, 248, 0.45)',
            boxShadow: isWorkFinished
              ? '0 18px 44px rgba(0, 0, 0, 0.55), 0 0 28px rgba(56, 189, 248, 0.14)'
              : '0 18px 44px rgba(0, 0, 0, 0.52)',
          }}
        >
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 900,
              letterSpacing: '0.09em',
              color: '#7dd3fc',
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            AUTHOR AGENT
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 900,
              color: '#ffffff',
              marginTop: 5,
              lineHeight: 1.1,
            }}
          >
            Codex
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: '#94a3b8',
              marginTop: 4,
            }}
          >
            Plan &amp; Implementation
          </div>
          <div
            style={{
              marginTop: 14,
              padding: '9px 14px',
              borderRadius: 12,
              backgroundColor: isWorkFinished
                ? 'rgba(56, 189, 248, 0.16)'
                : 'rgba(56, 189, 248, 0.1)',
              border: isWorkFinished
                ? '1px solid rgba(56, 189, 248, 0.48)'
                : '1px solid rgba(56, 189, 248, 0.3)',
              color: '#bae6fd',
              fontSize: 14.5,
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <span>
              {isWorkFinished ? '✓ Work Finished' : 'Building feature...'}
            </span>
          </div>
        </div>

        {/* Right Card: REVIEWER AGENT (Claude) */}
        <div
          style={{
            padding: '22px 24px',
            borderRadius: 22,
            background:
              'linear-gradient(180deg, rgba(24, 29, 46, 0.95) 0%, rgba(14, 18, 30, 0.95) 100%)',
            border: isDelivered
              ? '2px solid rgba(52, 211, 153, 0.78)'
              : '1.5px solid rgba(251, 191, 36, 0.52)',
            boxShadow: isDelivered
              ? '0 18px 44px rgba(0, 0, 0, 0.58), 0 0 32px rgba(52, 211, 153, 0.24)'
              : '0 18px 44px rgba(0, 0, 0, 0.52), 0 0 28px rgba(251, 191, 36, 0.12)',
          }}
        >
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 900,
              letterSpacing: '0.09em',
              color: isDelivered ? '#6ee7b7' : '#fde68a',
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            REVIEWER AGENT
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 900,
              color: '#ffffff',
              marginTop: 5,
              lineHeight: 1.1,
            }}
          >
            Claude
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: '#94a3b8',
              marginTop: 4,
            }}
          >
            Independent Critique
          </div>
          <div
            style={{
              marginTop: 14,
              padding: '9px 14px',
              borderRadius: 12,
              backgroundColor: isDelivered
                ? 'rgba(16, 185, 129, 0.18)'
                : 'rgba(251, 191, 36, 0.12)',
              border: isDelivered
                ? '1px solid rgba(52, 211, 153, 0.52)'
                : '1px solid rgba(251, 191, 36, 0.36)',
              color: isDelivered ? '#6ee7b7' : '#fde68a',
              fontSize: 14.5,
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            {isDelivered ? (
              <>
                <Zap size={15} color="#34d399" />
                <span>Woke up to review!</span>
              </>
            ) : (
              <span>Standing by in Waiting room...</span>
            )}
          </div>
        </div>
      </div>

      {/* Center Animated SVG Routing Bridges: Codex -> Waiting room -> Claude */}
      <div
        style={{
          width: '100%',
          height: 86,
          position: 'relative',
        }}
      >
        <svg width="976" height="86" style={{ position: 'absolute', inset: 0 }}>
          {/* Left Bridge: Codex finishes -> Waiting room (x=239, downward) */}
          <path
            d="M 239 2 L 239 76"
            stroke={isWorkFinished ? '#38bdf8' : 'rgba(148, 163, 184, 0.4)'}
            strokeWidth="3.2"
            strokeDasharray="6 5"
            strokeDashoffset={-frame * 2.4}
            fill="none"
          />
          <polygon
            points="239,84 231,72 247,72"
            fill={isWorkFinished ? '#38bdf8' : 'rgba(148, 163, 184, 0.55)'}
          />
          {p >= 0.38 && p <= 0.52 && (
            <circle cx="239" cy={finishPacketY} r="7.5" fill="#38bdf8" />
          )}

          {/* Right Bridge: Waiting room -> Wakes Claude (x=737, upward) */}
          <path
            d="M 737 84 L 737 10"
            stroke={isDelivered || isWaking ? '#34d399' : 'rgba(148, 163, 184, 0.4)'}
            strokeWidth="3.2"
            strokeDasharray="6 5"
            strokeDashoffset={-frame * 2.4}
            fill="none"
          />
          <polygon
            points="737,2 729,14 745,14"
            fill={isDelivered || isWaking ? '#34d399' : 'rgba(148, 163, 184, 0.55)'}
          />
          {p >= 0.52 && p <= 0.68 && (
            <circle cx="737" cy={wakePacketY} r="7.5" fill="#34d399" />
          )}
        </svg>

        <div
          style={{
            position: 'absolute',
            left: 239,
            top: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '5px 14px',
            borderRadius: 9999,
            backgroundColor: 'rgba(10, 14, 26, 0.96)',
            border: isSubmitting || isWorkFinished
              ? '1px solid rgba(56, 189, 248, 0.55)'
              : '1px solid rgba(148, 163, 184, 0.3)',
            color: isWorkFinished ? '#bae6fd' : '#94a3b8',
            fontSize: 13.5,
            fontWeight: 800,
            whiteSpace: 'nowrap',
          }}
        >
          Work Finished
        </div>

        <div
          style={{
            position: 'absolute',
            left: 737,
            top: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '5px 14px',
            borderRadius: 9999,
            backgroundColor: 'rgba(10, 14, 26, 0.96)',
            border: isDelivered || isWaking
              ? '1px solid rgba(52, 211, 153, 0.55)'
              : '1px solid rgba(148, 163, 184, 0.3)',
            color: isDelivered || isWaking ? '#6ee7b7' : '#94a3b8',
            fontSize: 13.5,
            fontWeight: 800,
            whiteSpace: 'nowrap',
          }}
        >
          {isDelivered ? '⚡ Woke Claude' : 'Wake Signal'}
        </div>
      </div>

      {/* Dedicated Central Card: WAITING ROOM (1) Hub */}
      <div
        style={{
          padding: '20px 24px',
          borderRadius: 22,
          background:
            'linear-gradient(180deg, rgba(18, 25, 44, 0.96) 0%, rgba(11, 16, 29, 0.96) 100%)',
          border: isDelivered
            ? '2px solid rgba(52, 211, 153, 0.68)'
            : isWaking
            ? '2px solid rgba(56, 189, 248, 0.68)'
            : '2px solid rgba(251, 191, 36, 0.58)',
          boxShadow: isDelivered
            ? '0 22px 54px rgba(0, 0, 0, 0.6), 0 0 36px rgba(52, 211, 153, 0.22)'
            : isWaking
            ? '0 22px 54px rgba(0, 0, 0, 0.6), 0 0 36px rgba(56, 189, 248, 0.22)'
            : '0 22px 54px rgba(0, 0, 0, 0.58), 0 0 28px rgba(251, 191, 36, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Waiting Room Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                backgroundColor: isDelivered
                  ? 'rgba(16, 185, 129, 0.18)'
                  : isWaking
                  ? 'rgba(56, 189, 248, 0.18)'
                  : 'rgba(251, 191, 36, 0.18)',
                border: isDelivered
                  ? '1px solid rgba(52, 211, 153, 0.55)'
                  : isWaking
                  ? '1px solid rgba(56, 189, 248, 0.55)'
                  : '1px solid rgba(251, 191, 36, 0.55)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <BellRing
                size={19}
                color={isDelivered ? '#34d399' : isWaking ? '#38bdf8' : '#fbbf24'}
              />
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: '#ffffff',
              }}
            >
              Waiting room (1)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 9999,
                backgroundColor: isDelivered
                  ? 'rgba(16, 185, 129, 0.18)'
                  : isWaking
                  ? 'rgba(56, 189, 248, 0.18)'
                  : 'rgba(251, 191, 36, 0.16)',
                border: isDelivered
                  ? '1px solid rgba(52, 211, 153, 0.55)'
                  : isWaking
                  ? '1px solid rgba(56, 189, 248, 0.55)'
                  : '1px solid rgba(251, 191, 36, 0.52)',
                color: isDelivered
                  ? '#6ee7b7'
                  : isWaking
                  ? '#7dd3fc'
                  : '#fde68a',
                fontSize: 14.5,
                fontWeight: 800,
              }}
            >
              {isDelivered
                ? '✓ Handoff Delivered'
                : isWaking
                ? 'Waking Claude...'
                : 'Standby'}
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 12px',
                borderRadius: 9999,
                backgroundColor: 'rgba(148, 163, 184, 0.12)',
                border: '1px solid rgba(148, 163, 184, 0.32)',
                color: '#e2e8f0',
                fontSize: 13.5,
                fontWeight: 800,
              }}
            >
              <Square size={11} />
              <span>Stop</span>
            </div>
          </div>
        </div>

        {/* Standby Slot Row inside Waiting Room */}
        <div
          style={{
            padding: '14px 18px',
            borderRadius: 14,
            backgroundColor: 'rgba(9, 13, 24, 0.85)',
            border: isDelivered
              ? '1px solid rgba(52, 211, 153, 0.42)'
              : '1px solid rgba(148, 163, 184, 0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 900,
                color: '#f8fafc',
              }}
            >
              Claude (Reviewer)
            </div>
            <div
              style={{
                fontSize: 14.5,
                fontWeight: 600,
                color: '#94a3b8',
                marginTop: 2,
              }}
            >
              Waiting to review Codex&apos;s implementation
            </div>
          </div>

          <div
            style={{
              padding: '6px 13px',
              borderRadius: 9999,
              backgroundColor: isDelivered
                ? 'rgba(16, 185, 129, 0.18)'
                : 'rgba(251, 191, 36, 0.14)',
              border: isDelivered
                ? '1px solid rgba(52, 211, 153, 0.5)'
                : '1px solid rgba(251, 191, 36, 0.4)',
              color: isDelivered ? '#6ee7b7' : '#fde68a',
              fontSize: 14,
              fontWeight: 800,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {isDelivered ? '⚡ Woken by Codex' : '● Standby'}
          </div>
        </div>
      </div>

      {/* Bottom Value Callout Card */}
      <div
        style={{
          marginTop: 18,
          padding: '16px 24px',
          borderRadius: 18,
          backgroundColor: 'rgba(13, 18, 32, 0.92)',
          border: '1.5px solid rgba(52, 211, 153, 0.42)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.48)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          opacity: calloutOpacity,
          transform: `translateY(${interpolate(calloutSpring, [0, 1], [14, 0])}px)`,
        }}
      >
        <BookOpen size={20} color="#34d399" style={{ flexShrink: 0 }} />
        <span
          style={{
            fontSize: 17.5,
            fontWeight: 800,
            color: '#f8fafc',
          }}
        >
          Zero copy-paste{' '}
          <span style={{ color: '#64748b', margin: '0 6px' }}>·</span>{' '}
          <span style={{ color: '#6ee7b7' }}>
            Stop anytime · You stay in control
          </span>
        </span>
      </div>
    </div>
  );
};

const CONNECTED_CLIENTS = [
  {
    key: 'fresh-chat',
    name: 'Fresh Chat',
    subtitle: 'New chat window',
    accent: '#38bdf8',
    border: 'rgba(56, 189, 248, 0.45)',
    bg: 'rgba(56, 189, 248, 0.14)',
  },
  {
    key: 'codex',
    name: 'Codex',
    subtitle: 'MCP · Workspace',
    accent: '#a78bfa',
    border: 'rgba(167, 139, 250, 0.45)',
    bg: 'rgba(167, 139, 250, 0.14)',
  },
  {
    key: 'claude',
    name: 'Claude',
    subtitle: 'MCP · Agent client',
    accent: '#34d399',
    border: 'rgba(52, 211, 153, 0.45)',
    bg: 'rgba(52, 211, 153, 0.14)',
  },
];

const WorkSessionsBeat = ({ fps, frame, start, end }) => {
  const duration = Math.max(1, end - start);
  const local = Math.max(0, frame - start);
  const p = clamp01(local / duration);

  const shellSpring = spring({
    frame: local,
    fps,
    config: { damping: 15, stiffness: 138, mass: 0.76 },
  });

  const working1Opacity = interpolate(p, [0.04, 0.11], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const working2Opacity = interpolate(p, [0.1, 0.17], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const instrOpacity = interpolate(p, [0.16, 0.23], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const refsOpacity = interpolate(p, [0.21, 0.28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const archivedOpacity = interpolate(p, [0.26, 0.33], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const previewActive = p >= 0.32;
  const previewBadgeOpacity = interpolate(p, [0.32, 0.38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const previewPulse =
    p >= 0.33 && p <= 0.39
      ? 1 + 0.03 * Math.sin(((local - duration * 0.33) / fps) * Math.PI * 10)
      : 1;

  const connectActive = p >= 0.54;
  const connectPulse =
    connectActive && p <= 0.67
      ? 1 + 0.045 * Math.sin(((local - duration * 0.54) / fps) * Math.PI * 5)
      : 1;
  const connectRippleProgress = interpolate(p, [0.55, 0.67], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const copiedToastOpacity = interpolate(p, [0.56, 0.64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const connOpacities = [
    interpolate(p, [0.6, 0.67], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    interpolate(p, [0.68, 0.75], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    interpolate(p, [0.76, 0.83], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  ];

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {/* Two-Column Work Session Manager Card */}
      <div
        style={{
          borderRadius: 24,
          background:
            'linear-gradient(180deg, rgba(19, 24, 42, 0.96) 0%, rgba(12, 16, 28, 0.96) 100%)',
          border: '1.5px solid rgba(167, 139, 250, 0.54)',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.6), 0 0 36px rgba(167, 139, 250, 0.16)',
          overflow: 'hidden',
          transform: `translateY(${interpolate(shellSpring, [0, 1], [20, 0])}px) scale(${interpolate(
            shellSpring,
            [0, 1],
            [0.97, 1]
          )})`,
        }}
      >
        {/* Window Header Bar */}
        <div
          style={{
            padding: '18px 24px',
            backgroundColor: 'rgba(15, 20, 36, 0.95)',
            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 11,
                backgroundColor: 'rgba(167, 139, 250, 0.18)',
                border: '1px solid rgba(167, 139, 250, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FolderKanban size={21} color="#a78bfa" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    fontSize: 20.5,
                    fontWeight: 900,
                    color: '#f8fafc',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Auth Token Refresh
                </span>
                <span
                  style={{
                    padding: '3px 10px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(167, 139, 250, 0.18)',
                    border: '1px solid rgba(167, 139, 250, 0.4)',
                    color: '#ddd6fe',
                    fontSize: 12.5,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Feature
                </span>
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: '#94a3b8',
                  fontFamily: "'JetBrains Mono', Consolas, monospace",
                  marginTop: 2,
                }}
              >
                Shared workspace · Across chats &amp; AI clients
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            {copiedToastOpacity > 0.05 && (
              <div
                style={{
                  padding: '6px 11px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(16, 185, 129, 0.18)',
                  border: '1px solid rgba(52, 211, 153, 0.5)',
                  color: '#6ee7b7',
                  fontSize: 13,
                  fontWeight: 800,
                  whiteSpace: 'nowrap',
                  opacity: copiedToastOpacity,
                }}
              >
                ✓ Full context ready
              </div>
            )}
            <div style={{ position: 'relative', display: 'inline-flex' }}>
              {p >= 0.55 && p <= 0.67 && (
                <div
                  style={{
                    position: 'absolute',
                    inset: -5,
                    borderRadius: 15,
                    border: '2px solid rgba(167, 139, 250, 0.75)',
                    transform: `scale(${1 + 0.22 * connectRippleProgress})`,
                    opacity: 1 - connectRippleProgress,
                    pointerEvents: 'none',
                  }}
                />
              )}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '9px 16px',
                  borderRadius: 11,
                  backgroundColor: connectActive
                    ? '#a78bfa'
                    : 'rgba(167, 139, 250, 0.2)',
                  border: '1.5px solid #a78bfa',
                  color: connectActive ? '#090d1a' : '#ede9fe',
                  fontSize: 16,
                  fontWeight: 900,
                  whiteSpace: 'nowrap',
                  transform: `scale(${connectPulse})`,
                  boxShadow: connectActive
                    ? '0 0 24px rgba(167, 139, 250, 0.48)'
                    : 'none',
                }}
              >
                <Link2 size={16} />
                <span>Connect</span>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Body */}
        <div
          style={{
            padding: '20px 22px',
            display: 'grid',
            gridTemplateColumns: '1.08fr 0.92fr',
            gap: 16,
          }}
        >
          {/* Left Column: WORKING */}
          <div
            style={{
              padding: '16px',
              borderRadius: 18,
              backgroundColor: 'rgba(9, 13, 24, 0.72)',
              border: '1px solid rgba(56, 189, 248, 0.28)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '9999px',
                    backgroundColor: '#38bdf8',
                  }}
                />
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    letterSpacing: '0.09em',
                    color: '#7dd3fc',
                  }}
                >
                  WORKING (2)
                </span>
              </div>
              <span
                style={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: '#64748b',
                }}
              >
                Active drafts
              </span>
            </div>

            {/* Working Card 1 */}
            <div
              style={{
                padding: '15px 16px',
                borderRadius: 14,
                backgroundColor: previewActive
                  ? 'rgba(24, 38, 64, 0.96)'
                  : 'rgba(20, 29, 48, 0.9)',
                border: previewActive
                  ? '1.5px solid rgba(56, 189, 248, 0.85)'
                  : '1.5px solid rgba(56, 189, 248, 0.45)',
                boxShadow: previewActive
                  ? '0 0 26px rgba(56, 189, 248, 0.24)'
                  : 'none',
                opacity: working1Opacity,
                transform: `translateY(${interpolate(working1Opacity, [0, 1], [10, 0])}px) scale(${previewPulse})`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <span
                  style={{ fontSize: 18.5, fontWeight: 800, color: '#f8fafc' }}
                >
                  Phase 2 Impl Plan
                </span>
                <span
                  style={{
                    padding: '2px 9px',
                    borderRadius: 6,
                    backgroundColor: 'rgba(56, 189, 248, 0.16)',
                    color: '#7dd3fc',
                    fontSize: 12.5,
                    fontWeight: 800,
                  }}
                >
                  Round 2
                </span>
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#94a3b8',
                  lineHeight: 1.38,
                }}
              >
                Rotation queue &amp; race guard
              </div>
              <div
                style={{
                  marginTop: 10,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    padding: '3px 9px',
                    borderRadius: 6,
                    backgroundColor: 'rgba(148, 163, 184, 0.12)',
                    color: '#cbd5e1',
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  Plan
                </span>
                {previewBadgeOpacity > 0.02 && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '4px 10px',
                      borderRadius: 7,
                      backgroundColor: 'rgba(56, 189, 248, 0.18)',
                      border: '1px solid rgba(56, 189, 248, 0.55)',
                      color: '#bae6fd',
                      fontSize: 12,
                      fontWeight: 800,
                      opacity: previewBadgeOpacity,
                    }}
                  >
                    <Eye size={13} color="#38bdf8" />
                    <span>✓ 1-Click Preview UI · Tables · Code · Mermaid</span>
                  </span>
                )}
              </div>
            </div>

            {/* Working Card 2 */}
            <div
              style={{
                padding: '15px 16px',
                borderRadius: 14,
                backgroundColor: 'rgba(20, 29, 48, 0.82)',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                opacity: working2Opacity,
                transform: `translateY(${interpolate(working2Opacity, [0, 1], [10, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <span
                  style={{ fontSize: 18.5, fontWeight: 800, color: '#f8fafc' }}
                >
                  Token Refresh API
                </span>
                <span
                  style={{
                    padding: '2px 9px',
                    borderRadius: 6,
                    backgroundColor: 'rgba(251, 191, 36, 0.16)',
                    color: '#fde68a',
                    fontSize: 12.5,
                    fontWeight: 800,
                  }}
                >
                  In review
                </span>
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#94a3b8',
                  lineHeight: 1.38,
                }}
              >
                POST /auth/refresh payload schema
              </div>
              <div
                style={{
                  marginTop: 10,
                  display: 'inline-block',
                  padding: '3px 9px',
                  borderRadius: 6,
                  backgroundColor: 'rgba(148, 163, 184, 0.12)',
                  color: '#cbd5e1',
                  fontSize: 12.5,
                  fontWeight: 700,
                }}
              >
                Design
              </div>
            </div>
          </div>

          {/* Right Column: INSTRUCTIONS + REFERENCES + ARCHIVED */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* INSTRUCTIONS */}
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 16,
                backgroundColor: 'rgba(9, 13, 24, 0.78)',
                border: '1px solid rgba(251, 191, 36, 0.44)',
                opacity: instrOpacity,
                transform: `translateX(${interpolate(instrOpacity, [0, 1], [12, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  marginBottom: 7,
                }}
              >
                <BookOpen size={15} color="#fbbf24" />
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 900,
                    letterSpacing: '0.09em',
                    color: '#fde68a',
                  }}
                >
                  SHARED INSTRUCTIONS
                </span>
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: '#e2e8f0',
                  fontFamily: "'JetBrains Mono', Consolas, monospace",
                  lineHeight: 1.45,
                }}
              >
                Read References → Plan → Wait for Proceed
              </div>
            </div>

            {/* REFERENCES */}
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 16,
                backgroundColor: 'rgba(9, 13, 24, 0.78)',
                border: '1px solid rgba(167, 139, 250, 0.44)',
                opacity: refsOpacity,
                transform: `translateX(${interpolate(refsOpacity, [0, 1], [12, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  marginBottom: 8,
                }}
              >
                <Layers size={15} color="#a78bfa" />
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 900,
                    letterSpacing: '0.09em',
                    color: '#ddd6fe',
                  }}
                >
                  REFERENCES (2)
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {['Architecture Blueprint', 'API Spec v2'].map((doc) => (
                  <div
                    key={doc}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 9,
                      backgroundColor: 'rgba(167, 139, 250, 0.12)',
                      border: '1px solid rgba(167, 139, 250, 0.28)',
                      color: '#ede9fe',
                      fontSize: 14.5,
                      fontWeight: 700,
                    }}
                  >
                    {doc}
                  </div>
                ))}
              </div>
            </div>

            {/* ARCHIVED */}
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 16,
                backgroundColor: 'rgba(9, 13, 24, 0.72)',
                border: '1px solid rgba(148, 163, 184, 0.26)',
                opacity: archivedOpacity,
                transform: `translateX(${interpolate(archivedOpacity, [0, 1], [12, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  marginBottom: 8,
                }}
              >
                <Archive size={15} color="#94a3b8" />
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 900,
                    letterSpacing: '0.09em',
                    color: '#94a3b8',
                  }}
                >
                  ARCHIVED (1)
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: 9,
                  backgroundColor: 'rgba(30, 41, 59, 0.55)',
                  color: '#cbd5e1',
                  fontSize: 14.5,
                  fontWeight: 700,
                }}
              >
                <span>Phase 1 Plan</span>
                <span style={{ color: '#34d399', fontWeight: 800 }}>
                  ✓ Done
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connected Clients 3-Column Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 14,
        }}
      >
        {CONNECTED_CLIENTS.map((client, idx) => {
          const itemOpacity = connOpacities[idx];
          return (
            <div
              key={client.key}
              style={{
                padding: '14px 16px',
                borderRadius: 16,
                backgroundColor: 'rgba(14, 20, 36, 0.92)',
                border: `1.5px solid ${client.border}`,
                boxShadow: `0 10px 28px rgba(0, 0, 0, 0.42), 0 0 18px ${client.bg}`,
                opacity: itemOpacity,
                transform: `translateY(${interpolate(itemOpacity, [0, 1], [12, 0])}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: 17.5,
                    fontWeight: 900,
                    color: '#f8fafc',
                  }}
                >
                  {client.name}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#94a3b8',
                  }}
                >
                  {client.subtitle}
                </span>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 10px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(52, 211, 153, 0.45)',
                  color: '#6ee7b7',
                  fontSize: 12.5,
                  fontWeight: 800,
                  alignSelf: 'flex-start',
                }}
              >
                <CheckCircle2 size={13} color="#34d399" />
                <span>✓ Connected · Full Context</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Section6BonusTeaser = ({ frameOffset = 0, lang }) => {
  const rawFrame = useCurrentFrame();
  const frame = rawFrame + frameOffset;
  const { fps } = useVideoConfig();
  const locale = useShort1Locale(lang);

  const beats = locale.timings.section6?.beats || [0, 180, 555, 860];
  const timedBeats = HEADER_METADATA.map((meta, idx) => ({
    ...meta,
    index: idx,
    start: beats[idx],
    end: beats[idx + 1],
  }));

  const currentBeat =
    timedBeats.find((b) => frame >= b.start && frame < b.end) ||
    timedBeats[timedBeats.length - 1];

  const headerLocalFrame = Math.max(0, frame - currentBeat.start);
  const headerEnter = spring({
    frame: headerLocalFrame,
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });
  const headerY = interpolate(headerEnter, [0, 1], [18, 0]);
  const headerBlur = interpolate(headerLocalFrame, [0, 9], [6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headerOpacity = interpolate(headerLocalFrame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeFrames = 10;
  const beatOpacity = (idx) => {
    const { start, end } = timedBeats[idx];
    if (idx === 0) {
      return interpolate(frame, [end - fadeFrames, end], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    if (idx === timedBeats.length - 1) {
      return interpolate(frame, [start - fadeFrames, start], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return interpolate(
      frame,
      [start - fadeFrames, start, end - fadeFrames, end],
      [0, 1, 1, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  };

  const op0 = beatOpacity(0);
  const op1 = beatOpacity(1);
  const op2 = beatOpacity(2);

  return (
    <AbsoluteFill
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <StandaloneBgm lang={lang} frameOffset={frameOffset} />
      <SectionAudio
        audio={locale.sections.section6.audio}
        frameOffset={frameOffset}
      />
      <BackgroundCanvas frameOffset={210} />

      {/* Top Kinetic Header */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 0,
          right: 0,
          height: 345,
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
            marginBottom: 22,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '9999px',
              backgroundColor: currentBeat.accent,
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
              color: currentBeat.accent,
              fontSize: 20,
              fontWeight: 800,
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            {currentBeat.step}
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
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: currentBeat.accent,
              textShadow: `0 0 24px ${currentBeat.accent}28`,
              textTransform: 'uppercase',
            }}
          >
            {currentBeat.line1}
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#f8fafc',
              marginTop: 8,
            }}
          >
            {currentBeat.line2}
          </div>
        </div>
      </div>

      {/* Middle Visual Stage */}
      <div
        style={{
          position: 'absolute',
          top: 385,
          left: 0,
          right: 0,
          height: 1140,
          paddingLeft: 52,
          paddingRight: 52,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Compact 3-Pill Teaser Progress Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            marginTop: 12,
            marginBottom: 20,
            zIndex: 10,
          }}
        >
          {timedBeats.map((b) => {
            const isActive = b.index === currentBeat.index;
            const isDone = frame >= b.end;
            return (
              <div
                key={b.step}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '9px 18px',
                  borderRadius: 9999,
                  backgroundColor: isActive
                    ? `${b.accent}22`
                    : isDone
                    ? 'rgba(16, 185, 129, 0.12)'
                    : 'rgba(15, 23, 42, 0.72)',
                  border: isActive
                    ? `1.5px solid ${b.accent}`
                    : isDone
                    ? '1px solid rgba(52, 211, 153, 0.45)'
                    : '1px solid rgba(148, 163, 184, 0.22)',
                  color: isActive
                    ? '#ffffff'
                    : isDone
                    ? '#6ee7b7'
                    : '#94a3b8',
                  fontSize: 16,
                  fontWeight: 800,
                  boxShadow: isActive ? `0 0 22px ${b.accent}28` : 'none',
                }}
              >
                {isDone && <CheckCircle2 size={15} color="#34d399" />}
                <span>{b.pillLabel}</span>
              </div>
            );
          })}
        </div>

        {/* Beat Stage Container */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            flex: 1,
          }}
        >
          {op0 > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                opacity: op0,
                transform: `scale(${interpolate(op0, [0, 1], [0.97, 1])})`,
              }}
            >
              <ScaleUpQuestionBeat
                frame={frame}
                fps={fps}
                start={timedBeats[0].start}
                end={timedBeats[0].end}
              />
            </div>
          )}

          {op1 > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                opacity: op1,
                transform: `scale(${interpolate(op1, [0, 1], [0.97, 1])})`,
              }}
            >
              <WorkSessionsBeat
                frame={frame}
                fps={fps}
                start={timedBeats[1].start}
                end={timedBeats[1].end}
              />
            </div>
          )}

          {op2 > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                opacity: op2,
                transform: `scale(${interpolate(op2, [0, 1], [0.97, 1])})`,
              }}
            >
              <MultiAgentHandoffBeat
                frame={frame}
                fps={fps}
                start={timedBeats[2].start}
                end={timedBeats[2].end}
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Karaoke Captions */}
      <KaraokeCaptions
        frameOffset={frameOffset}
        phrases={locale.sections.section6.captions}
      />
    </AbsoluteFill>
  );
};
