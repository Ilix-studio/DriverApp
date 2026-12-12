import { StyleSheet, View } from 'react-native';

import { appConfig } from '@/config/app-config';
import { palette, radii, space } from '@/constants/tokens';

import { AppText } from './app-text';
import { Icon } from './icon';

/** Says plainly that the app is on sample data, so nobody mistakes a mock delivery for a real order. */
export function DemoNotice({ children }: { children: string }) {
  if (!appConfig.useMockData) return null;
  return (
    <View style={styles.notice} accessibilityRole="text">
      <Icon name="info" size={18} color="info" />
      <View style={styles.text}>
        <AppText variant="captionBold" color="info">
          Demo data
        </AppText>
        <AppText variant="caption" color="info">
          {children}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.sm,
    backgroundColor: palette.infoTint,
    borderRadius: radii.control,
    paddingHorizontal: space.md,
    paddingVertical: space.md,
  },
  text: { flex: 1, gap: 2 },
});
