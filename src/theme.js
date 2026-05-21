// Color tokens lifted from the design source (screens.jsx).
// COLORS is a live binding: applyTheme() reassigns it, and because App calls
// applyTheme() at the top of render, every component reads the current theme.

export const PALETTES = {
  classic: {
    purple: '#7c5cd6', purpleDk: '#5b3fb0',
    green: '#5fb84e', greenDk: '#3f9131',
    yellow: '#fcd34d', yellowDk: '#d99a08',
    blue: '#52a8e8', blueDk: '#2f7fbf',
    bg: '#f3f8e7', bgDeep: '#e8f0d6',
  },
  berry: {
    purple: '#d6488e', purpleDk: '#a02560',
    green: '#7bc26a', greenDk: '#4f9241',
    yellow: '#ffb648', yellowDk: '#d18416',
    blue: '#6c8ee8', blueDk: '#3f5dbc',
    bg: '#fbecf2', bgDeep: '#f6dbe6',
  },
  ocean: {
    purple: '#2f9bb8', purpleDk: '#19708b',
    green: '#54c8a0', greenDk: '#2e9173',
    yellow: '#fcd34d', yellowDk: '#d99a08',
    blue: '#3e6fd1', blueDk: '#284896',
    bg: '#e8f4f5', bgDeep: '#d3eaed',
  },
};

export function buildColors(themeKey) {
  const p = PALETTES[themeKey] || PALETTES.classic;
  return {
    bg: p.bg, bgDeep: p.bgDeep,
    cardBg: '#ffffff',
    ink: '#2c2546', inkSoft: '#6a6485',
    purple: p.purple, purpleDk: p.purpleDk,
    green: p.green, greenDk: p.greenDk,
    yellow: p.yellow, yellowDk: p.yellowDk,
    blue: p.blue, blueDk: p.blueDk,
    pink: '#f49bb6',
    grey: '#d8d4c8', greyDk: '#9e9a8d',
  };
}

export let COLORS = buildColors('classic');

export function applyTheme(themeKey) {
  COLORS = buildColors(themeKey);
  return COLORS;
}

// Per-dog-color palette for placeholder portraits and color swatches.
export function dogPalette(color) {
  const map = {
    Golden: { bg: '#ffe2a8', hi: '#fff4d0', ring: '#e8a838', shadow: '#d18d1a' },
    Black: { bg: '#5a5870', hi: '#8a86a8', ring: '#3a374a', shadow: '#262338' },
    Brown: { bg: '#c98a5a', hi: '#e9b890', ring: '#a06432', shadow: '#7e4d22' },
    White: { bg: '#f4f0e4', hi: '#ffffff', ring: '#cfc8b4', shadow: '#a8a290' },
    Spotted: { bg: '#f0e6d8', hi: '#fff6e8', ring: '#9c8a70', shadow: '#76664f' },
    Grey: { bg: '#b9bfc6', hi: '#dde3ea', ring: '#7d8590', shadow: '#5b6470' },
    Tan: { bg: '#e8c699', hi: '#fadfb8', ring: '#b88a4e', shadow: '#8e6634' },
    Cream: { bg: '#f5e8c8', hi: '#fff5da', ring: '#cdb478', shadow: '#a48c52' },
    Red: { bg: '#e89a72', hi: '#f7c5a8', ring: '#b66238', shadow: '#8a4424' },
  };
  return map[color] || map.Tan;
}
