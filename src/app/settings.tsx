import { CombustionReferenceSettings } from '@/features/dashboard';
import { useLowestRechargeOdometer } from '@/features/recharges';
import { VehicleSettings } from '@/features/vehicle';
import { ScrollScreen } from '@/shared/ui';

export default function SettingsScreen() {
  const lowestRechargeOdometerKm = useLowestRechargeOdometer();
  return (
    <ScrollScreen>
      <VehicleSettings maxInitialOdometerKm={lowestRechargeOdometerKm} />
      <CombustionReferenceSettings />
    </ScrollScreen>
  );
}
