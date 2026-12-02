import React, { createContext, useContext } from 'react';
import {
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Bell, Check, Maximize2, Pause, Subtitles, VolumeX } from 'lucide-react';
import {
  VT3_ASSETS,
  VT3_AUDIO_SPEED,
  VT3_SFX_VOLUMES,
  VT3_TIMINGS,
} from './vt3Data.js';

export const VT3_FONT_FAMILY =
  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

export const VT3_SURFACE = {
  canvas: '#111319',
  elevated: '#141720',
  chrome: '#181b25',
  border: 'rgba(255, 255, 255, 0.09)',
  borderStrong: 'rgba(255, 255, 255, 0.14)',
  gridStroke: 'rgba(148, 163, 184, 0.16)',
  gridDot: 'rgba(148, 163, 184, 0.3)',
  shadowLg:
    '22px 32px 56px rgba(0, 0, 0, 0.9), 6px 12px 22px rgba(0, 0, 0, 0.74), inset 1.5px 2px 0 rgba(255, 255, 255, 0.12), inset -1.5px -2px 0 rgba(0, 0, 0, 0.65)',
  shadowMd:
    '14px 22px 42px rgba(0, 0, 0, 0.84), 4px 8px 16px rgba(0, 0, 0, 0.68), inset 1px 1.5px 0 rgba(255, 255, 255, 0.1), inset -1px -1.5px 0 rgba(0, 0, 0, 0.6)',
};

const VT3AudioContext = createContext({ hasMasterAudio: false });

export const VT3MasterAudioProvider = ({ totalFrames, children }) => {
  const lead = VT3_TIMINGS.audioTrimStartFrames;
  return (
    <VT3AudioContext.Provider value={{ hasMasterAudio: true }}>
      <Audio
        src={staticFile(VT3_ASSETS.fullAudio)}
        playbackRate={VT3_AUDIO_SPEED}
        trimBefore={lead}
        trimAfter={lead + Math.round(totalFrames * VT3_AUDIO_SPEED)}
      />
      {children}
    </VT3AudioContext.Provider>
  );
};

export const VT3StandaloneSectionAudio = ({ from, durationInFrames }) => {
  const { hasMasterAudio } = useContext(VT3AudioContext);
  if (hasMasterAudio) {
    return null;
  }
  const lead = VT3_TIMINGS.audioTrimStartFrames;
  return (
    <Audio
      src={staticFile(VT3_ASSETS.fullAudio)}
      playbackRate={VT3_AUDIO_SPEED}
      trimBefore={lead + Math.round(from * VT3_AUDIO_SPEED)}
      trimAfter={lead + Math.round((from + durationInFrames) * VT3_AUDIO_SPEED)}
    />
  );
};

export const VT3SfxPop = ({ from, volume = VT3_SFX_VOLUMES.pop }) => (
  <Sequence from={from} durationInFrames={18} layout="none">
    <Audio src={staticFile(VT3_ASSETS.sfxPop)} volume={volume} />
  </Sequence>
);

export const VT3SfxWhoosh = ({ from, volume = VT3_SFX_VOLUMES.whoosh }) => (
  <Sequence from={from} durationInFrames={36} layout="none">
    <Audio src={staticFile(VT3_ASSETS.sfxWhoosh)} volume={volume} />
  </Sequence>
);

/**
 * Pure flat Dark Mode canvas (zero gradient, zero ambient glow) with
 * subtle disabled-gray dashed grid lines and intersection dots.
 */
