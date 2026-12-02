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
  ElevatedBulletRow,
  KineticWordLine,
  VT3FlatGridBackground,
  VT3SfxPop,
  VT3StandaloneSectionAudio,
  VT3_FONT_FAMILY,
  VT3_SURFACE,
} from './VT3Shared.jsx';

export const Section5OutsideChatLoop = ({ showBackground = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT3_TIMINGS.section5;
  const copy = VT3_COPY.section5;

  // Hero card ("Lives Outside the Chat.") pops right as Peter says "these live outside the chat."
  const heroElapsed = frame - timing.heroCardAt;
  const heroPop = spring({
    frame: Math.max(0, heroElapsed),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.72 },
  });
  const heroScale = interpolate(heroPop, [0, 1], [0.88, 1]);
  const heroY = interpolate(heroPop, [0, 1], [28, 0]);
  const heroOpacity = interpolate(heroElapsed, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Lead softens gently once Hero Card pops in
  const leadOpacity = interpolate(heroPop, [0, 1], [1, 0.58]);

  // Seamless Loop cue ("And that's why...") — stays crisp right to frame 346 (no fade out!)
  const loopElapsed = frame - timing.loopCueAt;
  const loopPop = spring({
    frame: Math.max(0, loopElapsed),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.65 },
  });
  const loopOpacity = interpolate(loopElapsed, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const loopY = interpolate(loopPop, [0, 1], [16, 0]);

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

      <VT3SfxPop from={timing.heroCardAt} />
      {copy.bullets.map((bullet) => (
        <VT3SfxPop key={bullet.text} from={bullet.at} />
      ))}

      {showBackground && <VT3FlatGridBackground />}

      <div
        style={{
          position: 'absolute',
          top: 195,
          bottom: 350,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
          zIndex: 20,
        }}
      >
        {/* Top Kinetic Contrast Lead */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            opacity: leadOpacity,
          }}
        >
          <KineticWordLine
            tokens={copy.leadLine1}
            localFrame={frame}
            fontSize={52}
            gap={14}
          />
          <KineticWordLine
            tokens={copy.leadLine2}
            localFrame={frame}
            fontSize={46}
            gap={14}
          />
        </div>

        {/* Hero Elevated Heading Card: "Lives Outside the Chat." */}
        <div
          style={{
            padding: '22px 42px 26px',
            borderRadius: 28,
            backgroundColor: VT3_SURFACE.elevated,
            border: `1.5px solid ${VT3_SURFACE.borderStrong}`,
            boxShadow: VT3_SURFACE.shadowLg,
            fontSize: 64,
            fontWeight: 900,
            color: '#f8fafc',
            letterSpacing: '-0.03em',
            lineHeight: 1.06,
            textAlign: 'center',
            whiteSpace: 'nowrap',
            opacity: heroOpacity,
            transform: `translateY(${heroY}px) scale(${heroScale})`,
          }}
        >
          {copy.heroHeading}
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

        {/* Seamless Sentence Loop Bridge ("And that's why...") */}
        <div
          style={{
            minHeight: 58,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: loopOpacity,
            transform: `translateY(${loopY}px)`,
          }}
        >
          <span
            style={{
              fontSize: 44,
              fontWeight: 850,
              color: '#38bdf8',
              letterSpacing: '-0.02em',
            }}
          >
            {copy.loopCue}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
