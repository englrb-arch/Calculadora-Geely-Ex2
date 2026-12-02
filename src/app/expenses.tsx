import { useTranslation } from 'react-i18next';

import { EmptyState, Screen } from '@/shared/ui';

export default function ExpensesScreen() {
  const { t } = useTranslation();
  return (
    <Screen>
      <EmptyState title={t('expenses.emptyTitle')} message={t('expenses.emptyMessage')} />
    </Screen>
  );
}
