export const themeTokens = {
  gradients: {
    hero: 'linear-gradient(135deg, oklch(0.12 0.02 240) 0%, oklch(0.18 0.03 240) 50%, oklch(0.14 0.025 220) 100%)',
    card: 'linear-gradient(180deg, oklch(0.16 0.025 240) 0%, oklch(0.14 0.02 240) 100%)',
    accent: 'linear-gradient(90deg, oklch(0.45 0.18 200) 0%, oklch(0.55 0.20 240) 100%)',
  },
  motion: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  riskColors: {
    investment: 'oklch(0.60 0.20 240)',
    market: 'oklch(0.65 0.18 200)',
    credit: 'oklch(0.55 0.22 280)',
  },
  spacing: {
    section: '6rem',
    sectionMobile: '3rem',
  },
} as const;
