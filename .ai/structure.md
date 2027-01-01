# Structure Rules

## Layers

- `app`: routes, layouts, metadata. Server Components by default.
- `components`: UI. Add `'use client'` only to the components that need state,
  effects, or browser APIs, and keep those as small leaves.
- `lib/content`: data contract and access. `schema.ts` (Zod) is the contract;
  `repository.ts` is the interface; `firestore-lite.ts` implements it.
- `lib/query`: TanStack Query wrappers around the repository.

Keep dependencies flowing downward:

```text
app -> components -> lib/query -> lib/content
```

Components never import Firebase. They call query options from `lib/query`.

`lib/derive`: the pure functions that turn content into the values the UI shows (years in software, the current and the first role, the
months a skill was used, a degree abbreviation, counts and orderings). Standard and every skin import them; a skin never re-derives them
(see "One change, every skin" in `.ai/skins.md`).
Each module starts with a one-line comment saying what it works out; read `ls src/lib/derive` before writing a helper:
`career-months` / `career-years` (dates, years in software), `current-job` (current, first, latest role; "is current"), `latest-degree`,
`short-degree`, `recency` (newest-first orders, the latest certificate), `skill-use` (roles, months, series, `careerSpan` and the "Used at" evidence of a skill), `skill-groups`
and `skill-strip` (groups, areas, the strip), `highlighted` (ranked items), `skeleton-counts` (typical list sizes while content loads), `home-lists` (what Home lists), `years-phrase`, `career-facts`, `duration-label`, `group-by-year`, `initials`, `job-badge`,
`career-series` (the illustrative seeded series of the Trade chart and its intervals: the one place that data is made), `career-timeline` (the rows of the roles and studies in time), `tally` (the strokes for the years a skill was used), `payment-kinds` (how many methods of each kind), `fill-years` (the `{years}` slot of a document's text), `impact` (the headline numbers of a role and their month), `shown-pages` (which pages are on, and the page before and after one), `offered-languages`, `core-stack`, `contacts` (the email and the social links) and `specialties` (the visible ones). `career-months` also says which role or degree was active at a date (`jobAt` in `current-job`, `degreeAt` in `latest-degree`).
Shared hooks live in `src/hooks` (`useNow` is the one month-stable clock, `useGoBack`, `useChatSettings`, `useContactLimits`, and the generic ones: `useMediaQuery`, `useLatest`, `useBox`, `useFullscreen`, `useOnceTrue`), `lib/query/use-career-years` (the years in software and the sentences that say them) and `lib/query/use-skill-map` (localized skills indexed by id).

## Data rules

- Only `firebase/firestore/lite` runs in the browser. Never import
  `firebase/firestore` (the full SDK) in app code, and do not mix the two.
- Browser queries use `where('visible', '==', true)` (the rules require it) and
  no `orderBy`. Sort in memory with `resolveItems`.
- `schema.ts` and `repository.ts` keep explicit `.ts` import paths between themselves and have no
  dependency on Next.js, so Node scripts can import them.
- Embed at build time only `src/content/shell.json`. Everything else is read in
  the browser.

## File Conventions

- New `.ts` and `.tsx` files include the repo copyright header:

  ```ts
  /**
   * Copyright (c) 2026 bachbnt. All rights reserved.
   */
  ```

- Use the `@/` alias for app code (`@/components/...`, `@/lib/...`).
- One component per file, named in kebab-case (`featured-projects.tsx`).
  Do not create `index.ts` barrels.
- `src/components/ui` is owned by the shadcn CLI. Add components with
  `npx shadcn@latest add <name>`; change look through theme tokens first and
  edit a generated file only when a token cannot do it.
- Keep props and types inline when short or used by one component.
- Keep tests out of `src`: unit tests in `tests/unit`, automation in
  `tests/automation`.

## Worker

Worker code lives in `worker/src` and stays deployable by Wrangler.
Keep provider-specific HTTP details inside `worker/src/providers.ts`.
Keep request validation in `worker/src/schema.ts`.
Keep rate limiting in `worker/src/rateLimit.ts`.
Keep the Firestore REST reads and their decoder in `worker/src/firestore.ts`, the system prompt (cache, fallback) in `worker/src/prompt.ts`,
and the Turnstile check in `worker/src/turnstile.ts`. The Worker imports the site's schemas and `buildSystemPrompt` from `src` through the
`@/` path in `worker/tsconfig.json`; never copy them. Code reachable from the Worker (`lib/content/schema.ts`, `lib/chat/system-prompt.ts`,
`lib/format.ts`, `lib/derive/recency.ts`, `lib/derive/career-months.ts`) must not import Next.js, React or browser APIs.
