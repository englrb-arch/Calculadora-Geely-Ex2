import { useRouter } from 'expo-router';

import { RechargeEditor } from '@/features/recharges';
import { ScrollScreen } from '@/shared/ui';

export default function NewRechargeScreen() {
  const router = useRouter();
  // Opened directly (e.g. a web link), there is no history to go back to.
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/recharges'));
  return (
    <ScrollScreen>
      <RechargeEditor onDone={goBack} />
    </ScrollScreen>
  );
}
