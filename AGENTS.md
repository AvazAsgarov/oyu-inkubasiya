# Instructions for agents

Website of the OYU Startup and Incubation Center at Odlar Yurdu University, Baku. Astro 7 static site, TypeScript, plain CSS, no UI framework. Azerbaijani at the root, English under `/en`.

Read before you change something:

- Look, colour, motion: [docs/DESIGN.md](docs/DESIGN.md)
- Structure, data types, pictures, checks: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Results, students, posts and other content: [docs/CONTENT.md](docs/CONTENT.md) has a tested template for each kind of record
- Branches, commits, pull requests, releases: [CONTRIBUTING.md](CONTRIBUTING.md)
- Current state, decisions already made, facts nobody has confirmed: [docs/HANDOVER.md](docs/HANDOVER.md)
- Putting a version online, rollback: [docs/DEPLOY.md](docs/DEPLOY.md)

Documents about content and teamwork are in Azerbaijani, documents about code are in English. Keep each one in its language. Code comments and commit messages are English. Many contributors are not programmers: explain a change in plain words, in the language they write to you.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs packages |
| `npm run dev` | Development server on http://localhost:4321 |
| `npm run typecheck` | `astro check`: types in `.astro` and `.ts` files, and of the JSON data where it is used |
| `npm run build` | Builds the site into `dist/` |
| `npm run check:site` | Checks `dist/` and the data: links, anchors, ids, alt texts, both languages, unused pictures, size budgets. Build first |
| `npm run preview` | Serves `dist/` |

There is no linter and no unit test suite. CI runs typecheck, build and check:site.

## Folders

| Path | Contents |
|---|---|
| `src/data/` | All content, as JSON. Every text is `{ "az": "...", "en": "..." }` |
| `src/assets/<group>/` | Pictures named by the data: `results`, `students`, `posts`, `startups`, `games`, `partners`, `milestones`, `programs`, `site` |
| `src/pages/` | Routes only. Each file renders a view with `lang="az"` or `lang="en"` |
| `src/views/` | One file per page, shared by both languages. `Home.astro` sets the order of the sections |
| `src/components/` | Sections and parts, grouped by page |
| `src/layouts/Base.astro` | `<head>`, structured data, header, footer |
| `src/lib/` | Languages and addresses, picture lookup, posts, search engine data |
| `src/styles/global.css` | Tokens, fonts, shared classes |
| `public/` | Files copied as they are: fonts, icon, `og.jpg` |
| `scripts/` | Content security policy and site checks, run after the build |
| `docs/` | Documents. `docs/images/` holds the README screenshots, the site does not use them |

## Rules

1. Invent nothing. No result, place, prize, number, partner, date or quote without a source: a post in `src/data/posts.json`, a link or a named person's confirmation. If a fact is missing, say so and ask. Do not present an item from the "to confirm" table in HANDOVER.md as settled.
2. Copy goes in `src/data/`, never in a component. Write both languages in the same change.
3. Edit JSON by hand, only the lines you need. Do not reformat or re-serialise a data file: it makes the diff unreadable and conflicts with other people's work.
4. Ids and post codes are public addresses (`/nailiyyetler#id`, `/bloq/code`). Do not rename them. `results.json` finds students by exact name, so a name must be spelled the same in both files.
5. A change to a page goes in its view or component, so both languages get it. Never copy a page per language.
6. Use the tokens in `global.css`. Component styles live in the component's `<style>`. No Tailwind, UI kit, animation library or client framework.
7. Do not add a runtime dependency without an agreed issue.
8. Everything must be readable without JavaScript. Scripts only improve what is already in the HTML.
9. Yellow (`--lamp`) is light, not decoration, and is never text on white. See DESIGN.md.
10. Motion answers the visitor, and stops with `prefers-reduced-motion: reduce`.
11. Load nothing from other hosts. The content security policy blocks it, and the site promises that an idea is sent nowhere.
12. Pictures go through `image()` from `src/lib/images.ts` and `astro:assets`. Do not put photographs in `public/`.
13. People in the photographs are real students. Do not add a face without the consent described in CONTENT.md, and do not put phone numbers or private addresses in the repository, it is public.

## Before you finish

- `npm run typecheck`, `npm run build` and `npm run check:site` pass.
- The page looks right at about 375, 820 and 1440 px wide, in both languages, with no sideways scroll.
- Everything works from the keyboard and the focus ring is visible.
- With reduced motion on, all content is visible and nothing moves by itself.
- The browser console has no errors. The greeting about the lamp is intended.
- If you changed a data field, update its template in `docs/CONTENT.md`. If you changed a rule, token or structure described in `docs/`, update that document in the same change.
- If visitors will notice a new feature or fix, add a line under the unreleased version in `CHANGELOG.md`.
- Do not deploy, tag a release or push to `main` unless you were asked to.
