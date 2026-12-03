import { useLocalSearchParams, useRouter } from 'expo-router';

import { RechargeEditor } from '@/features/recharges';
import { ScrollScreen } from '@/shared/ui';

export default function EditRechargeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  // Opened directly (e.g. a web link), there is no history to go back to.
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/recharges'));
  return (
    <ScrollScreen>
      <RechargeEditor rechargeId={id} onDone={goBack} />
    </ScrollScreen>
  );
}
