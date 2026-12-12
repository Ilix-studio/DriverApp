import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { palette, radii, space, type PaletteColor } from '@/constants/tokens';
import type { Delivery } from '@/data/types';

type StopState = 'next' | 'later' | 'done';

const stopColors: Record<StopState, { bg: PaletteColor; fg: PaletteColor }> = {
  next: { bg: 'brand', fg: 'onBrand' },
  later: { bg: 'neutralTint', fg: 'textMuted' },
  done: { bg: 'successTint', fg: 'success' },
};

function Stop({
  icon,
  state,
  label,
  title,
  detail,
  leg,
  last = false,
  compact,
}: {
  icon: IconName;
  state: StopState;
  label: string;
  title: string;
  detail: string;
  /** How far and how long to this stop, when the backend could estimate it. */
  leg?: string;
  last?: boolean;
  compact: boolean;
}) {
  const c = stopColors[state];
  return (
    <View style={styles.stop}>
      <View style={styles.rail}>
        <View style={[styles.dot, { backgroundColor: palette[c.bg] }]}>
          <Icon name={state === 'done' ? 'check' : icon} size={15} color={c.fg} strokeWidth={2.2} />
        </View>
        {last ? null : <View style={styles.line} />}
      </View>
      <View style={[styles.text, !last && styles.textGap]}>
        <AppText variant="eyebrow" color={state === 'next' ? 'brand' : 'textFaint'}>
          {label}
        </AppText>
        <AppText variant="bodyBold" numberOfLines={1}>
          {title}
        </AppText>
        <AppText variant="caption" color="textMuted" numberOfLines={compact ? 1 : undefined}>
          {detail}
        </AppText>
        {leg && state !== 'done' ? (
          <View style={styles.leg}>
            <Icon name="navigation" size={12} color="brand" />
            <AppText variant="label" color="brand">
              {leg}
            </AppText>
          </View>
        ) : null}
      </View>
    </View>
  );
}

/**
 * Pick-up and drop-off joined by a line, with the next stop in brand colour and a finished one ticked.
 * `compact` keeps each stop to one line of detail, for list cards. Each stop still ahead shows how far and
 * how long it is, from the backend's estimate.
 */
export function Route({ delivery, compact = false }: { delivery: Delivery; compact?: boolean }) {
  const pickedUp = delivery.stage === 'picked_up' || delivery.stage === 'delivered';
  const delivered = delivery.stage === 'delivered';
  const { toShop, toCustomer } = delivery.trip ?? {};
  return (
    <View>
      <Stop
        icon="store"
        state={pickedUp ? 'done' : 'next'}
        label="Pick up"
        title={delivery.shopName}
        detail={delivery.shopArea}
        leg={toShop ? `${toShop.km} km · ${toShop.minutes} min from you` : undefined}
        compact={compact}
      />
      <Stop
        icon="pin"
        state={delivered ? 'done' : pickedUp ? 'next' : 'later'}
        label="Drop off"
        title={delivery.customerName}
        detail={delivery.address}
        leg={toCustomer ? `${toCustomer.km} km · ${toCustomer.minutes} min ride` : undefined}
        compact={compact}
        last
      />
    </View>
  );
}

const DOT = 28;

const styles = StyleSheet.create({
  stop: { flexDirection: 'row', gap: space.md },
  rail: { width: DOT, alignItems: 'center' },
  dot: { width: DOT, height: DOT, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  line: { flex: 1, width: 2, minHeight: space.md, marginVertical: space.xs, borderRadius: 1, backgroundColor: palette.border },
  text: { flex: 1, minWidth: 0, gap: 1, paddingTop: space.xxs },
  textGap: { paddingBottom: space.md },
  leg: { flexDirection: 'row', alignItems: 'center', gap: space.xs, marginTop: space.xxs },
});
