/**
 * Therapeutic Design System
 * A calming, safe color palette for mental health & wellness applications
 */

export const TherapeuticColors = {
  // Primary: Soft Sage Green (calming, nature-inspired)
  sage50: '#F9FAF7',
  sage100: '#F0F3ED',
  sage200: '#DFE6D8',
  sage300: '#C8D5BF',
  sage400: '#A8BFA0',
  sage500: '#8BA87A', // Primary accent
  sage600: '#6F8F5F',
  sage700: '#5A7648',
  sage800: '#455037',
  sage900: '#2F3A22',

  // Secondary: Warm Lavender (soothing, gentle)
  lavender50: '#FBF9FD',
  lavender100: '#F5F0FB',
  lavender200: '#E9DFF5',
  lavender300: '#D9C5ED',
  lavender400: '#C4A5E0',
  lavender500: '#B390D9', // Secondary accent
  lavender600: '#9B70C8',
  lavender700: '#7D54B0',
  lavender800: '#624093',
  lavender900: '#452B70',

  // Tertiary: Warm Off-White (safe, clean background)
  cream50: '#FFFCF8',
  cream100: '#FEF9F4',
  cream200: '#FBF3E8',
  cream300: '#F8EDDCE8',
  cream400: '#F3E4D2',
  cream500: '#EDD9C4', // Warm background
  cream600: '#DFC4A8',
  cream700: '#C9AA8A',
  cream800: '#A8886C',
  cream900: '#7A624E',

  // Accent: Soft Ocean Blue (calming, safe)
  blue50: '#F6FAFE',
  blue100: '#EBF5FC',
  blue200: '#D6E9F7',
  blue300: '#B3D9F0',
  blue400: '#7FC3E8',
  blue500: '#5BA9DB', // Soft blue accent
  blue600: '#4087BF',
  blue700: '#2F66A0',
  blue800: '#1F4A7A',
  blue900: '#153354',

  // Semantic Colors
  success: '#6B9D7A', // Soft green for positive feedback
  warning: '#D4A574', // Warm gold for caution
  error: '#C08080', // Soft red for errors (not harsh)
  info: '#5BA9DB', // Soft blue for information

  // Neutral (for text, borders, subtle UI)
  neutral50: '#FAFAF9',
  neutral100: '#F5F5F4',
  neutral200: '#E7E5E4',
  neutral300: '#D6D3D1',
  neutral400: '#A6A6A3',
  neutral500: '#78756F',
  neutral600: '#57534E',
  neutral700: '#44403C',
  neutral800: '#292524',
  neutral900: '#1C1917',

  // Special
  white: '#FFFFFF',
  transparent: 'transparent',
};

export const TherapeuticTypography = {
  // Font Families (using system fonts for safety)
  fontFamily: {
    regular: 'System',
    semibold: 'System',
    bold: 'System',
  },

  // Font Sizes (large, readable, accessible)
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  },

  // Line Heights (generous spacing for readability)
  lineHeight: {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  // Letter Spacing (subtle, open feel)
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
};

export const TherapeuticSpacing = {
  px: 1,
  '0.5': 2,
  '1': 4,
  '1.5': 6,
  '2': 8,
  '2.5': 10,
  '3': 12,
  '3.5': 14,
  '4': 16,
  '5': 20,
  '6': 24,
  '7': 28,
  '8': 32,
  '9': 36,
  '10': 40,
  '12': 48,
  '14': 56,
  '16': 64,
};

export const TherapeuticShadows = {
  none: 'none',
  sm: {
    shadowColor: TherapeuticColors.neutral900,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: TherapeuticColors.neutral900,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: TherapeuticColors.neutral900,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  xl: {
    shadowColor: TherapeuticColors.neutral900,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.13,
    shadowRadius: 25,
    elevation: 8,
  },
};

export const TherapeuticBorderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
};

/**
 * Design tokens export
 */
export const designTokens = {
  colors: TherapeuticColors,
  typography: TherapeuticTypography,
  spacing: TherapeuticSpacing,
  shadows: TherapeuticShadows,
  borderRadius: TherapeuticBorderRadius,
};

export default designTokens;
