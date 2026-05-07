export const Colors = {
  primary: '#D4A574',
  secondary: '#8FB8A0',
  accent: '#E8C4A0',
  background: '#FDF8F4',
  card: '#FFFFFF',
  text: '#3D2B1F',
  textSecondary: '#8C7C6B',
  success: '#7BA89A',
  warning: '#E8A87C',
  danger: '#D4837A',
  border: '#EDE4D8',
  overlay: 'rgba(61, 43, 31, 0.4)',
  shadow: 'rgba(61, 43, 31, 0.1)',
  tabInactive: '#C4B8AC',
} as const;

export const CategoryColors: Record<string, string> = {
  diet: '#E8A87C',
  exercise: '#8FB8A0',
  lifestyle: '#A8B8D4',
  prevention: '#D4A574',
  knowledge: '#C4A8D4',
  symptom: '#D4A8A8',
};

export const FontSize = {
  h1: 28,
  h2: 22,
  h3: 18,
  body: 16,
  small: 14,
  caption: 12,
} as const;

export const LineHeight = {
  h1: 42,
  h2: 34,
  h3: 28,
  body: 28,
  small: 22,
  caption: 18,
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 24,
  full: 999,
} as const;

export const Shadow = {
  card: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  subtle: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 1,
  },
} as const;
