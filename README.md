# Google Sites No-Code Builder (Stage 1)

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

Then open http://localhost:3000.

## Routes

- `/` Landing page with CTAs for Builder and Demo.
- `/builder` Wizard shell placeholder.
- `/preview` Preview-only page rendering seed data.
- `/results` Placeholder for exports.
- `/build` Placeholder for Interactive Build Mode.

## Seed data

Seed `SitePlan` and minimal `BuildSteps` live in `lib/seed.ts` and power the Preview page.

## Notes

We do not programmatically create or publish modern Google Sites. The app generates previews, build kits, and
manual instructions only.
