export type TextFile = {
  fileName: string;
  content: string;
  mimeType: string;
};

/** Hands a text file to the user: a download on the web, the share sheet on mobile. */
export type SaveTextFile = (file: TextFile) => Promise<void>;
