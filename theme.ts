// Task 4: design tokens (palette taken from the screenshot's dark green UI)
export const theme = {
  colors: {
    bg: '#121614',
    surface: '#1B2420',
    card: '#26382F',
    border: '#2E3B34',
    text: '#FFFFFF',
    textMuted: '#9AA8A0',
    accent: '#7BD389',
    accentBg: '#2F4A38',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 8, md: 16, lg: 24, pill: 999 },
  typography: {
    title: { fontSize: 22, fontWeight: '700' as const },
    body: { fontSize: 14, fontWeight: '400' as const },
    caption: { fontSize: 12, fontWeight: '400' as const },
  },
  shadow: {
    card: {
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8 },
      android: { elevation: 6 },
    },
  },
} as const;

export type Theme = typeof theme;
