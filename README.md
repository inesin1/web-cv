# web-cv

Personal CV of Artyom Nesin. Vite + React + TypeScript. Production is statically
rendered at build time; the browser hydrates the generated HTML. No runtime app server is
needed in production.

## Pages

- `/en/`, `/ru/` - localized CV pages (`/` is the English default)
- `/en/contacts/`, `/ru/contacts/` - localized standalone contact pages (`/contacts/` defaults to English)
- short links generated into `public/`: `/gh`, `/github`, `/tg`, `/in`, `/linkedin`, `/email`, `/cal`, `/cv`, `/cv-en`, `/cv-ru`, `/cv-fullstack`, `/cv-backend`

## Scripts

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # produces dist/
pnpm preview    # serves dist/
pnpm typecheck  # tsc -b --noEmit
```

Use Node 22+ for the supported build/test environment (CI uses Node 22).

## Development and checks

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install --with-deps chromium # once per machine/CI image
pnpm dev                 # serves localized routes at http://localhost:5173
pnpm check               # typecheck, static production build, contract/build/browser tests
```

`pnpm build` renders all localized routes to `dist/`, including page metadata and the
sitemap. `pnpm preview` serves that static output. Tests validate bilingual content facts,
built HTML metadata/links, PDF assets, mobile layout, hydration, accessibility behavior,
and JavaScript-disabled rendering. `test:unit` and `test:build` use the generated
`.prerender/` and `dist/` artifacts, so run `pnpm build` first when running them
individually. `test:dev` verifies development SSR and slash redirects using a
temporary dev server on port 5176. `test:e2e` starts a dedicated static preview on port 4183 and refuses
to reuse another server. Browser tests use Chromium; Firefox/Safari are not in the
automated test matrix.

GitHub Actions runs `pnpm check` on pushes and pull requests, using a frozen
lockfile and uploading browser traces on failure. Local success does not mean a
remote workflow has run; that happens after pushing these changes.

## Layout

```
.
├── index.html
├── contacts/index.html
├── src/
│   ├── main.tsx       # hydrates the static CV HTML
│   ├── App.tsx        # main page
│   ├── contacts.tsx   # reusable contact-page component
│   ├── contact-entry.tsx # hydrates the static contacts HTML
│   ├── document.ts    # shared routes + localized document metadata
│   ├── render.tsx     # build/dev server renderer
│   ├── data.ts        # CV content, EN + RU, typed
│   ├── icons.tsx      # channel icons
│   └── shared.css     # tokens + shared components
├── public/
│   ├── photo.jpeg                # /photo.jpeg, used by OG meta
│   ├── Artyom_Nesin_Fullstack_CV_EN.pdf # latest supplied English fullstack CV
│   └── Artyom_Nesin_Backend_CV_EN.pdf   # latest supplied English backend CV
├── scripts/gen-redirects.mjs     # writes public/<path>/index.html redirect stubs
├── scripts/prerender.mjs         # generates static routes after the Vite builds
├── scripts/content-contract.mjs  # explicit bilingual factual invariants
├── tests/                       # content, build and browser tests
├── vite.config.ts     # 2 entries, @/ alias to src/
└── tsconfig.{json,app,node}.json
```

Both pages import `@/data`, so editing `src/data.ts` updates everything. `pnpm dev` and
`pnpm build` regenerate the redirect stubs first - edit the list in
`scripts/gen-redirects.mjs`, never the generated `public/<path>/index.html` files.

The site profile is bilingual; both downloadable source CVs are currently English and are
labelled explicitly as such in both UI languages. Legacy `Artyom_Nesin_CV_EN.pdf` and
`Artyom_Nesin_CV_RU.pdf` files remain in `public/` for existing direct links, but are not
linked as current downloads. `/cv` and `/cv-en` route to the current Fullstack PDF;
`/cv-ru` routes to `/ru/#top`, explicitly selecting the Russian-language site profile
regardless of the saved language preference rather than presenting an English PDF as a
Russian CV. The route determines the language: `/en/` and `/ru/` do not depend on
saved preferences. Root `/` and `/contacts/` contain usable English HTML and
canonicalize to their `/en/` equivalents. Legacy `/?lang=ru` navigates to `/ru/`
with JavaScript; without JavaScript the root remains usable in English. Theme
preferences are restored after hydration and blocked storage is handled safely.
Update `src/data.ts` whenever either source PDF changes, and update factual
invariants in `scripts/content-contract.mjs` when the underlying facts change.

## Deployment

Vercel autodetects Vite. No config file required: push to a connected repo and it runs
`pnpm install && pnpm build`, then serves `dist/`.

The page has a print stylesheet, so Cmd/Ctrl+P renders an A4-friendly PDF. The download buttons link to the latest supplied English Fullstack and Backend PDFs.
