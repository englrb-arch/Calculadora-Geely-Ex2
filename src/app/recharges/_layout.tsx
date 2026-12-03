import { Stack } from 'expo-router/stack';
import { useTranslation } from 'react-i18next';

import { colors } from '@/shared/ui';

export default function RechargesLayout() {
  const { t } = useTranslation();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="index" options={{ title: t('tabs.recharges') }} />
      <Stack.Screen name="new" options={{ title: t('recharges.newTitle') }} />
      <Stack.Screen name="[id]" options={{ title: t('recharges.editTitle') }} />
    </Stack>
  );
}
