# CLAUDE.md

**Top Secret FC** — official site of an EA FC Clubs Pro esports club in three Argentine leagues (VPN, VPUG, Espacio Gamer = ex-11x11). Static site, vanilla JS, no build step. Pushing to `main` publishes to **https://topsecret.ar/** (GitHub Pages; absolute links use that domain).

Serve over HTTP (ES modules break on `file://`): `python -m http.server 8000`.

## Where to read (load only what the task needs)

| Task touches | Read |
|---|---|
| A page, `layout.js`, nav, CSS, page code rules | `docs/claude/paginas.md` |
| Fixture, rival badges, squad, match reports, `seed_matches.js`, season cutoffs | `docs/claude/datos.md` |
| Manual articles, news style, league naming in published text, social networks | `docs/claude/noticias.md` |
| The automatic daily article or its images | `docs/claude/noticia-diaria.md` |
| Worker routes/cron, Firestore docs and rules | `docs/claude/worker-firestore.md` |
| Images, renders, logos, group photos, R2, `/media/` cache, design tokens | `docs/claude/assets.md` |
| New match / article / player in or out / new tournament / layout change | `docs/claude/checklists.md` |
| Working from another PC, ChatGPT via Chrome CDP | `docs/trabajar-desde-otra-pc.md` |
| Anything else learned on the job | grep `docs/conocimiento/README.md` (index), open only the note |

**Two PCs.** Work that needs more hardware than drygan (local AI video/voice/upscaling, Blender) goes to the PCJUAN queue, never into git: `docs/conocimiento/cola-pcjuan.md`. **If this machine is not drygan** (check `hostname`), at the start of a chat run `git pull` and `node scripts/cola-pcjuan.mjs`, and tell Juan what is pending.

Large files (`calendario.html`, `convocatoria.html`, `seed_matches.js`, `noticias-data.js`, `top-secret-worker.js`): grep and read ranges, never whole. When you learn something durable, add a note to `docs/conocimiento/` (not only local memory).

## Non-negotiables

- **Public repo: never write credentials in code.** They live in `.env` (template `.env.example`), loaded by `scripts/lib/env.mjs`.
- **Fixture + badges only in `torneos-datos.js`; squad + `RENDER_V` only in `plantel-datos.js`.** Never copy them into a page. `RAW` is append-only. After editing: bump `?v=`, run `node scripts/control-datos.mjs`.
- **Cache busting is manual**: bump `?v=N` on every page when a shared file changes (`node scripts/subir-version.mjs <file>`).
- **Worker edits need `node scripts/deploy-worker.mjs`.** A manual article needs 3 steps: `NOTICIAS` → `NOTICIAS_OG` in the Worker → redeploy. No results, no daily article.
- **`convocatoria.html` without `?vista` is the live editor**: never open it from automated tests.
- **Never delete `Renders/<gamertag>/`** nor overwrite masters in `logos/`. Never line players up in rows. Group photos come from ChatGPT, not collage.
- **Gamertags verbatim** (`Juan_Martinez4`, `RS32-DaniStone`), never capitalized or abbreviated. Report aliases: `docs/conocimiento/feedback_nombres_en_reportes.md`.
- **Rival names must match exactly** (accents included) across `seed_matches.js`, fixtures and logo maps, or results silently unlink.
- **Published text names leagues only as `VPN`, `VPUG`, `Espacio Gamer`**, no article, no season suffix, and the club is the subject ("Top Secret ganó en VPN"). Details: `docs/claude/noticias.md`.
- **Vanilla JS only** in pages; npm devDependencies are for `scripts/` only. No sidebars, social bubbles or bottom tab bar.
- **UTF-8 everywhere.** Never write with PowerShell `Out-File`/`Set-Content` without `-Encoding utf8` (it corrupted `seed_matches.js` once); prefer Edit/Write or Node. `.ps1` with non-ASCII must be UTF-8 **with BOM**.
- **GitHub Pages is case-sensitive**: file references must match the tracked filename case.
- ART timezone (`America/Argentina/Buenos_Aires`) for all date logic.
- Never delete or overwrite code unless told; ask when context is missing.
- Once per PC: `git config core.hooksPath .githooks`. Commit when a change is done, without waiting to be asked: `feat:`/`fix:` + short Spanish description.

PRP workflow for large features: `docs/claude/checklists.md`.
