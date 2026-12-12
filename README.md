# U-CRM Lite

![App Icon](assets/images/splash-icon.png)

**U-CRM Lite** is a mobile client and alternative to the UniFlow CRM web application, built with **React Native**.

The project aims to bring UniFlow CRM's core functionality to mobile devices while extending the experience with mobile-specific capabilities.

![App Demo](demo/demo.gif)

🚧 **Status: Work in Progress**

## Planned Features

In addition to the functionality available in the web application, U-CRM Lite aims to introduce mobile-exclusive features:

- **Push Notifications** – Stay up to date with CRM activities and important events.
- **Alerts & Reminders** – Receive timely alerts about tasks, follow-ups, and customer interactions.
- **Phone Integration** – Initiate phone calls directly from the application.
- **Mobile CRM Access** – Manage CRM data and interactions on the go.

## Tech Stack

- React Native
- TypeScript
- Expo

## Implemented Features

### CRM Modules

Read-only mobile screens for the main UniFlow CRM entities, each with a searchable,
paginated list and a details page:

- **Contacts** – personal/professional info, address, source, related account and lead.
- **Opportunities** – stage, type, sale stage, amount, probability, next step, related records.
- **Campaigns** – status, budget and costs, schedule, expected vs. reached results.
- **Calls** – status, direction, phone number, timing and duration, related records.
- **Tasks** – status, priority, schedule, completion date, related records.
- **Meetings** – status, schedule, location, related records.
- **Emails** – status, sender/recipients, sent date, body, related records.

No create or update actions are exposed from mobile yet; the screens only read data.
Quick actions open the native phone dialer, email client or browser when the entity has
a phone number, email address or website.

### Navigation

- The bottom tab bar keeps the five quick-access destinations (Accounts, Prospects,
  Accueil, Deals, Tasks).
- **Deals** now shows the Opportunities module.
- Secondary modules are nested inside the tab stacks (Contacts and Analytics under
  Accounts, Campaigns under Deals, Calls/Meetings/Emails under Tasks) so the native tab
  bar stays visible on every page.
- The drawer links to every module.

### Authentication

- Login screen using the OpenIddict password grant (`/connect/token`, public client
  `UniFlowCRM_App`, scope `UniFlowCRM`).
- The access token is stored with `expo-secure-store` (localStorage on web) and attached
  to every API request as a `Bearer` token.
- Any `401 Unauthorized` response clears the session and returns to the login screen.
- The previous hardcoded identity cookie was removed.

### API & Shared UI

- Typed, read-only proxy services per module under `src/proxy/<module>/`, wrapping the
  generated OpenAPI client in `src/_api`.
- Shared UI helpers in `src/helpers/`: `EntityListScreen` (table, search, pagination),
  `DetailsUI` (profile card, info sections, audit info, loading/error states),
  `format` (dates, money, enum labels, names) and `enums` (enum display components).

### Fixes

- Android `namespace` and `applicationId` aligned with `com.woocoo.UCRMLite` so the
  generated `BuildConfig` resolves for the Kotlin sources.
- Metro resolver exception so `expo-asset`/`expo-font` resolve the real `react-native`
  module instead of the `react-native-css` component shim (fixes icon font loading).
- Non-route files moved out of `src/app/` into `src/helpers/` to stop expo-router from
  treating them as routes.

## Project Structure

```
src/
  _api/        generated OpenAPI client (do not edit by hand)
  app/         expo-router routes
    (tabs)/    tab layout, native tab bar and screens
  auth/        session storage, login request, auth gate
  components/  shared components (header, tabs, login screen, ...)
  helpers/     shared UI, formatting and navigation helpers
  proxy/       typed API proxies per CRM module
```

## Project Status

U-CRM Lite is currently under active development. Features, UI components, and integrations are subject to change.

More functionality will be introduced as development progresses.

---

_Part of the UniFlow ecosystem._
