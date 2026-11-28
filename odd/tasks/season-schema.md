Feature: restructure the Sheets schema into library / plan template / season layers with clear names and no copied data.
Branch: refactor/season-schema (stacked on feat/plan-master-ab). Delivery strategy: ask-on-risk. Test runner: node --test tests/*.test.mjs.

## Specs
- S1: Plan template tabs get template names: `macrocycles` → `plan_templates`, `mesocycles` → `plan_phases`, `tests` → `plan_tests`. Same columns. Reason (proposal accepted by the user): in periodization "macrocycle" is the real season, here it is the plan template.
- S2: `seasons` drops `category` (duplicates `age_category`) and `holiday_weeks` (comma text). New tab `season_holidays` (`season_id`, `week_start`), one row per holiday week.
- S3: `microcycles` → `season_weeks`. It no longer copies `objective` or `load_index` from the phase (they are read from `plan_phases`) and drops the `sessions_done` counter.
- S4: `season_sessions` gets its own `id` and a `done_at` per session. Weekly progress ("Marcar como hecha") comes from these rows.
- S5: `weekly_reviews` links to the week by `season_week_id` instead of the week start date.
- S6: Current season data is test data (user, 2026-11-26: "los datos actuales en la bbdd son de prueba asi que no pasa nada si perdemos algo"). The real Sheet is migrated once; the old tabs are removed.

## Tasks
- T1 (S1): rename catalog tabs in code and the Sheet. Route: inline. Status: done (code ca3f4d8; Sheet renamed in T6).
- T2 (S2): `season_holidays`. Route: inline. Status: done (written from `Season.holidayWeeks`, read back into it).
- T3 (S3): `season_weeks`. Route: inline. Status: done (`MicrocycleRecord` without objective/loadIndex/sessionsDone/macrocycleId; next-week objective read from the phase).
- T4 (S4): `season_sessions` id + done_at, progress UI. Route: inline. Status: done (`seasonSessionId`, `doneCountForWeek`, `setWeekSessionsDone`).
- T5 (S5): weekly reviews by week id. Route: inline. Status: done (`useWeeklyReviews` keyed by `activeWeek.id`).
- T6 (S6): one-off migration of the real Sheet, browser check. Route: inline. Status: done (L4, L5).

## Log
- L1 (2026-11-26, user): asked "lo que hablamos antes sobre las tambias que teniamos como mesosiclo y macrosiclo, me planteaste una mejor estructura, cual es?"; after the proposal (template vs season layers, the four open problems) answered "dale si" to doing it now.
- L2: Decisions. Sheet tabs and columns get the new names (`plan_templates`, `plan_phases`, `plan_tests`, `season_holidays`, `season_weeks`, `plan_template_id`, `plan_phase_id`, `plan_session_id`); internal TypeScript names (`macrocycleId`, `mesocycleId`, `microcycles`) stay to keep the change contained. Every tab is now read by header name (`rowsByHeader`), so dropped columns cannot shift fields. The legacy `teams.players` cell migration was removed (normalized `players`/`team_players` tabs already exist). Season ids of sessions: `${seasonId}-S${NNN}`. "Marcar como hecha" sets `done_at` on the next session of the week in order; undo clears the last one.
- L3: Verification: `node --test tests/*.test.mjs` 58/58 (new: tab headers, operational round-trip by header, reversed column order, done_at progress, reviews by week); `npx nuxi build` OK. Test-first exception: the new tests were written right after the code. Risk: none for code (Sheet data is test data; the one-off migration is T6).
- L4 (2026-11-26): migrated the real Sheet with a one-off script (scratchpad, not committed): dry run first (1 season, 3 holidays, 42 weeks, 114 sessions, 0 done, 0 reviews), then `--apply`. Renamed `macrocycles`/`mesocycles`/`tests` to `plan_templates`/`plan_phases`/`plan_tests` and their `macrocycle_id` header to `plan_template_id`; wrote `seasons`, `season_holidays` (3), `season_weeks` (42), `season_sessions` (114, ids TEM0001-S001…), `weekly_reviews` (0); deleted tab `microcycles`. Read-back with the app reader: 15 tabs, 11 phases linked to their template, same counts.
- L5: Browser check (user's own dev server): team card and header show "Cadete (U16)" from `age_category`; week 10 heading "MESOCICLO 3 · SECCIÓN B"; next-week card shows the phase 4 objective; "Marcar como hecha" wrote `done_at` on TEM0001-S028 (read back from the Sheet) and "Deshacer" cleared it (0 done); week 19 shows the holiday notice from `season_holidays`. Weekly notes were not written to the real Sheet (covered by tests).
