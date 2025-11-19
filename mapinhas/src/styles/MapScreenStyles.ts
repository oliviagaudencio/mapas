import { StyleSheet } from 'react-native';
import { COLORS } from './GlobalStyles';

export const MapScreenStyles = StyleSheet.create({
  map: {
    flex: 1,
    width: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND,
  },
  loadingText: {
    marginTop: 10,
    color: COLORS.PRIMARY,
    fontSize: 16,
  },
  permissionDeniedTextContainer: {
    padding: 10,
    backgroundColor: COLORS.ERROR,
    width: '100%',
    alignItems: 'center',
  },
  permissionDeniedText: {
    color: COLORS.TEXT_LIGHT,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    padding: 10,
    backgroundColor: COLORS.PRIMARY,
    width: '100%',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.TEXT_LIGHT,
  },
});