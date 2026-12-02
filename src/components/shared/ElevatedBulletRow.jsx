import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';
import { useTheme } from '../../tokens/ThemeContext.jsx';
import { SparkStarIcon } from './SparkStarIcon.jsx';

export const ElevatedBulletRow = ({ text, at, localFrame, width = 860 }) => {
  const theme = useTheme();
  const { fps } = useVideoConfig();
  const elapsed = localFrame - at;

  const pop = spring({
    frame: Math.max(0, elapsed),
    fps,
    config: theme.motion.bulletPop,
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
      <SparkStarIcon size={30} color={theme.color.text} />
      <span
        style={{
          fontSize: 38,
          fontWeight: 800,
          color: theme.color.text,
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
