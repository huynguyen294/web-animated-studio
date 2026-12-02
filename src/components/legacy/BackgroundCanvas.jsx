import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const BackgroundCanvas = ({ frameOffset = 0 }) => {
  const rawFrame = useCurrentFrame();
  const frame = rawFrame + frameOffset;

  const skyGlow = interpolate(
    frame,
    [0, 320, 380, 480],
    [0.12, 0.14, 0.06, 0.04],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const emeraldGlow = interpolate(
    frame,
    [330, 385, 480],
    [0.02, 0.14, 0.15],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06050d',
        backgroundImage:
          'radial-gradient(circle at 50% 34%, #130e26 0%, #080712 58%, #040308 100%)',
        overflow: 'hidden',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Ultra-subtle minimal grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.032) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Restrained single ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: 280,
          left: '50%',
          width: 920,
          height: 920,
          transform: 'translateX(-50%)',
          background: `radial-gradient(circle, rgba(56, 189, 248, ${skyGlow}) 0%, rgba(56, 189, 248, 0) 68%)`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 540,
          left: '50%',
          width: 920,
          height: 920,
          transform: 'translateX(-50%)',
          background: `radial-gradient(circle, rgba(16, 185, 129, ${emeraldGlow}) 0%, rgba(16, 185, 129, 0) 68%)`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
