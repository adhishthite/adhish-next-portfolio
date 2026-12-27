---
name: update-resume
description: >-
  Use when adding, editing, or removing anything on the portfolio résumé/profile —
  a new job, a promotion, a title or location change, end-dating a role you left,
  a certification, an award, or an ambassador/community role. It all lives in
  src/data/resume.tsx. Trigger whenever the user says "I started a new job",
  "add my new role at X", "update my experience", "I got promoted", "I left
  Company Y", "add this certification", "add X to my resume/CV/website", or
  similar — even if they don't name the file.
---

# Update Résumé

All profile/résumé content is structured data in **`src/data/resume.tsx`** (the `DATA` object). Editing it is a data change, not a UI change — the page reads from it.

## What actually renders

The homepage (`src/app/page.tsx` + `src/components/home/*`) renders, in order:

- **Opening**: `name`, `avatarUrl`, `CURRENT_ROLE` (always the first role of the first `work` entry), `location`, one of `openings` at random on each page load, and the contact links. The first opening is also the text for search results and the share card, so keep the most formal one there. Every line has to work alone; visitors usually see only one.
- **Experience**: `DATA.work`, one row per company with its roles inside, then `DATA.earlierRoles` together in one row at the end.
- **Community & OSS**: `DATA.community`, ongoing community roles first, then projects. Phones show the first five until "Show all".
- **Writing**: the six newest posts, automatic (four on phones).
- **Education**: `DATA.education`.

`DATA.areas` feeds the structured data. `DATA.certificates` is kept for reference and is not shown. The opening, page titles, RSS description, share card and structured data read `CURRENT_ROLE`, so a job switch updates them automatically.

**Everything is newest first, always** (an ongoing role counts as newest). Order in the file is the order on the page.

## Schemas

The types (`Job`, `Role`, `EarlierRole`, `CommunityItem`) are at the top of `resume.tsx`, with a comment on every field that needs one.

- On a company, `period` is years only ("2024 to 2026") and covers every role there. On a role, `dates` is exact ("Feb 2024 to May 2026"). Community & OSS uses "Dec 2026". Be only as precise as the source.
- `id` is the row's link on the homepage (`/#elastic`), so do not change one once it is published.
- `note` is the line shown while the row is closed; a company without one shows its role titles, one per line. The opened row must add facts, never repeat the note. Keep it under about 65 characters so it fits on one line.
- `logo` is a square file in `public/logos/`. `short` is the one-line role shown under the name on phones; set it on the current role.
- `year` on a company is the year the left rail rolls to, normally the start year.

**New role at the same company:** add it at the top of that company's `roles` and end the previous one in `dates`. Never add a second row for the same company.

**Job switch:** add the new company at the top and end the previous one in both `period` and `dates`. When the list gets long, move the oldest company into `earlierRoles`.

## Where to place a new item

- **Job**: `work`.
- **Ambassador or community role**: top of `community`, dated "Apr 2026 to now" while it lasts.
- **Open source project worth showing**: `community`, with a link to its public code, using only facts from its README or post.
- **Plain credential** (course, exam): `certificates`. It will not appear on the site until a section is built for it.

## Voice & honesty

- Write copy in the author's plain voice — follow `AGENTS.md` → "Writing Voice" (no "X. Not Y." cadence, no section-bows, no clichés). The `humanize-blog-copy` skill has the full rule set.
- **Invent nothing.** Never fabricate accomplishments, metrics, or dates. For a role the user **hasn't started yet**, write *role scope* in present tense ("Working on architecture and evals…"), not claimed wins. Ask the user for real bullets rather than making them up.

## Workflow

1. Confirm the human-specific facts (title, location, dates, bullets) — don't guess them.
2. Edit `src/data/resume.tsx`; put any project screenshot in `public/projects/` and import it at the top of the file.
3. **Verify it builds:** `make build` (catches TypeScript errors in the data and missing pieces).
4. Optional live check: the dev server is `make dev` (background). Smoke-test with `curl -s localhost:3000 | grep "<new title>"` to confirm it renders.
5. Show the user the exact copy you wrote for sign-off (especially for not-yet-started roles), then commit + push if they want it live.