export const VT3FlatGridBackground = () => {
  const cell = 112;
  const cols = 10;
  const rows = 14;
  const gridWidth = cols * cell;
  const gridHeight = rows * cell;
  const offsetX = (1080 - gridWidth) / 2;
  const offsetY = 170;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: VT3_SURFACE.canvas,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          maskImage:
            'radial-gradient(ellipse 72% 58% at 50% 47%, black 32%, transparent 94%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 58% at 50% 47%, black 32%, transparent 94%)',
        }}
      >
        {Array.from({ length: rows + 1 }).map((_, r) => {
          const y = offsetY + r * cell;
          return (
            <line
              key={`h-${r}`}
              x1={offsetX}
              y1={y}
              x2={offsetX + gridWidth}
              y2={y}
              stroke={VT3_SURFACE.gridStroke}
              strokeWidth="1.5"
              strokeDasharray="5 7"
            />
          );
        })}

        {Array.from({ length: cols + 1 }).map((_, c) => {
          const x = offsetX + c * cell;
          return (
            <line
              key={`v-${c}`}
              x1={x}
              y1={offsetY}
              x2={x}
              y2={offsetY + gridHeight}
              stroke={VT3_SURFACE.gridStroke}
              strokeWidth="1.5"
              strokeDasharray="5 7"
            />
          );
        })}

        {Array.from({ length: rows + 1 }).map((_, r) =>
          Array.from({ length: cols + 1 }).map((__, c) => (
            <circle
              key={`d-${r}-${c}`}
              cx={offsetX + c * cell}
              cy={offsetY + r * cell}
              r="3.2"
              fill={VT3_SURFACE.gridDot}
            />
          ))
        )}
      </svg>
    </div>
  );
};

export const CodexLogo = ({ size = 44, color = '#38bdf8' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 6L38.7 14.5V31.5L24 40L9.3 31.5V14.5L24 6Z"
      stroke={color}
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M17.5 19.5L13 24L17.5 28.5M30.5 19.5L35 24L30.5 28.5M26.2 16.5L21.8 31.5"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CursorLogo = ({ size = 44, color = '#f8fafc' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 5L41 15V33L24 43L7 33V15L24 5Z"
      fill="rgba(248, 250, 252, 0.06)"
      stroke={color}
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <path
      d="M24 5V24L41 15M24 24L7 15M24 24V43"
      stroke={color}
      strokeWidth="2.4"
      strokeLinejoin="round"
      opacity="0.5"
    />
    <path d="M24 12L35 27L25.5 26.2L22 35L24 12Z" fill={color} />
  </svg>
);

export const ClaudeLogo = ({ size = 44, color = '#D97757' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = i * 30;
      return (
        <rect
          key={angle}
          x="22"
          y="5.5"
          width="4"
          height="13.5"
          rx="2"
          fill={color}
          transform={`rotate(${angle} 24 24)`}
        />
      );
    })}
    <circle cx="24" cy="24" r="5" fill={color} />
  </svg>
);

export const AntigravityLogo = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="agGrad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="52%" stopColor="#a78bfa" />
        <stop offset="100%" stopColor="#34d399" />
      </linearGradient>
    </defs>
    <path
      d="M24 6C25.2 15.8 32.2 22.8 42 24C32.2 25.2 25.2 32.2 24 42C22.8 32.2 15.8 25.2 6 24C15.8 22.8 22.8 15.8 24 6Z"
      fill="url(#agGrad)"
    />
    <circle cx="24" cy="24" r="4.5" fill={VT3_SURFACE.elevated} />
  </svg>
);

export const SparkStarIcon = ({ size = 28, color = '#38bdf8' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ flexShrink: 0 }}>
    <path
      d="M14 1.5C14.8 9.2 18.8 13.2 26.5 14C18.8 14.8 14.8 18.8 14 26.5C13.2 18.8 9.2 14.8 1.5 14C9.2 13.2 13.2 9.2 14 1.5Z"
      fill={color}
    />
  </svg>
);

export const ClientMiniIcon = ({ name, size = 30 }) => {
  if (name === 'Codex') return <CodexLogo size={size} />;
  if (name === 'Cursor') return <CursorLogo size={size} />;
  if (name === 'Claude Code') return <ClaudeLogo size={size} />;
  return <AntigravityLogo size={size} />;
};

/**
 * Large flat elevated disc sharing the same flat Dark Mode surface language as
 * the canvas, popping off the background purely via directional drop-shadow & rim bevel.
 */
