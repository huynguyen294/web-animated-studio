import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ThemeProvider, useTheme } from '../src/tokens/ThemeContext.jsx';
import { Background } from '../src/components/shared/Background.jsx';
import { SHARED_CATALOG } from '../src/components/shared/catalog.jsx';

const Stage = ({ entryId }) => {
  const theme = useTheme();
  const entry = SHARED_CATALOG.find((e) => e.id === entryId);
  const Demo = entry ? entry.Demo : () => null;
  return (
    <AbsoluteFill style={{ backgroundColor: theme.color.canvas, fontFamily: theme.font.body }}>
      <Background />
      <Demo />
    </AbsoluteFill>
  );
};

export const DemoComposition = ({ themeName, entryId }) => (
  <ThemeProvider name={themeName}>
    <Stage entryId={entryId} />
  </ThemeProvider>
);
