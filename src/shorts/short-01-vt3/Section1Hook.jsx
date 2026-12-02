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
  ClaudeLogo,
  CodexLogo,
  CursorLogo,
  FloatingLogoDisc,
  KineticWordLine,
  VT3FlatGridBackground,
  VT3SfxPop,
  VT3StandaloneSectionAudio,
  VT3_FONT_FAMILY,
  VT3_SURFACE,
} from './VT3Shared.jsx';

export const Section1Hook = ({ showBackground = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT3_TIMINGS.section1;
  const copy = VT3_COPY.section1;

  const beat2Progress = spring({
    frame: Math.max(0, frame - timing.beat2At),
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.78 },
  });

  const beat1Y = interpolate(beat2Progress, [0, 1], [0, -34]);
  const beat1Scale = interpolate(beat2Progress, [0, 1], [1, 0.9]);
  const beat1Opacity = interpolate(beat2Progress, [0, 1], [1, 0.56]);

  const boxPop = spring({
    frame: Math.max(0, frame - copy.beat2Box.at),
    fps,
    config: { damping: 13, stiffness: 195, mass: 0.7 },
  });
  const boxScale = interpolate(boxPop, [0, 1], [0.84, 1]);
  const boxY = interpolate(boxPop, [0, 1], [24, 0]);
  const boxOpacity = interpolate(
    frame,
    [copy.beat2Box.at, copy.beat2Box.at + 6],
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
      <VT3SfxPop from={copy.beat2Box.at} />

      {showBackground && <VT3FlatGridBackground />}

      {/* 3 Larger Flat-Elevated Coding Agent Discs with near full-bleed spinning brand icons */}
      <FloatingLogoDisc
        size={236}
        delay={0}
        bobPhase={0.2}
        spinSpeed={1.35}
        style={{ top: 175, left: 68, zIndex: 10 }}
      >
        <CodexLogo size={208} color="#38bdf8" />
      </FloatingLogoDisc>

      <FloatingLogoDisc
        size={232}
        delay={5}
        bobPhase={2.1}
        spinSpeed={-1.15}
        style={{ top: 205, right: 74, zIndex: 10 }}
      >
        <CursorLogo size={202} color="#f8fafc" />
      </FloatingLogoDisc>

      <FloatingLogoDisc
        size={246}
        delay={9}
        bobPhase={4.2}
        spinSpeed={1.5}
        style={{ bottom: 375, left: 82, zIndex: 10 }}
      >
        <ClaudeLogo size={218} color="#D97757" />
      </FloatingLogoDisc>

      {/* Center Kinetic Typography Stage */}
      <div
        style={{
          position: 'absolute',
          top: 475,
          bottom: 580,
          left: 58,
          right: 58,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            transform: `translateY(${beat1Y}px) scale(${beat1Scale})`,
            opacity: beat1Opacity,
          }}
        >
          <KineticWordLine
            tokens={copy.beat1Line1}
            localFrame={frame}
            fontSize={68}
            gap={18}
          />
          <KineticWordLine
            tokens={copy.beat1Line2}
            localFrame={frame}
            fontSize={68}
            gap={18}
          />
        </div>

        {frame >= timing.beat2At && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <KineticWordLine
              tokens={copy.beat2Line1}
              localFrame={frame}
              fontSize={64}
              gap={16}
            />

            <div
              style={{
                display: 'inline-block',
                fontSize: 82,
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.035em',
                padding: '20px 44px 24px',
                borderRadius: 26,
                backgroundColor: VT3_SURFACE.elevated,
                color: '#f8fafc',
                border: `1.5px solid ${VT3_SURFACE.borderStrong}`,
                boxShadow: VT3_SURFACE.shadowLg,
                opacity: boxOpacity,
                transform: `translateY(${boxY}px) scale(${boxScale})`,
              }}
            >
              {copy.beat2Box.text}
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
