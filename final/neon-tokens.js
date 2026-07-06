/**
 * Neon.ai design tokens — single source for Tailwind @theme and MD3 bridge.
 * Import in tailwind.css via @theme inline or duplicate values in CSS.
 */

export const NEON_TOKENS_DARK = {
  primary: '#814AC8',
  onPrimary: '#FFFFFF',
  primaryContainer: '#2D1F45',
  onPrimaryContainer: '#E8DEFF',
  secondary: '#CCCCFF',
  onSecondary: '#1A1B22',
  secondaryContainer: '#1A2E38',
  onSecondaryContainer: '#FFFFFF',
  tertiary: '#22ADD8',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#123540',
  onTertiaryContainer: '#B8EEFF',
  error: '#FF3B30',
  onError: '#FFFFFF',
  errorContainer: '#4A1512',
  onErrorContainer: '#FFDAD6',
  surfaceDim: '#0D0E12',
  surface: '#12141A',
  surfaceBright: '#161820',
  surfaceContainerLowest: '#0A0B0F',
  surfaceContainerLow: '#161820',
  surfaceContainer: '#0D0D0D',
  surfaceContainerHigh: '#22252E',
  surfaceContainerHighest: '#282B36',
  onSurface: '#F8F9FA',
  onSurfaceVariant: '#CCCCFF',
  outline: 'rgba(255, 255, 255, 0.10)',
  outlineVariant: 'rgba(204, 204, 255, 0.10)',
  /** Outlined/text/elevated button labels and icons on dark surfaces */
  actionEmphasis: '#FFFFFF',
  /** iMessage-style chat bubble defaults (dark) */
  chatBubbleAgent: '#3A3A3C',
  chatBubbleAgentOn: '#FFFFFF',
  chatBubbleUser: '#0A84FF',
  chatBubbleUserOn: '#FFFFFF',
  composerSurface: '#22252E',
  composerOnSurface: '#F8F9FA',
  composerBorder: 'rgba(204, 204, 255, 0.10)',
  composerPlaceholder: '#CCCCFF',
}

export const NEON_TOKENS_LIGHT = {
  primary: '#814AC8',
  onPrimary: '#FFFFFF',
  primaryContainer: '#F3EBFF',
  onPrimaryContainer: '#4A2D73',
  secondary: '#6B6BA8',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#E8E8F5',
  onSecondaryContainer: '#2D2D4A',
  tertiary: '#22ADD8',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#D0F0FA',
  onTertiaryContainer: '#0A3D4D',
  error: '#FF3B30',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#690005',
  surfaceDim: '#E8E8ED',
  surface: '#FFFFFF',
  surfaceBright: '#FFFFFF',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F5F5F7',
  surfaceContainer: '#F2F2F7',
  surfaceContainerHigh: '#E5E5EA',
  surfaceContainerHighest: '#D1D1D6',
  onSurface: '#1A1B22',
  onSurfaceVariant: '#5C5C7A',
  outline: 'rgba(0, 0, 0, 0.12)',
  outlineVariant: 'rgba(129, 74, 200, 0.12)',
  actionEmphasis: '#814AC8',
  chatBubbleAgent: '#E9E9EB',
  chatBubbleAgentOn: '#000000',
  chatBubbleUser: '#0A84FF',
  chatBubbleUserOn: '#FFFFFF',
  composerSurface: '#F2F2F7',
  composerOnSurface: '#1A1B22',
  composerBorder: 'rgba(0, 0, 0, 0.12)',
  composerPlaceholder: '#8E8E93',
}

/** @deprecated Use NEON_TOKENS_DARK or NEON_TOKENS_BY_THEME */
export const NEON_TOKENS = NEON_TOKENS_DARK

export const NEON_TOKENS_BY_THEME = {
  dark: NEON_TOKENS_DARK,
  light: NEON_TOKENS_LIGHT,
}
