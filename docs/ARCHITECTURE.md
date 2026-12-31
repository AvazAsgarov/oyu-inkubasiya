# Architecture

How the site is built and why. For the look, see [DESIGN.md](DESIGN.md). For editing content, see [CONTENT.md](CONTENT.md).

## Data flow

```
src/data/*.json      facts and wording, every text in az and en
src/assets/<group>/  original pictures, named by path in the data
      |
      v
src/lib/             types, addresses, picture lookup, text of posts
      |
      v
src/views/*.astro    one per page, takes `lang`
      ^
      |
src/pages/           routes: the same view once per language
      |
      v
dist/                plain HTML, CSS, small scripts, resized pictures
```

Everything happens at build time. There is no server code, database, CMS or environment variable. A content change is a commit and a new deploy.

## Languages and addresses

`src/lib/i18n.ts` defines the languages, the type `Text` (`{ az, en }`) and `PAGES`, the address of every page in both languages. Links, the language switch, `hreflang` and the sitemap all read `PAGES`.

| Page | Azerbaijani | English |
|---|---|---|
| Home | `/` | `/en` |
| Results | `/nailiyyetler` | `/en/results` |
| Startups | `/startaplar` | `/en/startups` |
| Students | `/telebeler` | `/en/students` |
| Blog | `/bloq` | `/en/blog` |
| Post | `/bloq/<code>` | `/en/blog/<code>` |

To add a page: add it to `PAGES`, write a view, and add one small file per language in `src/pages/`. The sitemap picks it up. The sections of the home page have Azerbaijani ids in both languages (`#neticeler`, `#proqramlar`).

Addresses have no trailing slash (`trailingSlash: 'never'`, `build.format: 'file'`, `cleanUrls` on Vercel).

### Old addresses

Links from version 1 are still shared, so keep these working:

- `/#p-<code>` opened a post in a dialog. An inline script in `Base.astro` sends it to the post's page.
- Old section ids of the home page are mapped to the new sections in `Header.astro`.

## Data files

| File | Contents | Read by |
|---|---|---|
| `site.json` | Menu, hero, idea row, finale, contacts, footer, 404, page titles and descriptions | Most of the site |
| `results.json` | `items`: all results. `ledger`: ids shown on the home page. `journey`: the MegaMorph story. `ui`: labels | Home, results, students |
| `students.json` | Students, with an optional written `profile` | Home, students, results (links) |
| `posts.json` | Instagram posts, newest first | Home, blog, posts |
| `startups.json`, `studios.json`, `products.json` | Products, game studios with their games, section labels | Home, startups |
| `partners.json`, `milestones.json`, `programs.json`, `steps.json` | One section of the home page each | Home |
| `blog.json` | Labels of the blog | Home, blog, posts |

Records refer to each other in four ways. A wrong reference is found by the build or by `check:site`:

- `post`: the `code` of a post in `posts.json`
- `ledger.ids`: ids of results
- `people` in a result: the exact `name` of a student. No match means plain text instead of a link, and no error
- `image.src`: a path inside `src/assets/`

Order in the file is order on the page. Results are grouped by the year of `date.iso`; posts by month. `milestones.json` is the exception: oldest first, shown newest first, and only items with `"home": true` are shown. It must contain one `planned` item.

The JSON was carried over from version 1, and some fields have no reader now (for example `homeOrder` and `resultsUi.tableHeaders` in `site.json`, `theme` and `tagline` in `startups.json`, `declaredSize`). Search `src/` before relying on a field. The templates in CONTENT.md contain only fields that are used.

### Azerbaijani endings

`glue()` in `src/components/glue.ts` adds an invisible word joiner so that "2-ci" or "Hackathon-un" never breaks across lines. It runs at build time on the imported data. Keep plain hyphens in the JSON, and expect the extra character when you search the built HTML.

### Text of posts

`src/lib/posts.ts` turns the raw Instagram text into paragraphs, lists and a line of hashtags. It drops emoji, treats lines starting with a bullet as a list, and treats neighbouring lines that start with an emoji as a list too. `summary()` cuts the description for search engines, `words()` prepares the search index. Do not clean the text in the data: keep the original and improve the parser.

`src/components/blog/fold.ts` makes "Şəhər" and "seher" equal. It runs at build time for the index and in the browser for the query, so both sides must use the same function.

## Pictures

`image(path)` in `src/lib/images.ts` finds a file in `src/assets/` and fails the build when it is missing. `<Image>` from `astro:assets` then writes WebP copies in the widths a component asks for. Add originals once, at a sensible size; never add resized copies by hand.

Partner logos carry a `box`: `[x, y, width, height]` of the visible logo, measured on a canvas 880 units wide. `Partners.astro` crops to it and gives every logo about the same area.

The picture for shared links is `public/og.jpg`. A post uses its own picture when it is at least 540 px wide.

## Scripts in the browser

Pages are HTML first and work without JavaScript. Small scripts sit next to the markup they serve, in the component's `<script>`: the idea row, menu, light switch, ledger photo, product tabs, student row and blog search. There is no client framework and no shared store.

The visitor's idea is kept in `sessionStorage` under `oyu-idea` and is never sent. Without JavaScript the idea row is a link to Luhive.

## After the build

- `scripts/csp.mjs` writes a content security policy into every page with the hashes of its inline scripts. An inline `onclick` or a script from another host will not run. `frame-ancestors` and the other security headers are in `vercel.json`.
- `scripts/check.mjs` (`npm run check:site`) reads `dist/` and `src/data/`. It reports broken links and anchors, repeated ids, pictures without `alt`, missing translations, unused files in `src/assets/`, and pages or pictures over the budgets at the top of the script. Raise a budget only with a reason in the pull request.

CI (`.github/workflows/ci.yml`) runs typecheck, build and check:site on every pull request and on `main`.

## Decisions

| Decision | Reason |
|---|---|
| Static Astro instead of hand-written HTML with Python generators | Version 1 kept the same facts in several HTML files, and Python scripts derived the English and inner pages from them with regular expressions. Now a fact is stored once, typed, in both languages. Astro itself sends nothing to the browser |
| No rewrite of the generators in C++ or Rust | They ran only at build time. A faster generator saves a visitor 0 ms |
| One view per page for both languages | The two versions cannot drift apart |
| JSON instead of a CMS | It can be edited in GitHub's web editor, reviewed in a pull request and checked by CI, with no account or server to look after |
| Own page for every post | It can be shared, indexed and opened without a script |
| Self-hosted font in two subsets | No request to another host. Azerbaijani letters are in the second subset, so both are preloaded |
| Budgets in CI | Most contributors add pictures, and a heavy one is easy to miss in review |

## History

Version 1 was static HTML with `tools/en.py`, `tools/pages.py` and `tools/results.py`. Its last commit is `65a91b1`:

```bash
git show 65a91b1:index.html
```

The repository was moved from `1brah1m0f/oyu-inkubasiya` with its full history.
