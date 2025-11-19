import { StyleSheet } from 'react-native';

export const COLORS = {
  PRIMARY: '#0f4c75',      // Azul escuro (tema espacial)
  SECONDARY: '#b2c5ff',    // Azul claro
  ACCENT: '#ff6f61',       // Vermelho (para marcadores de destaque)
  BACKGROUND: '#f0f4f8',
  TEXT_DARK: '#333333',
  TEXT_LIGHT: '#ffffff',
  ERROR: '#c0392b',
};

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    backgroundColor: COLORS.PRIMARY,
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.ACCENT,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.TEXT_LIGHT,
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10
  },
});