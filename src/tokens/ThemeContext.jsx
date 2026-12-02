import React, { createContext, useContext } from 'react';
import { DEFAULT_THEME_NAME, THEMES, getTheme } from './index.js';

const ThemeContext = createContext(THEMES[DEFAULT_THEME_NAME]);

export const ThemeProvider = ({ name = DEFAULT_THEME_NAME, children }) => (
  <ThemeContext.Provider value={getTheme(name)}>{children}</ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
