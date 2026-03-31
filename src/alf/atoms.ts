import { StyleSheet } from 'react-native';
import { space, borderRadius } from './tokens';

export const atoms = StyleSheet.create({
  flex_1: { flex: 1 },
  flex_row: { flexDirection: 'row' },
  flex_col: { flexDirection: 'column' },
  items_center: { alignItems: 'center' },
  justify_center: { justifyContent: 'center' },
  p_sm: { padding: space.sm },
  p_lg: { padding: space.lg },
  gap_sm: { gap: space.sm },
  gap_md: { gap: space.md },
  rounded_full: { borderRadius: borderRadius.full },
  w_full: { width: '100%' },
  overflow_hidden: { overflow: 'hidden' },
});
