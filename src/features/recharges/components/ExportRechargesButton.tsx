import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { exportCsv } from '@/shared/lib/fileExport/exportCsv';
import { todayIsoDate } from '@/shared/lib/forms/dateInput';
import { AppText, Button } from '@/shared/ui';

import { rechargesToCsvRows } from '../domain/rechargeCsv';
import { useRecharges } from '../hooks/useRecharges';

/** Exports every recharge as a CSV file (download on web, share sheet on mobile). */
export function ExportRechargesButton() {
  const { t } = useTranslation();
  const recharges = useRecharges();
  const exportFile = useMutation({
    mutationFn: () =>
      exportCsv(
        t('dataExport.rechargesFileName'),
        todayIsoDate(),
        rechargesToCsvRows(recharges.data ?? [], {
          headers: {
            date: t('dataExport.rechargeHeaders.date'),
            location: t('dataExport.rechargeHeaders.location'),
            energy: t('dataExport.rechargeHeaders.energy'),
            cost: t('dataExport.rechargeHeaders.cost'),
            pricePerKwh: t('dataExport.rechargeHeaders.pricePerKwh'),
            odometer: t('dataExport.rechargeHeaders.odometer'),
            startPercent: t('dataExport.rechargeHeaders.startPercent'),
            endPercent: t('dataExport.rechargeHeaders.endPercent'),
          },
          locationLabel: (location) => t(`recharges.locations.${location}`),
        }),
      ),
  });
  const empty = (recharges.data?.length ?? 0) === 0;

  return (
    <>
      <Button
        label={t('dataExport.recharges')}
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
