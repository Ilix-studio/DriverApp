import { Link, router } from 'expo-router';
import { Alert, Pressable, StyleSheet, Switch, View } from 'react-native';

import { JobCard } from '@/components/jobs/job-card';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DemoNotice } from '@/components/ui/demo-notice';
import { EmptyState } from '@/components/ui/empty-state';
import { Hero, HeroStat } from '@/components/ui/hero';
import { Icon } from '@/components/ui/icon';
import { IconBadge } from '@/components/ui/icon-badge';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { formatMoney } from '@/config/app-config';
import { palette, radii, space } from '@/constants/tokens';
import { setOnline } from '@/data/driver-api';
import { useSession } from '@/data/session';
import type { Delivery } from '@/data/types';
import { useDashboard } from '@/hooks/use-driver';
import { timeAgo } from '@/utils/time';

function greeting(hour = new Date().getHours()) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

async function toggle(next: boolean) {
  try {
    await setOnline(next);
  } catch (e) {
    Alert.alert('Could not update', e instanceof Error ? e.message : 'Try again.');
  }
}

function OnlineSwitch({ online }: { online: boolean }) {
  return (
    <View style={styles.online}>
      <View style={[styles.liveDot, { backgroundColor: online ? palette.live : palette.onBrandMuted }]} />
      <AppText variant="captionBold" color="onBrand">
        {online ? 'Online' : 'Offline'}
      </AppText>
      <Switch
        accessibilityLabel="Online"
        value={online}
        onValueChange={toggle}
        trackColor={{ true: palette.accent, false: palette.onBrandSubtle }}
        thumbColor={palette.onBrand}
      />
    </View>
  );
}

function RecentRow({ delivery }: { delivery: Delivery }) {
  return (
    <Link href={{ pathname: '/job/[id]', params: { id: delivery.id } }} asChild>
      <Pressable accessibilityRole="link" className="active:opacity-70" style={styles.recent}>
        <IconBadge name="check-circle" tone="success" size={36} round />
        <View style={styles.fill}>
          <AppText variant="bodyBold" numberOfLines={1}>
            {delivery.customerName}
          </AppText>
          <AppText variant="caption" color="textMuted">
            {delivery.number} · {timeAgo(delivery.deliveredAt)}
          </AppText>
        </View>
        <AppText variant="bodyBold" color="success">
          +{formatMoney(delivery.payoutMinor)}
        </AppText>
      </Pressable>
    </Link>
  );
}

export default function HomeScreen() {
  const { online, active, available, done, doneToday, earnedMinor, earnedTodayMinor } = useDashboard();
  const { name } = useSession();
  const waiting = online ? available.length : 0;
  const recent = done.slice(0, 3);

  const hero = (
    <Hero>
      <View style={styles.heroTop}>
        <Avatar name={name ?? 'Driver'} onBrand />
        <View style={styles.fill}>
          <AppText variant="caption" color="onBrandMuted">
            {greeting()}
          </AppText>
          <AppText variant="h2" color="onBrand" numberOfLines={1}>
            {(name ?? 'driver').split(' ')[0]}
          </AppText>
        </View>
        <OnlineSwitch online={online} />
      </View>
      <View style={styles.earned}>
        <AppText variant="eyebrow" color="onBrandMuted">
          Earned today
        </AppText>
        <AppText variant="display" color="onBrand">
          {formatMoney(earnedTodayMinor)}
        </AppText>
      </View>
      <View style={styles.stats}>
        <HeroStat icon="check-circle" label="Done today" value={String(doneToday.length)} />
        <HeroStat icon="hourglass" label="Waiting" value={String(waiting)} />
        <HeroStat icon="wallet" label="All time" value={formatMoney(earnedMinor)} />
      </View>
    </Hero>
  );

  return (
    <Screen top={hero}>
      <DemoNotice>These deliveries are samples, not real orders. Nothing you do here reaches a shop or customer.</DemoNotice>

      {active ? (
        <>
          <SectionHeader title="Current delivery" />
          <JobCard delivery={active} />
        </>
      ) : !online ? (
        <EmptyState icon="power" title="You're offline" body="Go online to start receiving deliveries from shops near you.">
          <Button label="Go online" icon="arrow-right" onPress={() => void toggle(true)} />
        </EmptyState>
      ) : waiting > 0 ? (
        <Card style={styles.waiting}>
          <View style={styles.waitingTop}>
            <IconBadge name="bike" tone="accent" size={48} />
            <View style={styles.fill}>
              <AppText variant="cardTitle">
                {waiting} {waiting === 1 ? 'delivery' : 'deliveries'} waiting
              </AppText>
              <AppText variant="caption" color="textMuted">
                The first driver to accept gets it.
              </AppText>
            </View>
          </View>
          <Button label="See deliveries" icon="arrow-right" variant="accent" onPress={() => router.push('/jobs')} />
        </Card>
      ) : (
        <EmptyState
          icon="bike"
          tone="brand"
          title="No deliveries right now"
          body="Stay online. New orders appear here as shops mark them ready."
        />
      )}

      {recent.length > 0 ? (
        <>
          <SectionHeader
            title="Recent drops"
            right={
              <Link href="/profile" asChild>
                <Pressable accessibilityRole="link" className="active:opacity-60" style={styles.seeAll}>
                  <AppText variant="captionBold" color="brand">
                    Earnings
                  </AppText>
                  <Icon name="chevron-right" size={16} color="brand" />
                </Pressable>
              </Link>
            }
          />
          <Card style={styles.recentCard}>
            {recent.map((d, i) => (
              <View key={d.id} style={i > 0 && styles.divided}>
                <RecentRow delivery={d} />
              </View>
            ))}
          </Card>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, minWidth: 0 },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  online: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingLeft: space.md,
    paddingRight: space.xs,
    paddingVertical: space.xs,
    borderRadius: radii.full,
    backgroundColor: palette.onBrandSubtle,
  },
  liveDot: { width: 8, height: 8, borderRadius: radii.full },
  earned: { gap: space.xxs },
  stats: { flexDirection: 'row', gap: space.sm },
  waiting: { gap: space.lg },
  waitingTop: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 2, minHeight: 32 },
  recentCard: { paddingVertical: space.xs, gap: 0 },
  recent: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md },
  divided: { borderTopWidth: 1, borderTopColor: palette.hairline },
});
