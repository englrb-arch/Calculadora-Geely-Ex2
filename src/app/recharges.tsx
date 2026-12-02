import { useTranslation } from 'react-i18next';

import { EmptyState, Screen } from '@/shared/ui';

export default function RechargesScreen() {
  const { t } = useTranslation();
  return (
    <Screen>
      <EmptyState title={t('recharges.emptyTitle')} message={t('recharges.emptyMessage')} />
    </Screen>
  );
}
