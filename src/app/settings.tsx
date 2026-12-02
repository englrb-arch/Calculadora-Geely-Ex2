import { useTranslation } from 'react-i18next';

import { EmptyState, Screen } from '@/shared/ui';

export default function SettingsScreen() {
  const { t } = useTranslation();
  return (
    <Screen>
      <EmptyState title={t('settings.emptyTitle')} message={t('settings.emptyMessage')} />
    </Screen>
  );
}
