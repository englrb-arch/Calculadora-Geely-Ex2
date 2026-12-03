import { useLocalSearchParams, useRouter } from 'expo-router';

import { ExpenseEditor } from '@/features/expenses';
import { ScrollScreen } from '@/shared/ui';

export default function EditExpenseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  // Opened directly (e.g. a web link), there is no history to go back to.
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/expenses'));
  return (
    <ScrollScreen>
      <ExpenseEditor expenseId={id} onDone={goBack} />
    </ScrollScreen>
  );
}
