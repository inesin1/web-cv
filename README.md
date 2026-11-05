# web-cv

Personal CV of Artyom Nesin. Vite + React + TypeScript, multi-page build.

## Pages

- `/` - main CV, EN + RU
- `/contacts/` - standalone contacts page
- short links generated into `public/`: `/gh`, `/github`, `/tg`, `/in`, `/linkedin`, `/email`, `/cal`, `/cv`, `/cv-en`, `/cv-ru`, `/cv-fullstack`, `/cv-backend`

## Scripts

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # produces dist/
pnpm preview    # serves dist/
pnpm typecheck  # tsc -b --noEmit
```

Requires Node 20+.

## Layout

```
.
├── index.html
├── contacts/index.html
├── src/
│   ├── main.tsx       # entry: mounts <App />
│   ├── App.tsx        # main page
│   ├── contacts.tsx   # entry + markup for /contacts
│   ├── data.ts        # CV content, EN + RU, typed
│   ├── icons.tsx      # channel icons
│   └── shared.css     # tokens + shared components
├── public/
│   ├── photo.jpeg                # /photo.jpeg, used by OG meta
│   ├── Artyom_Nesin_Fullstack_CV_EN.pdf # latest supplied English fullstack CV
│   └── Artyom_Nesin_Backend_CV_EN.pdf   # latest supplied English backend CV
├── scripts/gen-redirects.mjs     # writes public/<path>/index.html redirect stubs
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
`/cv-ru` routes to `/?lang=ru#top`, explicitly selecting the Russian-language site profile
regardless of the saved language preference rather than presenting an English PDF as a
Russian CV. A valid `?lang=en` or `?lang=ru` query parameter overrides the saved preference;
without one, the site uses the saved preference and otherwise defaults to English. Update
`src/data.ts` whenever either source PDF changes.

## Deployment

Vercel autodetects Vite. No config file required: push to a connected repo and it runs
`pnpm install && pnpm build`, then serves `dist/`.

The page has a print stylesheet, so Cmd/Ctrl+P renders an A4-friendly PDF. The download buttons link to the latest supplied English Fullstack and Backend PDFs.
