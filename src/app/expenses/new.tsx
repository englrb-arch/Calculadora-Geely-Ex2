import { useRouter } from 'expo-router';

import { ExpenseEditor } from '@/features/expenses';
import { ScrollScreen } from '@/shared/ui';

export default function NewExpenseScreen() {
  const router = useRouter();
  // Opened directly (e.g. a web link), there is no history to go back to.
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/expenses'));
  return (
    <ScrollScreen>
      <ExpenseEditor onDone={goBack} />
    </ScrollScreen>
  );
}
