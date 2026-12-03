import { z } from 'zod';

const isoDate = z.iso.date();

/** Reads a DD/MM/AAAA date, returning it as ISO (YYYY-MM-DD) only if the day really exists. */
export function parseDateInput(text: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text.trim());
  if (!match) return null;
  const [, day, month, year] = match;
  const iso = `${year}-${month}-${day}`;
  return isoDate.safeParse(iso).success ? iso : null;
}

/** Inserts the slashes as the user types digits, so typing "02122026" shows "02/12/2026". */
export function maskDateInput(text: string): string {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean);
  return parts.join('/');
}

/** Today's date in the device's time zone, as ISO (YYYY-MM-DD). */
export function todayIsoDate(now: Date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
