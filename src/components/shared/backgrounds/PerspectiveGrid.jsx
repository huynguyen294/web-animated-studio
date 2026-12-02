import React from 'react';
import { useCurrentFrame } from 'remotion';
import { useTheme } from '../../../tokens/ThemeContext.jsx';

export const PerspectiveGrid = () => {
  const theme = useTheme();
  const cfg = theme.background.perspectiveGrid;
  const frame = useCurrentFrame();
  const scroll = cfg.speed ? (frame * cfg.speed) % cfg.cell : 0;
  const line = `${cfg.lineColor} ${cfg.lineWidth}px, transparent ${cfg.lineWidth}px`;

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
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: `${cfg.perspective}px`,
          perspectiveOrigin: `50% ${cfg.originY}`,
          maskImage: cfg.mask,
          WebkitMaskImage: cfg.mask,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '-100%',
            width: '300%',
            bottom: 0,
            height: '400%',
            transformOrigin: 'center bottom',
            transform: `rotateX(${cfg.tiltDeg}deg)`,
            backgroundImage: `linear-gradient(to right, ${line}), linear-gradient(to bottom, ${line})`,
            backgroundSize: `${cfg.cell}px ${cfg.cell}px`,
            backgroundPosition: `center ${scroll}px`,
          }}
        />
      </div>
    </div>
  );
};
