# Le Molière French Café & Bakery

The website for Le Molière (Palm Beach Gardens, FL) — an editorial public site,
a multi-step special-request form, and an internal admin dashboard for the
team to triage requests, log call notes, and track deposits manually.

Built with Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4,
Prisma 7 (SQLite in dev), and React 19.

## What this is — and isn't

- **No online ordering, no payment processing.** There is no cart, no
  checkout, no Stripe/PayPal/Square integration, and there never should be
  one bolted on casually. The `Request` model has fields for tracking a
  price and deposit *administratively* (the team enters what was agreed on
  the phone), but the site never touches money.
- **No public customer accounts.** Customers submit a request and get a
  confirmation email; everything after that happens over the phone/email
  with the team. This is intentional, not a missing feature.
- **The only way to create an admin account is `npm run seed:admin`.** There
  is no public registration route.

## Getting started

```bash
npm install
cp .env.example .env   # if starting fresh — otherwise edit the existing .env
npx prisma migrate dev
npm run seed:admin      # creates the first admin from ADMIN_EMAIL/ADMIN_PASSWORD in .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site and
[http://localhost:3000/admin](http://localhost:3000/admin) for the admin
dashboard (sign in with the account you just seeded — **change the seeded
password** before this goes anywhere near production).

### Environment variables (`.env`)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | SQLite file path for Prisma. Swap for a Postgres URL + adapter later if needed. |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | Used once by `npm run seed:admin`. |
| `AUTH_SECRET` | Signs the admin session cookie. **Replace with a long random value before deploying.** |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `MAIL_FROM` | Optional. If unset, the request-confirmation email is logged to the server console instead of sent — the feature still works end-to-end in dev without real SMTP credentials. |

## Real assets

Every photograph and logo on the site is a genuine Le Molière asset — sourced
from a real Instagram export, sorted by hand, catalogued in
[`lib/media-manifest.ts`](lib/media-manifest.ts). Nothing is AI-generated.

- **`lib/media-manifest.ts`** is the single place that maps a semantic name
  (e.g. `patisserie[0]`) to an actual file under `public/images/`. Swapping
  or adding a photo is a one-line change there — never hand-edit `src=` paths
  scattered across pages.
- **Le Petit Marché has no real product photography yet.** That section
  intentionally shows a labeled "Photo coming soon" placeholder
  (`components/site/PlaceholderImage.tsx`) rather than a fake or stock photo.
  Add real photos to `public/images/marche/`, wire them into the manifest,
  and swap the placeholders in `app/(site)/le-petit-marche/page.tsx`.
- **Street address and phone number are unset by default** — they were not
  present in the source material and are not guessed. Set them for real in
  `/admin/settings`; until then the site honestly shows "coming soon" instead
  of fabricated contact info.
- The raw, unsorted asset dump this project started from lives outside this
  folder, at `../assets/`, `../_excluded/` (personal/unusable photos that
  were deliberately kept off the site), and `../_raw-instagram-dump/` (page
  chrome, not assets) — safe to delete once you've confirmed nothing else is
  needed from them.

## Architecture

```
app/
  (site)/            Public pages — shared Header/Footer layout, LocalBusiness JSON-LD
  admin/
    (auth)/login/    Login page — deliberately outside the authenticated shell
    (dashboard)/     Dashboard, Requests, Gallery, Settings — behind proxy.ts
  api/
    requests/         POST — public request submission (rate-limited, validated, stores images)
    admin/login|logout
    admin/uploads/[requestId]/[filename]   Admin-authenticated stream of a customer's inspiration photos
lib/
  db.ts               Prisma client singleton (driver-adapter pattern required by Prisma 7)
  auth.ts             Signed session cookie (jose) + bcrypt password check
  validation/request.ts   Zod schema shared by the client wizard and the API route
  uploads.ts           File validation + storage (customer photos are NOT under /public — admin-only access)
  actions/             Server Actions for all admin mutations (status changes, call notes, deposits, settings, gallery)
  media-manifest.ts    Real-asset registry (see above)
  settings.ts           SiteSetting key/value store with sane defaults
proxy.ts               Next 16's renamed middleware — protects /admin/* (Node runtime only)
prisma/schema.prisma    Admin, Request, RequestImage, RequestNote, GalleryItem, SiteSetting
```

Customer-submitted inspiration photos live under `storage/requests/<id>/`
(gitignored, outside `/public`) and are only ever served through the
admin-authenticated `/api/admin/uploads/...` route — they're personal photos,
not public site assets. Gallery photos, by contrast, are public and live
under `public/uploads/gallery/`.

## Running this version of Next.js / Prisma

This project intentionally used the newest available majors (Next.js 16,
React 19, Prisma 7, Tailwind v4, Zod v4) rather than pinning to older,
more "known" versions. A few things that differ from older tutorials:

- `params` and `searchParams` are `Promise`s in pages, layouts, and route
  handlers — always `await` them.
- `cookies()` / `headers()` from `next/headers` are async.
- Middleware is renamed **`proxy.ts`** (root-level, Node runtime only).
- Prisma generates a TypeScript client to `generated/prisma/` (not
  `@prisma/client`), and requires an explicit driver adapter
  (`@prisma/adapter-better-sqlite3` here) — plain "just works" SQLite like
  Prisma 5/6 is gone.
- `npm`'s `allow-scripts` gate blocks postinstall scripts for new
  dependencies by default; run `npm approve-scripts <pkg>` (or check
  `package.json`'s `allowScripts` block, already populated for this repo's
  dependencies) if a fresh `npm install` needs new ones approved.

## Verification checklist

- [ ] `npx tsc --noEmit`, `npx eslint .`, `npx prisma validate`, `npx next build` all clean
- [ ] Submit `/request` end-to-end including a photo upload; confirm a
      `Request` + `RequestImage` row and a logged/sent confirmation email
- [ ] Log into `/admin`, move a request through the full status lifecycle,
      add a call note, mark a deposit received, confirm the remaining-balance
      math
- [ ] Confirm `/admin/*` redirects to `/admin/login` when signed out
- [ ] Add/hide/delete a photo in `/admin/gallery` and confirm `/creations`
      reflects it
- [ ] Update hours/address/phone/socials in `/admin/settings` and confirm the
      public Footer and `/visit-us` pick it up
