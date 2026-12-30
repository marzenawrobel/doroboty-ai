# PostHog: visible "Wszystkie oferty" click

## Intent

Make the public homepage's `Wszystkie oferty` click easy to verify in PostHog without sending element text, URLs, query strings, or private data.

## Acceptance criteria

- With `VITE_POSTHOG_KEY` configured, clicking `Wszystkie oferty` immediately sends `home_all_jobs_clicked` to the EU project with only `page_name: "home"`.
- The link remains eligible for click-only Autocapture, with a fixed action label so the generic `$autocapture` event can be recognized without collecting its text.
- Existing `before_send` route/property filtering and private-route exclusions remain in effect.
- With no project key, analytics remain inactive.

## Implementation and verification

- `Wszystkie oferty` calls `captureHomeAllJobsClick`, which sends the named `home_all_jobs_clicked` event with `send_instantly: true` and only `page_name: "home"`.
- The link remains covered by click-only Autocapture and has the fixed `home_all_jobs` action marker. `before_send` retains only the normalized page name, click type, and approved static action; private routes and free text remain excluded.
- Updated SYS-03 in `FEATURES.md`. Also formatted the existing long `privateRoute` expression in `shell.tsx` so the repository-wide Prettier check passes.
- Passed: Prettier, ESLint, TypeScript, 27 unit tests, packet verification, production build, and all 34 Playwright tests.
- `./scripts/verify` reaches the design-system check and stops because this environment runs Node 26.13.1 while the repo requires Node 24. The design-system reference integrity check passed before that version guard. The complete script needs rerunning under Node 24.
