import { useState } from 'react';

import { JobCard } from '@/components/jobs/job-card';
import { EmptyState } from '@/components/ui/empty-state';
import type { IconName } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { Segmented } from '@/components/ui/segmented';
import { useDashboard } from '@/hooks/use-driver';

type Tab = 'available' | 'mine' | 'done';

export default function JobsScreen() {
  const { online, active, available, done } = useDashboard();
  const [tab, setTab] = useState<Tab>('available');

  const list = tab === 'available' ? (online ? available : []) : tab === 'mine' ? (active ? [active] : []) : done;
  const empty: { icon: IconName; title: string; body: string } =
    tab === 'available' && !online
      ? { icon: 'power', title: "You're offline", body: 'Go online on the Home tab to see deliveries.' }
      : tab === 'available'
        ? { icon: 'hourglass', title: 'Nothing waiting', body: 'New orders appear here when shops mark them ready.' }
        : tab === 'mine'
          ? { icon: 'bike', title: 'No delivery in progress', body: 'Accept one from the Available tab.' }
          : { icon: 'check-circle', title: 'No completed deliveries', body: 'Deliveries you finish are listed here.' };

  return (
    <Screen>
      <Segmented
        segments={[
          { key: 'available', label: 'Available', count: online ? available.length : 0 },
          { key: 'mine', label: 'Current', count: active ? 1 : 0 },
          { key: 'done', label: 'Done', count: done.length },
        ]}
        value={tab}
        onChange={setTab}
      />
      {list.length === 0 ? (
        <EmptyState icon={empty.icon} title={empty.title} body={empty.body} />
      ) : (
        list.map((d) => <JobCard key={d.id} delivery={d} />)
      )}
    </Screen>
  );
}
