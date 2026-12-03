// Display formatting for pt-BR. Formatters are created once: building Intl objects is costly.
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const numberFormats = new Map<number, Intl.NumberFormat>();

export function formatCurrency(cents: number): string {
  return currency.format(cents / 100);
}

export function formatNumber(value: number, decimals = 0): string {
  let format = numberFormats.get(decimals);
  if (!format) {
    format = new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    numberFormats.set(decimals, format);
  }
  return format.format(value);
}

/** ISO date (YYYY-MM-DD) as DD/MM/AAAA, without time-zone conversions. */
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

const monthAbbreviations = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

/** A YYYY-MM month as "nov/2026". */
export function formatMonth(month: string): string {
  const [year, monthNumber] = month.split('-');
  return `${monthAbbreviations[Number(monthNumber) - 1] ?? monthNumber}/${year}`;
}
