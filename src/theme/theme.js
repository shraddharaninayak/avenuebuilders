// Single source of truth for brand colours. Components never hardcode colours; they use the CSS variables this file
// writes (defaults are mirrored in styles/variables.css so first paint is correct before JS runs).
// A CMS can supply `overrides` (e.g. fetched JSON) to retheme the site: applyTheme({ accent: '#...' }).
export const palette = {
  primary: '#16140f',     // deep charcoal: dark sections, nav, primary buttons
  secondary: '#f7f3ea',   // warm ivory: text on dark, light sections
  accent: '#c4a574',      // champagne: highlights on dark surfaces
  accentDeep: '#7a5c2e',  // bronze: accent text on light surfaces (AA contrast on ivory)
  background: '#fbf9f4',  // page background
  surface: '#efe8da',     // beige panels
  muted: '#6a6458',       // secondary text on light
};

const VAR_MAP = {
  primary: '--color-primary', secondary: '--color-secondary', accent: '--color-accent', accentDeep: '--color-accent-deep',
  background: '--color-background', surface: '--color-surface', muted: '--color-muted',
};

const lum = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    .map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; })
    .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
};
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

export function applyTheme(overrides = {}) {
  const t = { ...palette, ...overrides };
  const root = document.documentElement.style;
  Object.entries(VAR_MAP).forEach(([k, cssVar]) => root.setProperty(cssVar, t[k]));
  if (import.meta.env.DEV) {
    [['secondary on primary', t.secondary, t.primary], ['accent on primary', t.accent, t.primary],
      ['primary on background', t.primary, t.background], ['accentDeep on background', t.accentDeep, t.background],
      ['muted on background', t.muted, t.background]]
      .forEach(([name, a, b]) => { if (contrast(a, b) < 4.5) console.warn(`[theme] low contrast ${name}: ${contrast(a, b).toFixed(2)}`); });
  }
  return t;
}
