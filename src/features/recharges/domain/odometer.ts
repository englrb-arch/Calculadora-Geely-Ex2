export type OdometerReading = {
  id?: string;
  date: string;
  odometerKm: number;
};

export type OdometerIssue = {
  code: 'belowInitial' | 'belowPrevious' | 'aboveNext';
  limitKm: number;
};

/**
 * Checks that a reading fits the readings already recorded: it can't go below the initial odometer,
 * below a reading from an earlier day, or above a reading from a later day. Readings from the same
 * day are not compared, since their order within the day is unknown.
 */
export function validateOdometerReading(
  reading: OdometerReading,
  others: readonly OdometerReading[],
  initialOdometerKm: number,
): OdometerIssue | null {
  if (reading.odometerKm < initialOdometerKm) {
    return { code: 'belowInitial', limitKm: initialOdometerKm };
  }

  const comparable = others.filter((other) => reading.id === undefined || other.id !== reading.id);
  const earlier = comparable.filter((other) => other.date < reading.date);
  const later = comparable.filter((other) => other.date > reading.date);

  // With no earlier/later readings these are -Infinity/Infinity, so the checks below pass.
  const previousMax = Math.max(...earlier.map((other) => other.odometerKm));
  if (reading.odometerKm < previousMax) {
    return { code: 'belowPrevious', limitKm: previousMax };
  }

  const nextMin = Math.min(...later.map((other) => other.odometerKm));
  if (reading.odometerKm > nextMin) {
    return { code: 'aboveNext', limitKm: nextMin };
  }

  return null;
}
