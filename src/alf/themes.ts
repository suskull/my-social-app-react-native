export const themes = {
  light: {
    palette: {
      primary_500: '#0085ff',
    },
    atoms: {
      bg: { backgroundColor: '#ffffff' },
      bg_contrast_200: { backgroundColor: '#f3f4f6' },
      text: { color: '#1a1a2e' },
      text_contrast_500: { color: '#374151' },
      text_contrast_600: { color: '#6b7280' },
      border: { borderColor: '#e5e7eb' },
    },
  },
  dark: {
    palette: {
      primary_500: '#0085ff',
    },
    atoms: {
      bg: { backgroundColor: '#000000' },
      bg_contrast_200: { backgroundColor: '#111111' },
      text: { color: '#ffffff' },
      text_contrast_500: { color: '#d1d5db' },
      text_contrast_600: { color: '#9ca3af' },
      border: { borderColor: '#374151' },
    },
  },
} as const;

export type ThemeName = 'light' | 'dark';
export type Theme = typeof themes.light | typeof themes.dark;
