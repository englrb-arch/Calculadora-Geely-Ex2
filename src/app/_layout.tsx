import '@/shared/config/env';
import '@/shared/lib/i18n';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { StatusBar } from 'expo-status-bar';
import type { ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';

import { AppProviders } from '@/bootstrap/AppProviders';
import { colors } from '@/shared/ui';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

function tabIcon(name: IconName) {
  return function TabIcon({ focused, size }: { focused: boolean; size: number }) {
    const color = focused ? colors.primary : colors.textMuted;
    return <MaterialCommunityIcons name={name} color={color} size={size} />;
  };
}

export default function RootLayout() {
  const { t } = useTranslation();

  return (
    <AppProviders>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          sceneStyle: { backgroundColor: colors.background },
        }}>
        <Tabs.Screen
          name="index"
          options={{ title: t('tabs.dashboard'), tabBarIcon: tabIcon('view-dashboard') }}
        />
        <Tabs.Screen
          name="recharges"
          options={{ title: t('tabs.recharges'), tabBarIcon: tabIcon('ev-station') }}
        />
        <Tabs.Screen
          name="expenses"
          options={{ title: t('tabs.expenses'), tabBarIcon: tabIcon('wallet') }}
        />
        <Tabs.Screen
          name="settings"
          options={{ title: t('tabs.settings'), tabBarIcon: tabIcon('cog') }}
        />
      </Tabs>
    </AppProviders>
  );
}
