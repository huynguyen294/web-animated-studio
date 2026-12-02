import React from 'react';
import { useVideoConfig } from 'remotion';
import { useTheme } from '../../../tokens/ThemeContext.jsx';

export const FlatGrid = () => {
  const theme = useTheme();
  const { width, height } = useVideoConfig();
  const {
    cell,
    cols,
    rows,
    offsetY,
    lineColor,
    lineWidth,
    dash,
    dotColor,
    dotRadius,
    mask,
  } = theme.background.flatGrid;

  const gridWidth = cols * cell;
  const gridHeight = rows * cell;
  const offsetX = (width - gridWidth) / 2;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: theme.color.canvas,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          position: 'absolute',
          inset: 0,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {Array.from({ length: rows + 1 }).map((_, r) => {
          const y = offsetY + r * cell;
          return (
            <line
              key={`h-${r}`}
              x1={offsetX}
              y1={y}
              x2={offsetX + gridWidth}
              y2={y}
              stroke={lineColor}
              strokeWidth={lineWidth}
              strokeDasharray={dash}
            />
          );
        })}

        {Array.from({ length: cols + 1 }).map((_, c) => {
          const x = offsetX + c * cell;
          return (
            <line
              key={`v-${c}`}
              x1={x}
              y1={offsetY}
              x2={x}
              y2={offsetY + gridHeight}
              stroke={lineColor}
              strokeWidth={lineWidth}
              strokeDasharray={dash}
            />
          );
        })}

        {Array.from({ length: rows + 1 }).map((_, r) =>
          Array.from({ length: cols + 1 }).map((__, c) => (
            <circle
              key={`d-${r}-${c}`}
              cx={offsetX + c * cell}
              cy={offsetY + r * cell}
              r={dotRadius}
              fill={dotColor}
            />
          )),
        )}
      </svg>
    </div>
  );
};
