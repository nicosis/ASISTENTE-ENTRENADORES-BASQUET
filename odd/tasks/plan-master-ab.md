Feature: replace the training catalog with the `plan` + `ejercicios` tables from master, rotating sections A/B every 4 weeks.
Branch: feat/plan-master-ab. Delivery strategy: ask-on-risk. Test runner: node --test tests/*.test.mjs.

## Specs
- S1: The current test data is replaced with master. User: "los datos actuales en la bbdd son de prueba asi que no pasa nada si perdemos algo. lo que quiero es remplazar los actuales por lo que tenemos en master".
- S2: `plan` defines the blocks of each session. User: "la tabla plan define los bloques de cada sesion". Columns: id, mesociclo, bloque, seccion, categoria, numero_ejercicio, ejercicio_id, descripcion, carga, tiempo.
- S3: Section A/B rotation. User: "si es A o B lo que define es que 1 mes de aplica A y al siguiente B en ciclo para daRLE variabvilidad a los ejercicios" and "si hay mas de dos meses vuelve al A en el tercer mes". Agreed rule: blocks of 4 weeks counted from season start, holiday weeks included: `section = floor((weekNumber - 1) / 4) % 2 === 0 ? 'A' : 'B'`. User: "si, dale con bloques de 4 semanas".
- S4: `ejercicios` keeps only master's columns. User: "en la tabla ejercicios, con las columnas actuales lo tenemos no hacen falta mas". Columns: ejercicio_id, nombre, tip_01, tip_02, tip_03, progresion_facil, progresion_dificil.
- S5: Mesocycle durations stay as in the current `mesocycles` table. User: "la duracion de los mesociclos es la correcta que tenemos actualmente en la bbss de la tabla mesocycles".
- S6: Only mesocycles 1-3 are confirmed; the rest arrive later. User: "solo tengo los 3 primeros mesociclos, el resto esta en camino". Agreed handling: a week whose mesocycle has no `plan` rows shows "plan pending" instead of an error; adding rows in Sheets needs no code change.

## Tasks
- T1 (S3): pure function for the A/B section with tests. Route: inline. Status: done (RED→GREEN, 4 tests). Commit d969d47.
- T2 (S2, S4): new catalog types and Sheets read/write for `plan` and `ejercicios`, reading by header name. Route: inline. Status: done (tests/plan-sheets.test.mjs, 6 tests). Commit ca3db12.
- T3 (S2, S5, S6): app builds sessions from mesocycle + section; pending state. Route: inline. Status: done (tests/plan-session.test.mjs, 5 tests; season-sessions updated). Commit ca3db12.
- T4 (S1): import master into the Sheet, removing the obsolete catalog tabs. Route: inline. Status: done (see L10).
- T5: verification. Status: partial: 56/56 tests, `nuxi build` OK, real Sheet read back OK (L10). UI not checked in the browser; `season_sessions` still holds old-model rows (L11).

## Log
- L1 (2026-11-26, user's original request): "mira, los datos actuales en la bbdd son de prueba asi que no pasa nada si perdemos algo. lo que quiero es remplazar los actuales por lo que tenemos en master, la tabla plan define los bloques de cada sesion, y si es A o B lo que define es que 1 mes de aplica A y al siguiente B en ciclo para daRLE variabvilidad a los ejercicios, me seguis? entonce sen la tabla ejercicios, con las columnas actuales lo tenemos no hacen falta mas, creo que como esta en master lo tendriamos no hace faltan todas de la bbdd en ejercicios porque no las usaremos, me seguis?"
- L2: Source file: G:\Mi unidad\ASISTENTE-ENTRENAMIENTO-BALONCESTO\master-normalizado.xlsx. `plan`: 132 rows, mesocycles 1-3, 22 items per section (Activa 10, Rápido 4, Fuerte 5, Juega 3). `ejercicios`: 146 rows; all 114 ids used by `plan` exist.
- L3: Mesocycles in the Sheet: MES01 weeks 1-3, MES02 4-6, MES03 7-10 (11 phases cover weeks 1-42).
- L4 (2026-11-26): exploration by a read-only explorer (mapping trigger: app.vue 3110 lines). All catalog consumers go through `getTrainingDataStatus` / `getHydratedSession` in app/shared/training.ts.
- L5: Decisions. Every training day of a week uses the same session (mesocycle + section). Plan rows link to `mesocycles` by `mesociclo` = `phase_order`, for any macrocycle. Block order Activa, Rápido, Fuerte, Juega. Dose = `carga · tiempo"`; block minutes = sum of `tiempo` / 60. `descripcion` is shown as the row tip ("Clave del entrenador"); exercise tips as the list. `tests` (combine) is kept; it references no exercises.
- L6: Removed with the old model: home sessions in holiday weeks (they referenced EX ids that master does not have); holiday weeks now show "no hay sesiones programadas". Removed odd/plan-data/buildCoachTemplate.mjs, plantilla-entrenador/ and exercises.json (built from removed fields). tests/weekly-doses.test.mjs removed (covered features no longer exist).
- L7: Test-first exception: T2/T3 tests were written right after the implementation, not before; T1 followed RED→GREEN.
- L8: Verification: `node --test tests/*.test.mjs` 56/56; `npx nuxi build` OK. No typecheck available (see README). RDD is off (global). Risk: none (catalog tabs are rebuilt by the import; the Sheet keeps version history).
- L9: Pending: run `node odd/plan-data/importCatalog.mjs --replace-catalog` against the real Sheet (deletes the six obsolete tabs); clear old `season_sessions` rows (session ids like CAD27-MES01-D01) so the app regenerates them; check the session page in the browser.
- L10 (2026-11-26): user: "Sí, importá". Ran `node --env-file=.env odd/plan-data/importCatalog.mjs --replace-catalog`: macrocycles 1, mesocycles 11, plan 132, ejercicios 146, tests 7. Read-back with `readDatabaseFromGoogleSheets`: same counts; the six obsolete tabs are gone (14 tabs left). Hydrated from the real Sheet: S1 CAD27-MES01-A, S5 CAD27-MES02-B, S9 CAD27-MES03-A, each with Activa(10) Rápido(4) Fuerte(5) Juega(3); S11 → pending-plan (mesocycle 4).
- L11: `season_sessions` in the Sheet still has 114 rows with old ids (CAD27-MES01-D01). Not touched: clearing it was not part of the import go-ahead. The app only backfills seasons without rows, so these rows stay stale until cleared.
