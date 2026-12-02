import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import {
  SectionAudio,
  StandaloneBgm,
  useShort1Locale,
} from './locales/LocaleContext.jsx';

const SUPPORTED_CLIENTS = [
  {
    id: 'cursor',
    name: 'Cursor',
    role: 'AI Code Editor',
    color: '#38bdf8',
    mark: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z"
          stroke="#38bdf8"
          strokeWidth="2"
          fill="rgba(56, 189, 248, 0.14)"
        />
        <path d="M12 6.5L17 12L12 17.5L7 12L12 6.5Z" fill="#38bdf8" />
      </svg>
    ),
  },
  {
    id: 'claude',
    name: 'Claude Code',
    role: 'Anthropic CLI & IDE Agent',
    color: '#f59e0b',
    mark: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2V22M3.5 7L20.5 17M20.5 7L3.5 17"
          stroke="#f59e0b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="3" fill="#fbbf24" />
      </svg>
    ),
  },
  {
    id: 'codex',
    name: 'Codex',
    role: 'OpenAI Coding Agent',
    color: '#34d399',
    mark: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="#34d399"
          strokeWidth="2"
          fill="rgba(52, 211, 153, 0.12)"
        />
        <path
          d="M8.5 9.5L11.5 12L8.5 14.5M12.5 14.5H16"
          stroke="#34d399"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    role: 'VS Code Agent Mode',
    color: '#a78bfa',
    mark: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="6"
          width="18"
          height="12"
          rx="6"
          stroke="#a78bfa"
          strokeWidth="2"
          fill="rgba(167, 139, 250, 0.14)"
        />
        <circle cx="9.2" cy="12" r="1.8" fill="#e9d5ff" />
        <circle cx="14.8" cy="12" r="1.8" fill="#e9d5ff" />
      </svg>
    ),
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    role: 'Agentic IDE',
    color: '#2dd4bf',
    mark: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 16C7 9 11 9 14 14C16 17 18.5 16 20 8"
          stroke="#2dd4bf"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M4 11C7 5 11 5 14 9"
          stroke="#5eead4"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'cline',
    name: 'Cline',
    role: 'Autonomous Coding Agent',
    color: '#fb7185',
    mark: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="4"
          stroke="#fb7185"
          strokeWidth="2"
          fill="rgba(251, 113, 133, 0.12)"
        />
        <path
          d="M9 9L12 12L9 15M13 15H16"
          stroke="#fda4af"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    role: 'Agentic AI IDE',
    color: '#fbbf24',
    mark: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3L19 19L12 15.5L5 19L12 3Z"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="rgba(251, 191, 36, 0.16)"
        />
      </svg>
    ),
  },
];

const ClientCard = ({ client, enterFrame, frame, fps, wide = false }) => {
  const pop = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });

  const opacity = interpolate(frame, [enterFrame, enterFrame + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(pop, [0, 1], [20, 0]);
  const mcpCheckOpacity = interpolate(
    frame,
    [enterFrame + 10, enterFrame + 22],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        width: wide ? 540 : '100%',
        padding: '17px 20px',
        borderRadius: 18,
        backgroundColor: 'rgba(13, 17, 29, 0.88)',
        border: '1px solid rgba(148, 163, 184, 0.2)',
        boxShadow: '0 14px 34px rgba(0, 0, 0, 0.42)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
        opacity,
        transform: `translateY(${translateY}px) scale(${interpolate(
          pop,
          [0, 1],
          [0.95, 1]
        )})`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 13,
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(148, 163, 184, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {client.mark}
        </div>
        <div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#f8fafc',
              lineHeight: 1.15,
            }}
          >
            {client.name}
          </div>
          <div
            style={{
              fontSize: 14.5,
              fontWeight: 600,
              color: '#94a3b8',
              marginTop: 3,
            }}
          >
            {client.role}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          padding: '5px 10px',
          borderRadius: 9999,
          backgroundColor: 'rgba(52, 211, 153, 0.1)',
          border: '1px solid rgba(52, 211, 153, 0.28)',
          color: '#6ee7b7',
          fontSize: 12.5,
          fontWeight: 700,
          opacity: mcpCheckOpacity,
          flexShrink: 0,
        }}
      >
        <CheckCircle2 size={13} />
        <span>MCP + Skill</span>
      </div>
    </div>
  );
};

