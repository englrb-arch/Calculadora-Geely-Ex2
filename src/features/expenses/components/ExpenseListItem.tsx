import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { formatCurrency, formatDate } from '@/shared/lib/format';
import { AppText, Card, spacing } from '@/shared/ui';

import type { Expense } from '../domain/expense';

export type ExpenseListItemProps = {
  expense: Expense;
  onPress: (id: string) => void;
};

export function ExpenseListItem({ expense, onPress }: ExpenseListItemProps) {
  const { t } = useTranslation();
  const date = formatDate(expense.date);
  const category = t(`expenses.categories.${expense.category}`);
  const amount = formatCurrency(expense.amountCents);
  const summary = [date, category, amount, expense.description].filter(Boolean).join(', ');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={summary}
      onPress={() => onPress(expense.id)}
      style={({ pressed }) => pressed && styles.pressed}>
      <Card>
        <View style={styles.row}>
          <AppText variant="subtitle">{date}</AppText>
          <AppText variant="subtitle">{amount}</AppText>
        </View>
        <AppText color="textMuted">{category}</AppText>
        {expense.description !== undefined && (
          <AppText variant="caption" color="textMuted">
            {expense.description}
          </AppText>
        )}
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
