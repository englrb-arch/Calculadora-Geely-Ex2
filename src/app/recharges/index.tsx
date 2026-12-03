import { useRouter } from 'expo-router';

import { RechargesOverview } from '@/features/recharges';

export default function RechargesScreen() {
  const router = useRouter();
  return (
    <RechargesOverview
      onAdd={() => router.push('/recharges/new')}
      onSelect={(id) => router.push({ pathname: '/recharges/[id]', params: { id } })}
      onSetupVehicle={() => router.navigate('/settings')}
    />
  );
}
