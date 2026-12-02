/** Central error reporting; swap the implementation (e.g. Sentry) without touching callers. */
export interface Logger {
  error(message: string, error?: unknown): void;
}

export const consoleLogger: Logger = {
  error: (message, error) => console.error(message, error),
};
