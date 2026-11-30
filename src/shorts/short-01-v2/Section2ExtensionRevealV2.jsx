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
import { ChunkedKaraoke, MinimalBackdrop } from './shared.jsx';

const CLIENTS = [
  { name: 'Cursor', color: '#38bdf8' },
  { name: 'Claude Code', color: '#f59e0b' },
  { name: 'Codex', color: '#34d399' },
  { name: 'GitHub Copilot', color: '#a78bfa' },
  { name: 'Windsurf', color: '#2dd4bf' },
  { name: 'Cline', color: '#fb7185' },
  { name: 'Antigravity', color: '#fbbf24' },
];

const V2_SEC2_PHRASES = [
  {
    start: 0,
    end: 65,
    accent: '#fbbf24',
    text: 'How did I set this up? Just install AI Artifacts for VS Code—',
  },
  {
    start: 65,
    end: 150,
    accent: '#38bdf8',
    text: 'supporting Cursor, Claude Code, Codex, Copilot, Windsurf, Cline, and Antigravity.',
  },
];

export const Section2ExtensionRevealV2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.8 },
  });
  const heroBlur = interpolate(frame, [4, 15], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const downloadCount = Math.round(
    interpolate(frame, [16, 48], [0, 8000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const formattedDownloads =
    downloadCount >= 8000 ? '8,000+' : downloadCount.toLocaleString('en-US');

  const dlPop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 14, stiffness: 145, mass: 0.7 },
  });

  const boxPop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });

  return (
    <AbsoluteFill>
      <MinimalBackdrop slideLabel="02 / 08" totalFrames={150} accent="#38bdf8" />

      {/* Centered Clean Vertical Layout */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          bottom: 380,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 38,
        }}
      >
        {/* Hero Icon + Title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transform: `scale(${interpolate(heroPop, [0, 1], [0.92, 1])})`,
            filter: `blur(${heroBlur}px)`,
            opacity: interpolate(frame, [4, 14], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              width: 136,
              height: 136,
              borderRadius: 32,
              padding: 4,
              background:
                'linear-gradient(135deg, rgba(56, 189, 248, 0.8), rgba(236, 72, 153, 0.65))',
              boxShadow: '0 0 50px rgba(56, 189, 248, 0.35)',
              marginBottom: 24,
            }}
          >
            <Img
              src={staticFile('ai-artifacts-icon.png')}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 28,
                objectFit: 'cover',
              }}
            />
          </div>

          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              lineHeight: 1.06,
            }}
          >
            AI Artifacts
          </div>

          <div
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: '#94a3b8',
              marginTop: 10,
            }}
          >
            Interactive Review & Work Sessions in VS Code
          </div>
        </div>

        {/* 8,000+ Downloads Pill (Capybara 00:38 style) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            transform: `scale(${interpolate(dlPop, [0, 1], [0.9, 1])})`,
            opacity: interpolate(frame, [16, 26], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '15px 34px',
              borderRadius: 9999,
              backgroundColor: 'rgba(245, 158, 11, 0.16)',
              border: '2px solid rgba(251, 191, 36, 0.78)',
              boxShadow: '0 0 34px rgba(245, 158, 11, 0.28)',
              color: '#fef3c7',
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3V15M12 15L7 10M12 15L17 10M4 19H20"
                stroke="#fbbf24"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{formattedDownloads} Downloads</span>
          </div>
          <div
            style={{
              fontSize: 19,
              fontWeight: 600,
              color: 'rgba(203, 213, 225, 0.7)',
            }}
          >
            Open VSX & VS Code Marketplace
          </div>
        </div>

        {/* Clean Supported Clients Container (Capybara 01:40 style) */}
        <div
          style={{
            width: '100%',
            padding: '28px 26px',
            borderRadius: 26,
            backgroundColor: 'rgba(14, 11, 28, 0.78)',
            border: '1px solid rgba(148, 163, 184, 0.22)',
            boxShadow: '0 22px 54px rgba(0, 0, 0, 0.5)',
            transform: `translateY(${interpolate(
              boxPop,
              [0, 1],
              [22, 0]
            )}px) scale(${interpolate(boxPop, [0, 1], [0.95, 1])})`,
            opacity: interpolate(frame, [52, 64], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 14,
          }}
        >
          {CLIENTS.map((client, idx) => {
            const pillStart = 58 + idx * 8;
            const pillPop = spring({
              frame: Math.max(0, frame - pillStart),
              fps,
              config: { damping: 14, stiffness: 160, mass: 0.65 },
            });
            const pillOp = interpolate(
              frame,
              [pillStart, pillStart + 8],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            return (
              <div
                key={client.name}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: `1px solid ${client.color}44`,
                  opacity: pillOp,
                  transform: `scale(${interpolate(pillPop, [0, 1], [0.88, 1])})`,
                }}
              >
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '9999px',
                    backgroundColor: client.color,
                    boxShadow: `0 0 10px ${client.color}`,
                  }}
                />
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: '#f8fafc',
                  }}
                >
                  {client.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <ChunkedKaraoke phrases={V2_SEC2_PHRASES} defaultAccent="#38bdf8" />
    </AbsoluteFill>
  );
};
