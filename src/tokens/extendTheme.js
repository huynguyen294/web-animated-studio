const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

const deepMerge = (base, override) => {
  const out = { ...base };
  for (const key of Object.keys(override)) {
    const next = override[key];
    out[key] = isPlainObject(base[key]) && isPlainObject(next) ? deepMerge(base[key], next) : next;
  }
  return out;
};

export const extendTheme = (base, override = {}) => deepMerge(base, override);
