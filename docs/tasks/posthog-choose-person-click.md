# PostHog tracking for “Wybierz osobę”

## Intent

Reuse the existing homepage click event for the public header link “Wybierz osobę”.

## Acceptance criteria

- Clicking the public header link emits `home_all_jobs_clicked` before navigation, using the existing normalized `page_name=home` payload.
- Exclude the link from `$autocapture` so one click does not create a duplicate event.
- Keep the destination route and private-route capture exclusions unchanged.
- Update the product behavior register.
