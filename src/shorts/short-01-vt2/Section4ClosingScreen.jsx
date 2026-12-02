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
import { Bell, BellRing, Check, Download } from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import { VT2_SECTIONS, VT2_TIMINGS } from './vt2Data.js';
import {
  VT2Captions,
  VT2SectionAudio,
  VT2StandaloneBgm,
} from './VT2Context.jsx';

const CLIENTS = [
  { name: 'Codex', spotlight: [96, 128] },
  { name: 'Cursor', spotlight: [122, 154] },
  { name: 'Claude Code', spotlight: [148, 180] },
  { name: 'GitHub Copilot', spotlight: null },
  { name: 'Windsurf', spotlight: null },
  { name: 'Cline', spotlight: null },
  { name: 'Antigravity', spotlight: null },
];

export const Section4ClosingScreen = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT2_TIMINGS.section4;
  const sec = VT2_SECTIONS.section4;

  const followAt = timing.followAt ?? 196;
  const clickAt = timing.clickAt ?? 222;

  const sectionFadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Block 1: AI Artifacts Info spring in
  const infoSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.78 },
  });
  const infoY = interpolate(infoSpring, [0, 1], [28, 0]);
  const infoScale = interpolate(infoSpring, [0, 1], [0.94, 1]);

  // Block 2: 7 Clients container
  const clientsSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 135, mass: 0.75 },
  });

  // Block 3: Subscribe row entrance + cursor tap + bell wiggle
  const subRowSpring = spring({
    frame: Math.max(0, frame - (followAt - 12)),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.72 },
  });
  const subRowOpacity = interpolate(
    frame,
    [followAt - 14, followAt - 2],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cursorGlide = spring({
    frame: Math.max(0, frame - (clickAt - 16)),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.65 },
  });
  const cursorX = interpolate(cursorGlide, [0, 1], [86, 0]);
  const cursorY = interpolate(cursorGlide, [0, 1], [62, 0]);
  const cursorVisible = frame >= clickAt - 16 && frame <= clickAt + 28;
  const cursorOpacity = interpolate(
    frame,
    [clickAt - 16, clickAt - 8, clickAt + 14, clickAt + 28],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const clickPress =
    frame >= clickAt - 4 && frame < clickAt + 5
      ? interpolate(frame, [clickAt - 4, clickAt, clickAt + 5], [1, 0.88, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const isSubscribed = frame >= clickAt + 2;

  const rippleProgress = interpolate(frame, [clickAt, clickAt + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.8, 1.95]);
  const rippleOpacity =
    frame >= clickAt && frame <= clickAt + 24
      ? interpolate(rippleProgress, [0, 0.25, 1], [0, 0.85, 0])
      : 0;

  const bellWiggle =
    frame >= clickAt + 2 && frame < clickAt + 34
      ? Math.sin((frame - (clickAt + 2)) * 0.75) *
        interpolate(frame, [clickAt + 2, clickAt + 34], [18, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const subPulse = isSubscribed
    ? 1 + 0.028 * Math.sin(((frame - (clickAt + 2)) / fps) * Math.PI * 2.8)
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06050d',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <VT2StandaloneBgm />
      <VT2SectionAudio audio={sec.audio} />
      <BackgroundCanvas frameOffset={360} />

      {/* Centered Open-Canvas Closing Stage strictly above KaraokeCaptions (bottom: 330) */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          bottom: 510,
          left: 54,
          right: 54,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 38,
          opacity: sectionFadeIn,
          zIndex: 20,
        }}
      >
        {/* Block 1: AI Artifacts Info (Logo + Name + Downloads) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 20,
            transform: `translateY(${infoY}px) scale(${infoScale})`,
            opacity: interpolate(frame, [0, 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                inset: -30,
                borderRadius: '9999px',
                background:
                  'radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, rgba(52, 211, 153, 0.14) 50%, rgba(6, 5, 13, 0) 75%)',
                pointerEvents: 'none',
              }}
            />
            <Img
              src={staticFile('ai-artifacts-icon.png')}
              style={{
                position: 'relative',
                width: 124,
                height: 124,
                borderRadius: 28,
                border: '2px solid rgba(56, 189, 248, 0.52)',
                boxShadow:
                  '0 22px 54px rgba(0, 0, 0, 0.65), 0 0 36px rgba(56, 189, 248, 0.22)',
                display: 'block',
              }}
            />
          </div>

          <div>
            <div
              style={{
                fontSize: 58,
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                textShadow: '0 6px 24px rgba(0, 0, 0, 0.65)',
              }}
            >
              AI Artifacts
            </div>
            <div
              style={{
                fontSize: 23,
                fontWeight: 600,
                color: '#cbd5e1',
                marginTop: 8,
              }}
            >
              Plan Outside Chat · Free Extension
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 24px',
              borderRadius: 9999,
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              border: '1.5px solid rgba(52, 211, 153, 0.55)',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.4)',
              color: '#6ee7b7',
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            <Download size={20} color="#34d399" />
            <span>8,000+ Downloads · Free for VS Code &amp; Open VSX</span>
          </div>
        </div>

        {/* Block 2: 7 Supported AI Clients */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            opacity: interpolate(frame, [18, 30], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `translateY(${interpolate(clientsSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.14em',
              color: '#94a3b8',
              textTransform: 'uppercase',
            }}
          >
            WORKS WITH 7 AI CODING CLIENTS
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 12,
              maxWidth: 900,
            }}
          >
            {CLIENTS.map((client, idx) => {
              const enterDelay = 22 + idx * 7;
              const chipPop = spring({
                frame: Math.max(0, frame - enterDelay),
                fps,
                config: { damping: 14, stiffness: 170, mass: 0.65 },
              });
              const chipOpacity = interpolate(
                frame,
                [enterDelay, enterDelay + 8],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              const isSpotlight =
                client.spotlight &&
                frame >= client.spotlight[0] &&
                frame <= client.spotlight[1];

              return (
                <span
                  key={client.name}
                  style={{
                    padding: '11px 22px',
                    borderRadius: 9999,
                    backgroundColor: isSpotlight
                      ? 'rgba(56, 189, 248, 0.22)'
                      : 'rgba(15, 23, 42, 0.82)',
                    border: isSpotlight
                      ? '1.5px solid rgba(56, 189, 248, 0.85)'
                      : '1px solid rgba(148, 163, 184, 0.28)',
                    boxShadow: isSpotlight
                      ? '0 0 24px rgba(56, 189, 248, 0.32)'
                      : '0 8px 20px rgba(0, 0, 0, 0.35)',
                    color: isSpotlight ? '#ffffff' : '#e2e8f0',
                    fontSize: 22,
                    fontWeight: 800,
                    opacity: chipOpacity,
                    transform: `scale(${interpolate(chipPop, [0, 1], [0.88, isSpotlight ? 1.06 : 1])})`,
                  }}
                >
                  {client.name}
                </span>
              );
            })}
          </div>
        </div>

        {/* Block 3: Single Row with Animated Subscribe Icon + Follow for more coding agent tips */}
        <div
          style={{
            opacity: subRowOpacity,
            transform: `translateY(${interpolate(subRowSpring, [0, 1], [20, 0])}px) scale(${subPulse})`,
            padding: '16px 26px',
            borderRadius: 9999,
            backgroundColor: isSubscribed
              ? 'rgba(6, 78, 59, 0.55)'
              : 'rgba(12, 18, 32, 0.88)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: isSubscribed
              ? '1.5px solid rgba(52, 211, 153, 0.65)'
              : '1.5px solid rgba(248, 113, 113, 0.45)',
            boxShadow: isSubscribed
              ? '0 20px 50px rgba(0, 0, 0, 0.55), 0 0 30px rgba(52, 211, 153, 0.24)'
              : '0 20px 50px rgba(0, 0, 0, 0.55), 0 0 24px rgba(239, 68, 68, 0.14)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          {/* Animated Subscribe Button / Icon */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            {rippleOpacity > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  inset: -6,
                  borderRadius: 9999,
                  border: '2.5px solid #34d399',
                  opacity: rippleOpacity,
                  transform: `scale(${rippleScale})`,
                  pointerEvents: 'none',
                }}
              />
            )}

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 24px',
                borderRadius: 9999,
                backgroundColor: isSubscribed ? '#10b981' : '#ef4444',
                color: isSubscribed ? '#052e16' : '#ffffff',
                fontSize: 21,
                fontWeight: 900,
                letterSpacing: '0.01em',
                boxShadow: isSubscribed
                  ? '0 8px 24px rgba(16, 185, 129, 0.45)'
                  : '0 8px 24px rgba(239, 68, 68, 0.45)',
                transform: `scale(${clickPress})`,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  transform: `rotate(${bellWiggle}deg)`,
                  transformOrigin: 'top center',
                }}
              >
                {isSubscribed ? (
                  <BellRing size={22} color="#052e16" strokeWidth={2.5} />
                ) : (
                  <Bell size={22} color="#ffffff" strokeWidth={2.5} />
                )}
              </span>
              <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
              {isSubscribed && <Check size={20} color="#052e16" strokeWidth={3} />}
            </div>

            {cursorVisible && (
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                style={{
                  position: 'absolute',
                  right: 12,
                  bottom: -16,
                  transform: `translate(${cursorX}px, ${cursorY}px) scale(${clickPress})`,
                  opacity: cursorOpacity,
                  pointerEvents: 'none',
                  zIndex: 25,
                  filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.75))',
                }}
              >
                <path
                  d="M5 3L19 12L12.5 13.8L9.5 20.5L5 3Z"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>

          <span
            style={{
              fontSize: 25,
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            Follow for more coding agent tips
          </span>
        </div>
      </div>

      <VT2Captions captions={sec.captions} />
    </AbsoluteFill>
  );
};
