const thousandsGrouped = /^\d{1,3}(\.\d{3})+$/;
const plainDecimal = /^\d+(\.\d+)?$/;

/**
 * Reads a non-negative decimal typed the Brazilian way ("39,4", "1.250,5") or with a dot
 * ("39.4"). Without a comma, a dot followed by groups of exactly three digits ("1.250") is read
 * as a thousands separator, matching how Brazilians write large numbers.
 */
export function parseDecimalInput(text: string): number | null {
  let normalized = text.replace(/\s/g, '');
  if (normalized.includes(',')) {
    normalized = normalized.replace(/\./g, '').replace(',', '.');
  } else if (thousandsGrouped.test(normalized)) {
    normalized = normalized.replace(/\./g, '');
  }
  return plainDecimal.test(normalized) ? Number(normalized) : null;
}

/** Reads a non-negative whole number, accepting dots as thousands separators ("15.200"). */
export function parseIntegerInput(text: string): number | null {
  const normalized = text.replace(/[\s.]/g, '');
  return /^\d+$/.test(normalized) ? Number(normalized) : null;
}

/** Formats a number for an editable field, with a decimal comma and no thousands separator. */
export function formatDecimalInput(value: number): string {
  return String(value).replace('.', ',');
}

/** Reads an amount in reais ("27,45", "R$ 1.250,00") as whole cents. */
export function parseMoneyInput(text: string): number | null {
  const reais = parseDecimalInput(text.replace(/R\$/i, ''));
  return reais === null ? null : Math.round(reais * 100);
}

/** Formats cents for an editable money field: "27,45", always with two decimals. */
export function formatMoneyInput(cents: number): string {
  return (cents / 100).toFixed(2).replace('.', ',');
}
