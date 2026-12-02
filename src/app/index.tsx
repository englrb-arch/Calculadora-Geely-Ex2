import { useTranslation } from 'react-i18next';

import { EmptyState, Screen } from '@/shared/ui';

export default function DashboardScreen() {
  const { t } = useTranslation();
  return (
    <Screen>
      <EmptyState title={t('dashboard.emptyTitle')} message={t('dashboard.emptyMessage')} />
    </Screen>
  );
}