export const Section2ExtensionReveal = ({ lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const locale = useShort1Locale(lang);
  const {
    phase2Start,
    counterRange,
    connectorStart,
    connectorEnd,
    clientEnterFrames,
  } = locale.timings.section2;

  const isPhase2 = frame >= phase2Start;
  const headerAccent = '#38bdf8';
  const headerLocalFrame = isPhase2 ? frame - phase2Start : frame;

  const headerEnter = spring({
    frame: Math.max(0, headerLocalFrame),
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

  // Hero extension card entrance
  const heroEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 125, mass: 0.8 },
  });
  const heroBlur = interpolate(frame, [6, 18], [9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animated Open VSX download counter
  const downloadCount = Math.round(
    interpolate(frame, counterRange, [0, 8000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const formattedDownloads =
    downloadCount >= 8000 ? '8,000+' : downloadCount.toLocaleString('en-US');

  // Hub connector pulse
  const connectorProgress = interpolate(
    frame,
    [connectorStart, connectorEnd],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const pulsePos = ((frame - connectorStart) * 0.03) % 1;

  // Karaoke captions
  const captions = locale.sections.section2.captions;
  const phrase =
    captions.find((p) => frame >= p.start && frame < p.end) ||
    captions[captions.length - 1];
  const words = phrase.text.split(' ');
  const elapsed = Math.max(0, frame - phrase.start);
  const wordProgress = Math.min(1, elapsed / ((phrase.end - phrase.start) * 0.88));
  const activeWordCount = Math.max(1, Math.ceil(wordProgress * words.length));

  return (
    <AbsoluteFill>
      <StandaloneBgm lang={lang} />
      <SectionAudio audio={locale.sections.section2.audio} />
      <BackgroundCanvas frameOffset={100} />

      {/* Top Kinetic Header */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 0,
          right: 0,
          height: 360,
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
              backgroundColor: headerAccent,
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
              color: headerAccent,
              fontSize: 20,
              fontWeight: 800,
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            02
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
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: headerAccent,
              textShadow: '0 0 24px rgba(56, 189, 248, 0.25)',
              textTransform: 'uppercase',
            }}
          >
            {isPhase2 ? '7 AI CLIENTS' : 'HOW I SET IT UP'}
          </div>
          <div
            style={{
              fontSize: 62,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#f8fafc',
              textTransform: 'uppercase',
              marginTop: 6,
            }}
          >
            {isPhase2 ? 'SUPPORTED OUT OF THE BOX' : 'ONE EXTENSION'}
          </div>
        </div>
      </div>

      {/* Middle Visual Stage (Vertically Centered) */}
      <div
        style={{
          position: 'absolute',
          top: 405,
          left: 0,
          right: 0,
          height: 1120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 64,
          paddingRight: 64,
        }}
      >
        {/* Hero Extension Card */}
        <div
          style={{
            width: 952,
            padding: '28px 32px',
            borderRadius: 26,
            backgroundColor: 'rgba(13, 17, 29, 0.92)',
            border: '1.5px solid rgba(56, 189, 248, 0.45)',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6)',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            transform: `scale(${interpolate(heroEnter, [0, 1], [0.94, 1])})`,
            filter: `blur(${heroBlur}px)`,
            opacity: interpolate(frame, [6, 16], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              width: 136,
              height: 136,
              borderRadius: 28,
              padding: 3,
              backgroundColor: 'rgba(56, 189, 248, 0.35)',
              boxShadow: '0 12px 32px rgba(56, 189, 248, 0.2)',
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile('ai-artifacts-icon.png')}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 25,
                objectFit: 'cover',
              }}
            />
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '5px 12px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(56, 189, 248, 0.12)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  color: '#7dd3fc',
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                }}
              >
                <Sparkles size={14} color="#38bdf8" />
                <span>VS CODE EXTENSION · v2.1.0</span>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '5px 14px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(245, 158, 11, 0.14)',
                  border: '1px solid rgba(251, 191, 36, 0.55)',
                  color: '#fde68a',
                  fontSize: 14.5,
                  fontWeight: 900,
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3V15M12 15L7 10M12 15L17 10M4 19H20"
                    stroke="#fbbf24"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{formattedDownloads} Downloads on Open VSX</span>
              </div>
            </div>

            <div
              style={{
                fontSize: 50,
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
              }}
            >
              AI Artifacts
            </div>

            <div
              style={{
                fontSize: 21,
                fontWeight: 600,
                color: '#cbd5e1',
                marginTop: 6,
                lineHeight: 1.35,
              }}
            >
              Interactive Review & Multi-Agent Work Sessions
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 10,
                marginTop: 14,
              }}
            >
              {[
                'huynguyen294.ai-artifacts',
                'VS Code Marketplace',
                'Open VSX',
              ].map((tag, idx) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    padding: '5px 12px',
                    borderRadius: 8,
                    backgroundColor: 'rgba(30, 41, 59, 0.72)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    color: '#cbd5e1',
                    fontFamily:
                      idx === 0
                        ? "'JetBrains Mono', Consolas, monospace"
                        : 'inherit',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Animated SVG Hub Connectors */}
        <div
          style={{
            width: 952,
            height: 108,
            position: 'relative',
            opacity: connectorProgress,
          }}
        >
          <svg width="952" height="108" style={{ display: 'block' }}>
            <path
              d="M 476 0 L 476 46 C 476 64, 238 54, 238 108"
              fill="none"
              stroke="rgba(148, 163, 184, 0.4)"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              strokeDashoffset={-frame * 2.4}
            />
            <path
              d="M 476 0 L 476 46 C 476 64, 714 54, 714 108"
              fill="none"
              stroke="rgba(148, 163, 184, 0.4)"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              strokeDashoffset={-frame * 2.4}
            />
            <line
              x1="476"
              y1="0"
              x2="476"
              y2="108"
              stroke="rgba(56, 189, 248, 0.45)"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              strokeDashoffset={-frame * 2.4}
            />
            {frame >= connectorStart && (
              <>
                <circle
                  cx={interpolate(pulsePos, [0, 1], [476, 238])}
                  cy={interpolate(pulsePos, [0, 1], [8, 104])}
                  r="5"
                  fill="#38bdf8"
                />
                <circle
                  cx={interpolate(pulsePos, [0, 1], [476, 714])}
                  cy={interpolate(pulsePos, [0, 1], [8, 104])}
                  r="5"
                  fill="#38bdf8"
                />
                <circle
                  cx="476"
                  cy={interpolate(pulsePos, [0, 1], [8, 104])}
                  r="5"
                  fill="#38bdf8"
                />
              </>
            )}
          </svg>

          <div
            style={{
              position: 'absolute',
              top: 26,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 16px',
              borderRadius: 9999,
              backgroundColor: 'rgba(13, 17, 29, 0.96)',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              color: '#e2e8f0',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.05em',
            }}
          >
            <Layers size={15} color="#38bdf8" />
            <span>CONNECTS TO ALL 7 AI CLIENTS</span>
          </div>
        </div>

        {/* 7 Supported AI Clients Grid (3 rows of 2 + 1 centered) */}
        <div
          style={{
            width: 952,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
          }}
        >
          {SUPPORTED_CLIENTS.slice(0, 6).map((client, idx) => (
            <ClientCard
              key={client.id}
              client={client}
              enterFrame={clientEnterFrames[idx]}
              frame={frame}
              fps={fps}
            />
          ))}
        </div>

        <div
          style={{
            width: 952,
            display: 'flex',
            justifyContent: 'center',
            marginTop: 18,
          }}
        >
          <ClientCard
            client={SUPPORTED_CLIENTS[6]}
            enterFrame={clientEnterFrames[6]}
            frame={frame}
            fps={fps}
            wide
          />
        </div>
      </div>

      {/* Bottom Karaoke Captions */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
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
              fontSize: 34,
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
                  key={`${phrase.start}-${idx}`}
                  style={{
                    color: isCurrent
                      ? phrase.accent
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
