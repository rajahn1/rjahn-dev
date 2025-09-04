// theme.ts
export const theme = {
  background: "var(--color-background)",
  foreground: "var(--color-foreground)",
  white: "#f2f2f2",
  greenMain: "#00ea84",
  graySubtitle: "#b0b0b0",
  bgMain: "#1e1e1f",
  purple: "#9d00ff",
  greenDark: "#00a65d",
  bgFaq: "#222222",
  bgContact: "#2a2a2b",
} as const;

export type ThemeColors = typeof theme;
