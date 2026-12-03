This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## Project conventions

- Network note: `api.expo.dev` and `docs.expo.dev` may be unreachable in sandboxed sessions; use `EXPO_OFFLINE=1 npx expo install <pkg>` and read types in `node_modules`.
- Feature-based structure: `src/features/<feature>/{components,hooks,services,domain}`; shared code in `src/shared/{ui,lib,config}`. `src/app/` only composes screens (no tests there — every file is a route).
- `domain/` is pure TypeScript: no React, React Native or UI imports. Unit test it thoroughly.
- Components never touch data sources: component → hook → service/repository. Platform resources (storage, etc.) live behind interfaces in `shared/lib`, injected via providers.
- A feature never imports another feature's internals: use its public `index.ts`, or promote shared code to `shared/`.
- `src/bootstrap/AppProviders.tsx` is the composition root: the only place that picks concrete implementations (storage, logger) and provides them. Each feature exposes its repository interface plus a `<X>RepositoryProvider`/`use<X>Repository` pair made with `createServiceContext`.
- Data access: repository (in `services/`) → TanStack Query hooks (in `hooks/`) → components. Mutations invalidate their feature's query keys. Hook tests use `createQueryTestWrapper` with an in-memory storage.
- Styling: `StyleSheet` + tokens from `src/shared/ui/theme/tokens.ts`. No hard-coded colors or spacing in components. Touch targets ≥ 44px (`minTouchSize`).
- All UI text goes through i18n (`src/shared/lib/i18n/locales/pt-BR.ts`). Code, identifiers and commits in English; UI text in pt-BR.
- Money is stored as integer cents.
- No `any`. Validate external input with Zod.
- Before finishing any step: `npm run check` must pass.
- Platform-specific code uses Metro extensions (`file.ts` for native, `file.web.ts` for web), e.g. `shared/lib/fileExport/saveTextFile`.
- E2E tests (`e2e/`, Playwright) run against `npm run build:web` output. On the web, inactive tab screens stay mounted but `inert`; use the `onActiveScreen` helpers in `e2e/fixtures.ts`.
- The web build reads `EXPO_BASE_URL` (see `app.config.ts`) to serve from a sub-path such as GitHub Pages.
