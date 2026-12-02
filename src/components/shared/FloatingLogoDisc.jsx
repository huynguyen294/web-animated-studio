import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { useTheme } from '../../tokens/ThemeContext.jsx';

export const FloatingLogoDisc = ({
  children,
  size = 236,
  style = {},
  delay = 0,
  bobPhase = 0,
  spinSpeed = 1.35,
}) => {
  const theme = useTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.motion.discEnter,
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
        borderRadius: theme.radius.pill,
        backgroundColor: theme.color.surface,
        border: `1.5px solid ${theme.color.border}`,
        boxShadow: theme.shadow.lg,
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
