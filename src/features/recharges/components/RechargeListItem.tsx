import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { formatCurrency, formatDate, formatNumber } from '@/shared/lib/format';
import { AppText, Card, spacing } from '@/shared/ui';

import type { Recharge } from '../domain/recharge';

export type RechargeListItemProps = {
  recharge: Recharge;
  onPress: (id: string) => void;
};

export function RechargeListItem({ recharge, onPress }: RechargeListItemProps) {
  const { t } = useTranslation();
  const date = formatDate(recharge.date);
  const location = t(`recharges.locations.${recharge.location}`);
  const energy = t('recharges.item.energy', { kwh: formatNumber(recharge.energyKwh, 1) });
  const odometer = t('recharges.item.odometer', { km: formatNumber(recharge.odometerKm) });
  const isFree = recharge.location === 'free';
  const cost = isFree ? t('recharges.item.free') : formatCurrency(recharge.costCents);
  const pricePerKwh = isFree
    ? null
    : t('recharges.item.pricePerKwh', {
        price: formatCurrency(Math.round(recharge.costCents / recharge.energyKwh)),
      });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[date, location, energy, cost, odometer].join(', ')}
      onPress={() => onPress(recharge.id)}
      style={({ pressed }) => pressed && styles.pressed}>
      <Card>
        <View style={styles.row}>
          <AppText variant="subtitle">{date}</AppText>
          <AppText variant="subtitle" color={isFree ? 'primary' : 'text'}>
            {cost}
          </AppText>
        </View>
        <View style={styles.row}>
          <AppText color="textMuted">
            {location} · {energy}
          </AppText>
          {pricePerKwh !== null && <AppText color="textMuted">{pricePerKwh}</AppText>}
        </View>
        <AppText variant="caption" color="textMuted">
          {odometer}
        </AppText>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  pressed: {
    opacity: 0.8,
  },
});
