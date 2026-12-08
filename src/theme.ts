import { StyleSheet, TextStyle } from 'react-native';

export const colors = {
  primary900: '#243B75',
  primary700: '#3156A3',
  primary500: '#4778D8',
  primary100: '#E8EEF9',
  accent500: '#35B8C9',
  accent50: '#E6F7FA',
  bg: '#F7F8FC',
  surface: '#FFFFFF',
  text: '#182230',
  textSecondary: '#667085',
  textTertiary: '#667085',
  accentInk: '#0F6E78',
  border: '#E4E7EC',
  success: '#16A36A',
  success50: '#E7F7F0',
  warning: '#E9A23B',
  warning50: '#FDF4E7',
  warningInk: '#8A5A14',
  error: '#D94C4C',
  error50: '#FCECEC',
  info: '#3478CF',
  room: '#EDF1F8',
  roomBorder: '#DDE4F0',
  corridor: '#E6F7FA',
  planBg: '#F2F5FB',
  divider: '#EEF1F6',
  scrim: 'rgba(24,34,48,0.55)',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 };
export const radius = { sm: 8, md: 12, lg: 16, xl: 24, pill: 999 };

export const fonts = {
  display: 'PlusJakartaSans_800ExtraBold',
  heading: 'PlusJakartaSans_700Bold',
  headingSm: 'PlusJakartaSans_700Bold',
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const type = StyleSheet.create({
  display: { fontFamily: fonts.display, fontSize: 48, lineHeight: 52, color: '#FFFFFF' },
  h1: { fontFamily: fonts.display, fontSize: 26, lineHeight: 32, letterSpacing: -0.4, color: colors.text } as TextStyle,
  h2: { fontFamily: fonts.heading, fontSize: 20, lineHeight: 26, color: colors.text },
  h3: { fontFamily: fonts.heading, fontSize: 17, lineHeight: 22, color: colors.text },
  section: { fontFamily: fonts.heading, fontSize: 15, lineHeight: 20, color: colors.text },
  body: { fontFamily: fonts.body, fontSize: 13, lineHeight: 20, color: colors.textSecondary },
  bodyInk: { fontFamily: fonts.body, fontSize: 13, lineHeight: 20, color: colors.text },
  bodySm: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 17, color: colors.textSecondary },
  caption: { fontFamily: fonts.body, fontSize: 10.5, lineHeight: 15, color: colors.textSecondary },
  micro: { fontFamily: fonts.body, fontSize: 9.5, lineHeight: 13, color: colors.textTertiary },
  label: { fontFamily: fonts.semibold, fontSize: 11, lineHeight: 15, color: colors.textSecondary },
  button: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 20, color: '#FFFFFF' },
  eyebrow: { fontFamily: fonts.semibold, fontSize: 9.5, lineHeight: 13, letterSpacing: 1.1, color: colors.textTertiary },
});

export const shadow = {
  card: {
    shadowColor: '#182230',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  floating: {
    shadowColor: '#182230',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  sheet: {
    shadowColor: '#182230',
    shadowOpacity: 0.16,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
};
