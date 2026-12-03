import { toCsv } from '../csv';
import { saveTextFile } from './saveTextFile';

// The byte order mark makes Excel read the file as UTF-8, so accents display correctly.
const utf8Bom = '\uFEFF';

/** Saves rows as a CSV file named `<baseName>-<date>.csv`. */
export function exportCsv(baseName: string, date: string, rows: readonly (readonly string[])[]) {
  return saveTextFile({
    fileName: `${baseName}-${date}.csv`,
    content: utf8Bom + toCsv(rows),
    mimeType: 'text/csv',
  });
}
