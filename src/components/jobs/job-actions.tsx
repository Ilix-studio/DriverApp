import { useState } from 'react';
import { Alert } from 'react-native';

import { Button } from '@/components/ui/button';
import type { IconName } from '@/components/ui/icon';
import { advanceDelivery } from '@/data/driver-api';
import type { Delivery, DeliveryStage } from '@/data/types';

const actions: Partial<Record<DeliveryStage, { label: string; icon: IconName }>> = {
  available: { label: 'Accept delivery', icon: 'arrow-right' },
  accepted: { label: 'Picked up from shop', icon: 'package' },
  picked_up: { label: 'Mark delivered', icon: 'check-circle' },
};

/** Whether the driver has a move to make on this delivery (a finished one has none). */
export const hasAction = (stage: DeliveryStage) => actions[stage] !== undefined;

export function JobActions({ delivery, size = 'md' }: { delivery: Delivery; size?: 'md' | 'lg' }) {
  const [busy, setBusy] = useState(false);
  const action = actions[delivery.stage];
  if (!action) return null;

  async function run() {
    setBusy(true);
    try {
      await advanceDelivery(delivery.id);
    } catch (e) {
      Alert.alert('Could not update', e instanceof Error ? e.message : 'Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button
      label={action.label}
      icon={action.icon}
      variant={delivery.stage === 'available' ? 'accent' : 'primary'}
      size={size}
      onPress={run}
      loading={busy}
    />
  );
}
