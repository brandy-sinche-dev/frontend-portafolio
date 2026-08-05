/**
 * Design tokens del sistema visual.
 * Fuente de verdad: design/DESIGN.md
 *
 * Estos valores duplican los definidos en globals.css @theme
 * para uso programático en JavaScript (animaciones, canvas, etc.)
 */

export const COLORS = {
  // Neon accents
  neonBlue:   '#00dbe7',
  neonPurple: '#bc13fe',

  // Primary (Electric Cyan)
  primary:          '#e1fdff',
  primaryContainer: '#00f2ff',
  primaryFixed:     '#74f5ff',
  primaryFixedDim:  '#00dbe7',

  // Secondary (Neon Purple)
  secondary:          '#ebb2ff',
  secondaryContainer: '#b600f8',

  // Surfaces
  background:               '#050505',
  surface:                  '#12131a',
  surfaceContainerLowest:   '#0c0e14',
  surfaceContainerLow:      '#1a1b22',
  surfaceContainer:         '#1e1f26',
  surfaceContainerHigh:     '#282a31',

  // Text
  onSurface:        '#e2e1eb',
  onSurfaceVariant: '#b9cacb',

  // Borders
  outline:        '#849495',
  outlineVariant: '#3a494b',
} as const

export const FONTS = {
  orbitron:    "'Orbitron', sans-serif",
  spaceGrotesk:"'Space Grotesk', sans-serif",
  jetbrains:   "'JetBrains Mono', monospace",
  inter:       "'Inter', sans-serif",
} as const

export const BREAKPOINTS = {
  mobile:  768,
  tablet:  1024,
  desktop: 1280,
} as const
