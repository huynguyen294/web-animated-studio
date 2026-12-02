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
import { Download } from 'lucide-react';
import { VT3_ASSETS, VT3_COPY, VT3_TIMINGS } from './vt3Data.js';
import {
  KineticWordLine,
  VT3FlatGridBackground,
  VT3SfxPop,
  VT3StandaloneSectionAudio,
  VT3_FONT_FAMILY,
  VT3_SURFACE,
} from './VT3Shared.jsx';

export const Section3Reveal = ({ showBackground = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT3_TIMINGS.section3;
  const copy = VT3_COPY.section3;

  const revealProgress = spring({
    frame: Math.max(0, frame - timing.pillRevealAt),
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.72 },
  });

  const leadShiftY = interpolate(revealProgress, [0, 1], [0, -24]);
  const leadOpacity = interpolate(revealProgress, [0, 1], [1, 0.62]);

  const pillScale = interpolate(revealProgress, [0, 1], [0.84, 1]);
  const pillY = interpolate(revealProgress, [0, 1], [36, 0]);
  const pillOpacity = interpolate(
    frame,
    [timing.pillRevealAt, timing.pillRevealAt + 7],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const badgeSpring = spring({
    frame: Math.max(0, frame - timing.badgeRevealAt),
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.75 },
  });
  const badgeY = interpolate(badgeSpring, [0, 1], [20, 0]);
  const badgeOpacity = interpolate(
    frame,
    [timing.badgeRevealAt, timing.badgeRevealAt + 8],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: showBackground ? VT3_SURFACE.canvas : 'transparent',
        fontFamily: VT3_FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <VT3StandaloneSectionAudio
        from={timing.from}
        durationInFrames={timing.durationInFrames}
      />
      <VT3SfxPop from={timing.pillRevealAt} />

      {showBackground && <VT3FlatGridBackground />}

      <div
        style={{
          position: 'absolute',
          top: 220,
          bottom: 360,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 54,
          zIndex: 20,
        }}
      >
        {/* Top Kinetic Lead */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            transform: `translateY(${leadShiftY}px)`,
            opacity: leadOpacity,
          }}
        >
          <KineticWordLine
            tokens={copy.line1}
            localFrame={frame}
            fontSize={60}
            gap={16}
          />
          <KineticWordLine
            tokens={copy.line2}
            localFrame={frame}
            fontSize={60}
            gap={16}
          />
          <KineticWordLine
            tokens={copy.line3}
            localFrame={frame}
            fontSize={60}
            gap={16}
          />
        </div>

        {/* Hero Elevated Pill: [icon] AI ARTIFACTS + micro-badge 8.5K+ downloads */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            minHeight: 220,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 28,
              padding: '24px 48px 24px 30px',
              borderRadius: 32,
              backgroundColor: VT3_SURFACE.elevated,
              border: `1.5px solid ${VT3_SURFACE.borderStrong}`,
              boxShadow: VT3_SURFACE.shadowLg,
              opacity: pillOpacity,
              transform: `translateY(${pillY}px) scale(${pillScale})`,
            }}
          >
            <Img
              src={staticFile(VT3_ASSETS.aiArtifactsIcon)}
              style={{
                width: 96,
                height: 96,
                borderRadius: 22,
                display: 'block',
              }}
            />
            <span
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: '#f8fafc',
                letterSpacing: '-0.025em',
                lineHeight: 1,
              }}
            >
              {copy.productName}
            </span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '13px 28px',
              borderRadius: 9999,
              backgroundColor: VT3_SURFACE.elevated,
              border: '1.5px solid rgba(52, 211, 153, 0.36)',
              boxShadow: VT3_SURFACE.shadowMd,
              opacity: badgeOpacity,
              transform: `translateY(${badgeY}px)`,
            }}
          >
            <Download size={22} color="#34d399" strokeWidth={2.6} />
            <span
              style={{
                fontSize: 25,
                fontWeight: 800,
                color: '#34d399',
                letterSpacing: '-0.01em',
              }}
            >
              {copy.badgePrimary}
            </span>
            <span style={{ fontSize: 22, color: '#64748b', fontWeight: 700 }}>
              ·
            </span>
            <span
              style={{
                fontSize: 23,
                fontWeight: 600,
                color: '#cbd5e1',
              }}
            >
              {copy.badgeSecondary}
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
