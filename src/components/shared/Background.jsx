import React from 'react';
import { useTheme } from '../../tokens/ThemeContext.jsx';
import { BACKGROUNDS } from './backgrounds/index.js';

export const Background = () => {
  const theme = useTheme();
  const Component = BACKGROUNDS[theme.background.type];
  if (!Component) {
    throw new Error(`[Background] Unknown background type "${theme.background.type}"`);
  }
  return <Component />;
};
