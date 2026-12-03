/**
 * Builds a CSV that Excel and Google Sheets open correctly in Brazil: ";" as the separator (the
 * comma is the decimal separator) and CRLF line endings.
 */
export function toCsv(rows: readonly (readonly string[])[]): string {
  return rows.map((row) => row.map(escapeField).join(';')).join('\r\n');
}

function escapeField(value: string): string {
  return /[;"\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}
