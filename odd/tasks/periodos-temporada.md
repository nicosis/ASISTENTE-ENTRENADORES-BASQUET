# Season periods: preseason + 3 mesocycles

Replace the 11 phases of plan template CAD27 with the user's 4 periods plus the Christmas and Easter recesses.
Branch: refactor/season-schema (uncommitted, together with the Carga/Afinamiento change; commits on user request). Delivery: ask-on-risk. Runner: `node --test tests/*.mjs`; `npx nuxi build`.

## Specs

- S1: «tambien tenemos que actualizar la tabla de mesosiclos, la actual esta mal». The user's table, verbatim:
  - «PT · Pretemporada | S1-S6 · agosto-septiembre | Volver, medir y construir la base. Aprender la técnica. | 35 · 45 · 20»
  - «M1 · Mesociclo 1 | S7-S18 · octubre-diciembre | Fuerza base → fuerza y potencia → potencia y velocidad. | 30 · 45 · 25»
  - «M2 · Mesociclo 2 | S21-S32 · enero-marzo | Reentrada → potencia reactiva → pico de rendimiento. | 25 · 45 · 30»
  - «M3 · Mesociclo 3 | S34-S42 · abril-junio | Transferencia al juego → fases finales → tests. | 25 · 35 · 40»
  - The last column is «% DEL BLOQUE POR NIVELES (0 · I-II · III-IV)».
- S2: «elimina lo que hay y rellena la tabla con las nuevas, son 3 mesosiclos en total que abarcan toda la temporada + una pretemporada de 6 semanas, los ejercicios dela pretemporada no los tenemos, peor tenemos los de los 3 mesociclos en la tabla plan». Plan rows `mesociclo` 1, 2 and 3 belong to M1, M2 and M3; the preseason has no plan rows yet.
- S3: Semana Santa is the week of 2027-03-22 (S32): «No, la del 22 (S32)», then «hagamos que semana santa sea la division entre M2 y M3». Final ranges: PT S1-S6, M1 S7-S18, Navidad S19-S20, M2 S21-S31, Semana Santa S32, M3 S33-S42.
- S4 (derived, needed for S1-S3): the existing season TEM0001 keeps working: its `season_weeks` and `season_sessions` point at the new phases. Current season data is test data (0 sessions done, 0 reviews).

## Tasks

- [x] T1 (S1-S3): Code accepts the new phase model: phase_order 0 for preseason and recesses, labels and colors, level mix columns, browsing tabs during a pending preseason, dead 11-phase code removed. Route: inline (no writer trigger). Risk: item 3 (plan_phases columns read by the app; additive).
- [x] T2 (S1-S3): Replace `plan_phases` rows in the real Sheet. Route: inline, one-off script outside the repo. Risk: item 1 (destructive; authorized in S2).
- [x] T3 (S4): Regenerate TEM0001 `season_weeks.plan_phase_id` and `season_sessions`. Route: inline, same script. Risk: item 1.
- [x] T4: Verify live data through the app reader and the browser.

## Log

