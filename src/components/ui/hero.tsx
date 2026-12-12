import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette, radii, space } from '@/constants/tokens';

import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

/**
 * The brand-coloured band at the top of Home and the sign-in screens. It draws under the status bar, so
 * the screen using it hides its navigation header.
 */
export function Hero({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.hero, { paddingTop: insets.top + space.lg }]}>
      {/* Two soft rings, for depth. */}
      <View style={[styles.ring, styles.ringLarge]} />
      <View style={[styles.ring, styles.ringSmall]} />
      {children}
    </View>
  );
}

/** The sign-in header: the app's mark, its name and one line on what it is for. */
export function AuthHero({ icon, title, subtitle }: { icon: IconName; title: string; subtitle: string }) {
  return (
    <Hero>
      <View style={styles.mark}>
        <Icon name={icon} size={28} color="accentInk" />
      </View>
      <View style={styles.authText}>
        <AppText variant="hero" color="onBrand">
          {title}
        </AppText>
        <AppText variant="body" color="onBrandMuted">
          {subtitle}
        </AppText>
      </View>
    </Hero>
  );
}

/** A figure on the hero band: icon, value, and what it counts. */
export function HeroStat({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Icon name={icon} size={18} color="onBrandMuted" />
      <AppText variant="cardTitle" color="onBrand" numberOfLines={1}>
        {value}
      </AppText>
      <AppText variant="label" color="onBrandMuted" numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: palette.brandDeep,
    paddingHorizontal: space.gutter,
    paddingBottom: space.xl,
    gap: space.lg,
    borderBottomLeftRadius: radii.sheet,
    borderBottomRightRadius: radii.sheet,
    overflow: 'hidden',
  },
  ring: { position: 'absolute', borderRadius: radii.full, backgroundColor: palette.onBrandFaint },
  ringLarge: { width: 260, height: 260, top: -90, right: -80 },
  ringSmall: { width: 140, height: 140, bottom: -60, left: -40 },
  mark: {
    width: 56,
    height: 56,
    borderRadius: radii.card,
    backgroundColor: palette.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: space.sm,
  },
  authText: { gap: space.xs, paddingBottom: space.sm },
  stat: {
    flex: 1,
    minWidth: 0,
    gap: 2,
    padding: space.md,
    borderRadius: radii.control,
    backgroundColor: palette.onBrandSubtle,
  },
});
