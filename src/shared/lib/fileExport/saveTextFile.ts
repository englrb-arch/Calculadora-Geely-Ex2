import { File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';

import type { SaveTextFile } from './types';

/**
 * iOS/Android: writes the file to the cache and opens the share sheet, so the user can save it
 * to Files/Drive or send it. The web version (saveTextFile.web.ts) downloads it instead.
 */
export const saveTextFile: SaveTextFile = async ({ fileName, content, mimeType }) => {
  const file = new File(Paths.cache, fileName);
  file.create({ overwrite: true });
  file.write(content);
  await shareAsync(file.uri, { mimeType, dialogTitle: fileName });
};
