import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const DEFAULT_BEATS = [0, 120, 255, 435, 600];

const HEADLINE_BEATS = [
  {
    step: '01 / 04',
    accent: '#38bdf8',
    line1: 'MARKDOWN PREVIEW',
    line2: 'OUTSIDE THE CHAT',
  },
  {
    step: '02 / 04',
    accent: '#38bdf8',
    line1: 'COMMENT INLINE',
    line2: 'BATCH TO THE AGENT',
  },
  {
    step: '03 / 04',
    accent: '#38bdf8',
    line1: 'REFINE IN PLACE',
    line2: 'NEVER LOST IN CHAT',
  },
  {
    step: '04 / 04',
    accent: '#34d399',
    line1: 'ONE FINALIZED PLAN',
    line2: 'READY TO EXECUTE',
  },
];

export const KineticHeader = ({ frameOffset = 0, beats = DEFAULT_BEATS }) => {
  const rawFrame = useCurrentFrame();
  const frame = rawFrame + frameOffset;
  const { fps } = useVideoConfig();

  const timedBeats = HEADLINE_BEATS.map((beat, idx) => ({
    ...beat,
    start: beats[idx],
    end: beats[idx + 1],
  }));

  const currentBeat =
    timedBeats.find((b) => frame >= b.start && frame < b.end) ||
    timedBeats[timedBeats.length - 1];

  const localFrame = Math.max(0, frame - currentBeat.start);

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });

  const translateY = interpolate(enter, [0, 1], [18, 0]);
  const blurPx = interpolate(localFrame, [0, 10], [7, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 345,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 48,
        paddingLeft: 48,
        paddingRight: 48,
        textAlign: 'center',
        zIndex: 20,
      }}
    >
      {/* Top badge */}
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

      {/* 2-line kinetic headline */}
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          filter: `blur(${blurPx}px)`,
          opacity,
        }}
      >
        <div
          style={{
            fontSize: 72,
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
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            color: '#f8fafc',
            textTransform: 'uppercase',
            marginTop: 6,
          }}
        >
          {currentBeat.line2}
        </div>
      </div>
    </div>
  );
};
