import type { SaveTextFile } from './types';

/** Web: downloads the file through a temporary link. */
export const saveTextFile: SaveTextFile = async ({ fileName, content, mimeType }) => {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  // Revoking right away can cancel the download in some browsers.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
};
