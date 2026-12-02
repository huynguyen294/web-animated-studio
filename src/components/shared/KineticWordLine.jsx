import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';
import { useTheme } from '../../tokens/ThemeContext.jsx';

export const KineticWordLine = ({
  words,
  localFrame,
  fontSize = 62,
  gap = 16,
  justifyContent = 'center',
}) => {
  const theme = useTheme();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent,
        columnGap: gap,
        rowGap: 12,
      }}
    >
      {words.map((word, index) => {
        const elapsed = localFrame - word.at;
        const pop = spring({
          frame: Math.max(0, elapsed),
          fps,
          config: theme.motion.wordPop,
        });
        const opacity = interpolate(elapsed, [0, 5], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateY = interpolate(pop, [0, 1], [18, 0]);
        const scale = interpolate(pop, [0, 1], [0.94, 1]);

        if (word.box) {
          return (
            <span
              key={`${word.text}-${index}`}
              style={{
                display: 'inline-block',
                fontSize,
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                padding: '10px 26px 12px',
                borderRadius: theme.radius.chip,
                backgroundColor: word.boxBg || theme.color.surface,
                color: word.boxColor || theme.color.text,
                border: word.elevatedDark ? `1.5px solid ${theme.color.borderStrong}` : 'none',
                boxShadow: word.elevatedDark ? theme.shadow.md : theme.shadow.soft,
                opacity,
                transform: `translateY(${translateY}px) scale(${scale})`,
              }}
            >
              {word.text}
            </span>
          );
        }

        const color =
          word.accent === true
            ? theme.color.accent
            : word.accent
              ? word.accent
              : word.muted
                ? theme.color.textMuted
                : theme.color.text;

        return (
          <span
            key={`${word.text}-${index}`}
            style={{
              display: 'inline-block',
              fontSize,
              fontWeight: word.bold ? 850 : 500,
              lineHeight: 1.12,
              letterSpacing: word.bold ? '-0.03em' : '-0.015em',
              color,
              opacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
            }}
          >
            {word.text}
          </span>
        );
      })}
    </div>
  );
};
