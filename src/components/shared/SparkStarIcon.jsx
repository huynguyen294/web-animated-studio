import React from 'react';
import { useTheme } from '../../tokens/ThemeContext.jsx';

export const SparkStarIcon = ({ size = 28, color }) => {
  const theme = useTheme();
  const fillColor = color ?? theme.color.accent;

  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M14 1.5C14.8 9.2 18.8 13.2 26.5 14C18.8 14.8 14.8 18.8 14 26.5C13.2 18.8 9.2 14.8 1.5 14C9.2 13.2 13.2 9.2 14 1.5Z"
        fill={fillColor}
      />
    </svg>
  );
};
