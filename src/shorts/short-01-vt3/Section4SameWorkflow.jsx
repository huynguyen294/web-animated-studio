import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { VT3_COPY, VT3_TIMINGS } from './vt3Data.js';
import {
  ClientMiniIcon,
  ElevatedBulletRow,
  VT3FlatGridBackground,
  VT3SfxPop,
  VT3StandaloneSectionAudio,
  VT3_FONT_FAMILY,
  VT3_SURFACE,
} from './VT3Shared.jsx';

export const Section4SameWorkflow = ({ showBackground = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT3_TIMINGS.section4;
  const copy = VT3_COPY.section4;

  const headerEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.75 },
  });
  const headerY = interpolate(headerEnter, [0, 1], [24, 0]);
  const headerOpacity = interpolate(frame, [4, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const moreElapsed = frame - copy.moreAt;
  const morePop = spring({
    frame: Math.max(0, moreElapsed),
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.65 },
  });
  const moreOpacity = interpolate(moreElapsed, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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

      {copy.bullets.map((bullet) => (
        <VT3SfxPop key={bullet.text} from={bullet.at} />
      ))}

      {showBackground && <VT3FlatGridBackground />}

      <div
        style={{
          position: 'absolute',
          top: 210,
          bottom: 360,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          zIndex: 20,
        }}
      >
        {/* Top Heading Block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 22,
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.16em',
              color: '#94a3b8',
              textTransform: 'uppercase',
            }}
          >
            {copy.eyebrow}
          </div>

          <div
            style={{
              padding: '22px 44px 26px',
              borderRadius: 28,
              backgroundColor: VT3_SURFACE.elevated,
              border: `1.5px solid ${VT3_SURFACE.borderStrong}`,
              boxShadow: VT3_SURFACE.shadowLg,
              fontSize: 66,
              fontWeight: 900,
              color: '#f8fafc',
              letterSpacing: '-0.03em',
              lineHeight: 1.06,
              textAlign: 'center',
            }}
          >
            {copy.heading}
          </div>
        </div>

        {/* Client Chips Row synced to "Codex, Cursor, Claude Code, and more." */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            maxWidth: 920,
          }}
        >
          {copy.clients.map((client) => {
            const elapsed = frame - client.at;
            const pop = spring({
              frame: Math.max(0, elapsed),
              fps,
              config: { damping: 14, stiffness: 185, mass: 0.65 },
            });
            const opacity = interpolate(elapsed, [0, 6], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            return (
              <div
                key={client.name}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '13px 24px',
                  borderRadius: 9999,
                  backgroundColor: VT3_SURFACE.elevated,
                  border: `1.5px solid ${VT3_SURFACE.borderStrong}`,
                  boxShadow: VT3_SURFACE.shadowMd,
                  opacity,
                  transform: `translateY(${interpolate(pop, [0, 1], [16, 0])}px) scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
                }}
              >
                <ClientMiniIcon name={client.name} size={30} />
                <span
                  style={{
                    fontSize: 25,
                    fontWeight: 800,
                    color: '#f8fafc',
                    letterSpacing: '-0.015em',
                  }}
                >
                  {client.name}
                </span>
              </div>
            );
          })}

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '13px 24px',
              borderRadius: 9999,
              backgroundColor: VT3_SURFACE.elevated,
              border: '1.5px solid rgba(56, 189, 248, 0.36)',
              boxShadow: VT3_SURFACE.shadowMd,
              fontSize: 24,
              fontWeight: 800,
              color: '#38bdf8',
              opacity: moreOpacity,
              transform: `translateY(${interpolate(morePop, [0, 1], [16, 0])}px) scale(${interpolate(morePop, [0, 1], [0.9, 1])})`,
            }}
          >
            +4 more
          </div>
        </div>

        {/* 3 Clean Boxless White ✦ Bullets */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 26,
            marginTop: 10,
          }}
        >
          {copy.bullets.map((bullet) => (
            <ElevatedBulletRow
              key={bullet.text}
              text={bullet.text}
              at={bullet.at}
              localFrame={frame}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
