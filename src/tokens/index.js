import defaultTheme from './themes/default.js';
import perspectiveTheme from './themes/perspective.js';

export const THEMES = {
  [defaultTheme.name]: defaultTheme,
  [perspectiveTheme.name]: perspectiveTheme,
};
export const DEFAULT_THEME_NAME = 'default';

export const getTheme = (name) => {
  if (THEMES[name]) return THEMES[name];
  console.warn(`[tokens] Unknown theme "${name}", falling back to "${DEFAULT_THEME_NAME}"`);
  return THEMES[DEFAULT_THEME_NAME];
};
