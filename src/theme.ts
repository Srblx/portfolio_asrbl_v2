import { createTheme } from '@mui/material/styles'

export type ThemeMode = 'dark' | 'light'

const colors = {
  dark: {
    background: '#120C16',
    backgroundSoft: '#1B1120',
    surface: 'rgba(27,17,32,.72)',
    surfaceStrong: '#1B1120',
    text: '#F7F1F8',
    muted: '#C1B3C2',
    line: 'rgba(255,255,255,.18)',
    lineStrong: 'rgba(255,255,255,.34)',
    accent: '#5E0096',
    accentInk: '#F7F1F8',
    secondary: '#74E0B8',
    info: '#74E0B8',
    warning: '#9C386D',
    caret: '#74E0B8',
    caretOutline: '#5E0096',
  },
  light: {
    background: '#F7F1F8',
    backgroundSoft: '#E9DCE8',
    surface: 'rgba(0,0,0,.035)',
    surfaceStrong: '#FFFFFF',
    text: '#211625',
    muted: '#59485d',
    line: 'rgba(0,0,0,.11)',
    lineStrong: 'rgba(0,0,0,.2)',
    accent: '#5E0096',
    accentInk: '#ffffff',
    secondary: '#74E0B8',
    info: '#74E0B8',
    warning: '#9C386D',
    caret: '#74E0B8',
    caretOutline: '#5E0096',
  },
} as const

export function createPortfolioTheme(mode: ThemeMode) {
  const color = colors[mode]

  return createTheme({
    palette: {
      mode,
      primary: { main: color.accent, contrastText: color.accentInk },
      secondary: { main: color.secondary },
      info: { main: color.info },
      warning: { main: color.warning },
      background: { default: color.background, paper: color.surfaceStrong },
      text: { primary: color.text, secondary: color.muted },
      divider: color.line,
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: "'Manrope', system-ui, sans-serif",
      button: {
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        textTransform: 'uppercase',
        letterSpacing: '.08em',
        fontWeight: 400,
      },
    },
    components: {
      MuiButtonBase: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
          root: {
            '&:focus-visible': { outline: `2px solid ${color.accent}`, outlineOffset: 3 },
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true, disableRipple: true },
        styleOverrides: {
          root: {
            minHeight: 48,
            padding: '0 18px',
            borderRadius: 10,
            gap: 9,
            minWidth: 0,
            fontSize: 12,
            fontWeight: 400,
            lineHeight: 1.2,
            transition: 'transform .2s ease, border .2s ease, background .2s ease',
            '&:hover': { transform: 'translateY(-2px)' },
            '& .MuiButton-startIcon, & .MuiButton-endIcon': { margin: 0 },
          },
          outlined: {
            borderColor: color.line,
            background: color.surface,
            color: color.text,
            '&:hover': {
              borderColor: color.lineStrong,
              background: color.surface,
            },
          },
        },
        variants: [
          {
            props: { variant: 'contained', color: 'inherit' },
            style: {
              background: color.accentInk,
              color: color.accent,
              '&:hover': { background: color.accentInk },
            },
          },
        ],
      },
      MuiIconButton: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
          root: {
            minWidth: 42,
            height: 42,
            padding: '0 12px',
            border: `1px solid ${color.line}`,
            borderRadius: 10,
            background: `color-mix(in srgb, ${color.background} 86%, transparent)`,
            color: color.text,
            gap: 7,
            transition: 'border .2s ease, transform .2s ease, background .2s ease',
            '&:hover': {
              borderColor: color.lineStrong,
              background: `color-mix(in srgb, ${color.background} 86%, transparent)`,
              transform: 'translateY(-1px)',
            },
          },
        },
      },
      MuiLink: {
        defaultProps: { color: 'inherit', underline: 'none' },
        styleOverrides: {
          root: {
            '&:focus-visible': { outline: `2px solid ${color.accent}`, outlineOffset: 3 },
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          ':root': {
            '--bg': color.background,
            '--teal': mode==='light'?'#00634f':'#74e0b8',
            '--ink-accent': mode==='light'?'#5e0096':'#d5a5ff',
            '--bg-soft': color.backgroundSoft,
            '--surface': color.surface,
            '--surface-strong': color.surfaceStrong,
            '--text': color.text,
            '--muted': color.muted,
            '--line': color.line,
            '--line-strong': color.lineStrong,
            '--accent': color.accent,
            '--accent-ink': color.accentInk,
            '--secondary': color.secondary,
            '--info': color.info,
            '--warning': color.warning,
            '--caret': color.caret,
            '--caret-outline': color.caretOutline,
            '--max': '1240px',
            '--radius': '14px',
            fontSynthesis: 'none',
            textRendering: 'optimizeLegibility',
          },
          html: { scrollBehavior: 'smooth', background: color.background },
          body: {
            margin: 0,
            minWidth: '320px',
            overflowX: 'hidden',
            background: color.background,
            color: color.text,
          },
          'button, a': { WebkitTapHighlightColor: 'transparent' },
          '::selection': { background: color.accent, color: color.accentInk },
          '@media (prefers-reduced-motion: reduce)': {
            html: { scrollBehavior: 'auto' },
            '*, *::before, *::after': {
              animationDuration: '.01ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '.01ms !important',
            },
          },
        },
      },
    },
  })
}
