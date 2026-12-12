import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { palette, radii, space } from '@/constants/tokens';

import { AppText } from './app-text';

/** A section title, with an optional count bubble and something on the right (a link, a chip). */
export function SectionHeader({ title, count, right }: { title: string; count?: number; right?: ReactNode }) {
  return (
    <View style={styles.row}>
      <AppText variant="cardTitle">{title}</AppText>
      {count != null && count > 0 ? (
        <View style={styles.count}>
          <AppText variant="pill" color="onBrand">
            {count}
          </AppText>
        </View>
      ) : null}
      <View style={styles.fill} />
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.xs },
  count: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: radii.full,
    backgroundColor: palette.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: { flex: 1 },
});
