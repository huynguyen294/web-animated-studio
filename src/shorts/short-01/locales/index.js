import { short1En } from './en.js';
import { short1Vi } from './vi.js';

export const SHORT1_LOCALES = {
  en: short1En,
  vi: short1Vi,
};

export const getShort1Locale = (lang) =>
  SHORT1_LOCALES[lang] || SHORT1_LOCALES.en;