- L1 (2026-11-27, user): the S1 message with the pasted table.
- L2 (user): the S2 message.
- L3 (user): «No, la del 22 (S32)»; then «disculpa me confundi, hagamos que semana santa sea la division entre M2 y M3».
- L4: Live Sheet before the change: 11 phases CAD27-MES01..MES11 (MES11 assessment, S42); plan rows 22 per section for mesociclo 1-3; tests at S1, S21, S42; season TEM0001 starts 2026-08-17, holidays 2026-12-21, 2026-12-28, 2027-03-22; 42 season weeks, 114 sessions, 0 done.
- L5: Decisions. Recesses are phases of type `holiday` so that `alignCadeteCatalog` keeps 42 contiguous weeks. phase_order 0 marks the preseason and recesses (never matches plan rows, which start at 1). Phase names: «Pretemporada», «Navidad», «Semana Santa»; for M1-M3 the name is the «QUÉ SE BUSCA» text and the objective repeats it. Loads (not in the table) are the rounded average of the old phases they replace: PT 5, M1 7, M2 7.5, M3 7; recesses 0. Level mix stored in new columns `level_0_pct`, `level_1_2_pct`, `level_3_4_pct`. S42 no longer is an assessment phase: the tests stay in the Evaluaciones tab (milestones S1, S21, S42).
- L6 (2026-11-28): T1 done, uncommitted: phases sorted by week (order 0 repeats), `phaseKindLabel`, `mesocycleLabel` by name for order 0, own color for order 0, pending message «El plan de Pretemporada…», `levelMix` from `level_0_pct`/`level_1_2_pct`/`level_3_4_pct`, tabs browsable while the plan is pending, old 11-phase guide removed from `cadeteAnnualPlan.ts`, 42-week calendar labels PT ≤6, M1 ≤20, M2 ≤32, M3. RED observed (8 failing), then `node --test tests/*.mjs` 70/70. Build not re-run after T1; README not yet updated for the periods.
- L7: Migration script (scratchpad, not committed): `migrate-periods.mjs`, run from the repo root with `node --env-file=.env <script> [--apply]`. Dry run OK: 6 phases written as above; TEM0001 weeks PT 6, M1 12, Navidad 2, M2 11, Semana Santa 1, M3 10; sessions 114 → 117 (S42 now a training week), 0 done, 0 sections to keep. The user rejected the `--apply` run and said «vamos a seguir mañana». The real Sheet is unchanged (still 11 phases).
- L8 (2026-11-28): user «Sí, aplicala». `--apply` run: read-back 6 phases, 42 weeks, 117 sessions, 0 dangling. Tests 70/70, `nuxi build` OK, README updated for the periods. T2 and T3 done.
- L9 (2026-11-28, incident): opening the app in the browser (user's dev server on :3000) showed «Sheets no disponible» first, then an empty «Mis equipos». Raw read afterwards: `teams`, `seasons`, `season_weeks`, `season_sessions`, `season_holidays`, `players`, `team_players` header only; `coaches` (2), `team_coaches` (5), catalog intact. Probable cause, not yet proven: the first `/api/sheets-db` load failed, `loadDatabaseFromSheets` reset the state to empty, and a later `saveState()` synced the empty operational tables. Tab closed; no further writes. Recovery: user restores the Sheet from Google version history (service account has no Drive scope).
- L10 (2026-11-28, user): «no yo borre los equipo». Not an incident: the user deleted the team from the app. Consistent with `deleteTeamCascade` (removes team, seasons, weeks, sessions, team_players; keeps `team_coaches`). The probable cause in L9 is withdrawn. T4 needs a new team and season to check the periods in the browser.
- L11 (2026-11-28, user «Sí, creala»): created test team EQU0001 «Cadete Prueba» (Club Prueba) and season TEM0001 from 2026-08-17 through the app. Browser: week 15 shows Mesociclo 1, load 7/10, sessions 43-45; annual structure lists PT S1-6 (35·45·20), M1 S7-18 (30·45·25), Navidad S19-20, M2 S21-31 (25·45·30, load 7.5), Semana Santa S32, M3 S33-42 (25·35·40); week 1 shows «El plan de Pretemporada está pendiente de confirmar…». Sheet read-back: 42 weeks, 117 sessions (PT 18, M1 36, M2 33, M3 30), 0 dangling. Nit: the Semana Santa card reads «Semanas 32–32». T4 done; nothing committed yet.
- L12 (2026-11-28): committed (bfb427a, a4a983b), merged into master (fbcf974) and pushed. Flow prompts written in `PROMPTS-IMAGENES-FLOW.md` (root, uncommitted): flat illustration, style reference + character sheet `@jugador`, 290 prompts for 145 exercises (row 146 of `ejercicios` is a note), list «Revisar antes de generar». Batch flow: initials with the sheet; finals with the sheet + that exercise's initial. Images stay local in `public/images/exercises/` as `EJ-XXX-inicial.webp` / `EJ-XXX-final.webp`. Test team EQU0001 «Cadete Prueba» still in the real Sheet.
- Next (2026-11-29): commit the prompts md if wanted; user reviews doubtful prompts and generates images; then wire real images in `app/shared/exerciseImages.ts`; decide whether to keep the test team; nit «Semanas 32–32».
- Old next: commit on user request; then exercise image prompts for Flow (2 images per exercise, start and end position, coherent style, references first) — prompts only. (T2+T3), then re-run the build, update the README, check in the browser (T4). Then: exercise image prompts for Flow (2 images per exercise, start and end position, coherent style, references first) — prompts only.