export const FloatingLogoDisc = ({
  children,
  size = 236,
  style = {},
  delay = 0,
  bobPhase = 0,
  spinSpeed = 1.35,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 15, stiffness: 115, mass: 0.9 },
  });

  const scale = interpolate(enter, [0, 1], [0.78, 1]);
  const opacity = interpolate(frame, [delay, delay + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bobY = Math.sin((frame / fps) * 2.0 + bobPhase) * 10;
  const spinDeg = frame * spinSpeed;

  return (
    <div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '9999px',
        backgroundColor: VT3_SURFACE.elevated,
        border: `1.5px solid ${VT3_SURFACE.border}`,
        boxShadow: VT3_SURFACE.shadowLg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${bobY}px) scale(${scale})`,
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `rotate(${spinDeg}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Clean boxless white list item with white 4-point star ✦ icon for Sec 4 and Sec 5.
 */
export const ElevatedBulletRow = ({
  text,
  at,
  localFrame,
  width = 860,
}) => {
  const { fps } = useVideoConfig();
  const elapsed = localFrame - at;

  const pop = spring({
    frame: Math.max(0, elapsed),
    fps,
    config: { damping: 15, stiffness: 175, mass: 0.72 },
  });
  const opacity = interpolate(elapsed, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(pop, [0, 1], [22, 0]);
  const scale = interpolate(pop, [0, 1], [0.96, 1]);

  return (
    <div
      style={{
        width,
        padding: '6px 10px',
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      <SparkStarIcon size={30} color="#f8fafc" />
      <span
        style={{
          fontSize: 38,
          fontWeight: 800,
          color: '#f8fafc',
          letterSpacing: '-0.02em',
          lineHeight: 1.2,
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
    </div>
  );
};

/**
 * Word-by-word kinetic typography line inspired by the SaaS reference video.
 */
export const KineticWordLine = ({
  tokens,
  localFrame,
  fontSize = 62,
  gap = 16,
  justifyContent = 'center',
}) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent,
        columnGap: gap,
        rowGap: 12,
      }}
    >
      {tokens.map((token, index) => {
        const elapsed = localFrame - token.at;
        const pop = spring({
          frame: Math.max(0, elapsed),
          fps,
          config: { damping: 16, stiffness: 210, mass: 0.65 },
        });
        const opacity = interpolate(elapsed, [0, 5], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateY = interpolate(pop, [0, 1], [18, 0]);
        const scale = interpolate(pop, [0, 1], [0.94, 1]);

        if (token.box) {
          return (
            <span
              key={`${token.text}-${index}`}
              style={{
                display: 'inline-block',
                fontSize,
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                padding: '10px 26px 12px',
                borderRadius: 18,
                backgroundColor: token.boxBg || VT3_SURFACE.elevated,
                color: token.boxColor || '#f8fafc',
                border: token.elevatedDark
                  ? `1.5px solid ${VT3_SURFACE.borderStrong}`
                  : 'none',
                boxShadow: token.elevatedDark
                  ? VT3_SURFACE.shadowMd
                  : '10px 18px 34px rgba(0, 0, 0, 0.72)',
                opacity,
                transform: `translateY(${translateY}px) scale(${scale})`,
              }}
            >
              {token.text}
            </span>
          );
        }

        return (
          <span
            key={`${token.text}-${index}`}
            style={{
              display: 'inline-block',
              fontSize,
              fontWeight: token.bold ? 850 : 500,
              lineHeight: 1.12,
              letterSpacing: token.bold ? '-0.03em' : '-0.015em',
              color: token.accent
                ? token.accent
                : token.muted
                  ? '#94a3b8'
                  : '#f8fafc',
              opacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
            }}
          >
            {token.text}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Flat elevated Dark Mode SaaS YouTube Mini-Player Card that floats gently into
 * the center of the 9:16 stage with strong directional drop-shadow.
 */
export const YouTubePlayerCard = ({
  localFrame,
  durationInFrames,
  channelName,
  handle,
  videoTitle,
  viewsMeta,
  startTimeLabel = '0:03',
  durationLabel = '3:11',
  avatar,
  avatarBg = '#1e2230',
  accentColor = '#ff0033',
  children,
}) => {
  const { fps } = useVideoConfig();

  const floatIn = spring({
    frame: Math.max(0, localFrame - 2),
    fps,
    config: { damping: 20, stiffness: 78, mass: 1.05 },
  });

  const enterY = interpolate(floatIn, [0, 1], [64, 0]);
  const enterScale = interpolate(floatIn, [0, 1], [0.95, 1]);
  const enterOpacity = interpolate(localFrame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const idleDriftY = Math.sin((localFrame / fps) * 2.0) * 6;

  const progressPct = interpolate(
    localFrame,
    [0, durationInFrames],
    [16, 68],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        width: 944,
        borderRadius: 28,
        backgroundColor: VT3_SURFACE.elevated,
        border: `1.5px solid ${VT3_SURFACE.borderStrong}`,
        boxShadow:
          '18px 34px 72px rgba(0, 0, 0, 0.88), 6px 12px 24px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
        opacity: enterOpacity,
        transform: `translateY(${enterY + idleDriftY}px) scale(${enterScale})`,
      }}
    >
      {/* Top minimal YouTube window chrome */}
      <div
        style={{
          height: 46,
          padding: '0 22px',
          backgroundColor: VT3_SURFACE.chrome,
          borderBottom: `1px solid ${VT3_SURFACE.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 21,
              borderRadius: 6,
              backgroundColor: '#ff0033',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: '4.5px solid transparent',
                borderBottom: '4.5px solid transparent',
                borderLeft: '8px solid #ffffff',
                marginLeft: 2,
              }}
            />
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: '-0.02em',
            }}
          >
            YouTube
          </span>
        </div>

        <div
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: '#94a3b8',
            padding: '4px 12px',
            borderRadius: 9999,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
          }}
        >
          {handle}
        </div>
      </div>

      {/* 16:9 Media Stage */}
      <div
        style={{
          position: 'relative',
          width: 944,
          height: 531,
          backgroundColor: '#090a0f',
          overflow: 'hidden',
        }}
      >
        {children}

        {/* Subtle bottom player controls bar */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 82,
            background:
              'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '0 20px 14px',
            gap: 10,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 4,
              borderRadius: 9999,
              backgroundColor: 'rgba(255, 255, 255, 0.28)',
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                borderRadius: 9999,
                backgroundColor: accentColor,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: `${progressPct}%`,
                top: '50%',
                width: 12,
                height: 12,
                borderRadius: '9999px',
                backgroundColor: accentColor,
                transform: 'translate(-50%, -50%)',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#f8fafc',
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Pause size={18} fill="#f8fafc" color="#f8fafc" />
              <VolumeX size={18} color="#cbd5e1" />
              <span style={{ color: '#e2e8f0', fontVariantNumeric: 'tabular-nums' }}>
                {startTimeLabel}{' '}
                <span style={{ color: '#94a3b8' }}>/ {durationLabel}</span>
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Subtitles size={18} color="#cbd5e1" />
              <Maximize2 size={17} color="#cbd5e1" />
            </div>
          </div>
        </div>
      </div>

      {/* YouTube Title & Channel Info Strip */}
      <div
        style={{
          padding: '20px 24px 22px',
          backgroundColor: VT3_SURFACE.elevated,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: '#f8fafc',
            lineHeight: 1.24,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {videoTitle}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '9999px',
                backgroundColor: avatarBg,
                border: `1px solid ${VT3_SURFACE.borderStrong}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {avatar}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span
                  style={{
                    fontSize: 21,
                    fontWeight: 800,
                    color: '#f8fafc',
                    letterSpacing: '-0.015em',
                  }}
                >
                  {channelName}
                </span>
                <span
                  style={{
                    width: 19,
                    height: 19,
                    borderRadius: '9999px',
                    backgroundColor: '#94a3b8',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Check size={12} strokeWidth={3.5} color={VT3_SURFACE.elevated} />
                </span>
              </div>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: '#94a3b8',
                }}
              >
                {viewsMeta}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '9px 18px',
              borderRadius: 9999,
              backgroundColor: 'rgba(255, 255, 255, 0.07)',
              border: `1px solid ${VT3_SURFACE.border}`,
              color: '#e2e8f0',
              fontSize: 16,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            <Bell size={16} color="#e2e8f0" />
            <span>Subscribed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
