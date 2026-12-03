import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { exportCsv } from '@/shared/lib/fileExport/exportCsv';
import { todayIsoDate } from '@/shared/lib/forms/dateInput';
import { AppText, Button } from '@/shared/ui';

import { expensesToCsvRows } from '../domain/expenseCsv';
import { useExpenses } from '../hooks/useExpenses';

/** Exports every expense as a CSV file (download on web, share sheet on mobile). */
export function ExportExpensesButton() {
  const { t } = useTranslation();
  const expenses = useExpenses();
  const exportFile = useMutation({
    mutationFn: () =>
      exportCsv(
        t('dataExport.expensesFileName'),
        todayIsoDate(),
        expensesToCsvRows(expenses.data ?? [], {
          headers: {
            date: t('dataExport.expenseHeaders.date'),
            category: t('dataExport.expenseHeaders.category'),
            amount: t('dataExport.expenseHeaders.amount'),
            description: t('dataExport.expenseHeaders.description'),
          },
          categoryLabel: (category) => t(`expenses.categories.${category}`),
        }),
      ),
  });
  const empty = (expenses.data?.length ?? 0) === 0;

  return (
    <>
      <Button
        label={t('dataExport.expenses')}
        variant="secondary"
        disabled={empty}
        loading={exportFile.isPending}
        accessibilityHint={empty ? t('dataExport.nothingToExport') : undefined}
        onPress={() => exportFile.mutate()}
      />
      {exportFile.isError && (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {t('dataExport.failed')}
        </AppText>
      )}
    </>
  );
}
