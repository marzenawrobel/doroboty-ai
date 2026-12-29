# PostHog browser analytics

## Intent

Add the PostHog JavaScript SDK to the static React/Vite prototype for minimal browser analytics.

## Acceptance criteria

- Use PostHog Cloud EU and a public `VITE_POSTHOG_KEY` environment variable; do not commit a project key.
- Collect normalized page views and click-only autocapture on public routes.
- Do not collect search text, query strings, user generated slugs, local workspace routes, form values, identities, or copied text. Allow only normalized event properties through `before_send`.
- Mark application, person-selection and workspace routes as excluded from autocapture and session replay; mask all text and inputs in any replay.
- Keep session replay disabled in PostHog until the owner enables it there.
- Update the privacy page and behavior register to describe the actual data flow and missing deployment configuration.
- Leave analytics inactive when no project key is configured.
