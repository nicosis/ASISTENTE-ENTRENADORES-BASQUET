import { PLAN_SECTIONS, type PlanSection } from './planSection.ts'
import { getPlanItems, TRAINING_DAYS, type MesocycleRecord, type TrainingCatalogTables, type TrainingDay } from './training.ts'

const DAY_MS = 86_400_000
const WEEK_MS = 7 * DAY_MS

export interface SeasonSessionRecord {
  /** `${seasonId}-S${NNN}` with the session number of the season. */
  id: string
  seasonId: string
  sessionNumber: number
  weekNumber: number
  day: TrainingDay
  /** Phase of the plan template (`plan_phase_id`). */
  mesocycleId: string
  /** Plan session `${phaseId}-${section}` of the chosen section (`plan_session_id`); '' until the coach chooses. */
  sessionId: string
  /** Section the coach chose for this session: A (Carga) or B (Afinamiento); '' until chosen. */
  section: PlanSection | ''
  /** ISO datetime when the session was marked done; '' when it is not done. */
  doneAt: string
}

export function seasonSessionId(seasonId: string, sessionNumber: number): string {
  return `${seasonId}-S${String(sessionNumber).padStart(3, '0')}`
}

function weekSessions(rows: SeasonSessionRecord[], seasonId: string, weekNumber: number): SeasonSessionRecord[] {
  return rows
    .filter((row) => row.seasonId === seasonId && row.weekNumber === weekNumber)
    .sort((first, second) => first.sessionNumber - second.sessionNumber)
}

/** Sessions of a week marked as done, counted in order (the app marks them one after another). */
export function doneCountForWeek(rows: SeasonSessionRecord[], seasonId: string, weekNumber: number): number {
  const sessions = weekSessions(rows, seasonId, weekNumber)
  const firstPending = sessions.findIndex((row) => !row.doneAt)
  return firstPending === -1 ? sessions.length : firstPending
}

/**
 * Marks the first `count` sessions of a week as done and the rest as not done.
 * Sessions that stay done keep their original `doneAt`. Returns new row objects only for changed rows.
 */
export function setWeekSessionsDone(
  rows: SeasonSessionRecord[],
  seasonId: string,
  weekNumber: number,
  count: number,
  now: string,
): SeasonSessionRecord[] {
  const order = new Map(weekSessions(rows, seasonId, weekNumber).map((row, index) => [row.id, index]))
  return rows.map((row) => {
    const index = order.get(row.id)
    if (index === undefined) return row
    const done = index < count
    if (done && !row.doneAt) return { ...row, doneAt: now }
    if (!done && row.doneAt) return { ...row, doneAt: '' }
    return row
  })
}

export interface SeasonSessionInput {
  id: string
  macrocycleId: string
  startsAt: string
  frequency: number
  holidayWeeks: string[]
}

/**
 * One row per session of the season, numbered the same way the app counts them:
 * only training weeks count, holiday weeks are skipped, and each week contributes `frequency` sessions.
 */
export function buildSeasonSessions(
  season: SeasonSessionInput,
  totalWeeks: number,
  catalog: TrainingCatalogTables,
): SeasonSessionRecord[] {
  const seasonMonday = mondayOf(season.startsAt)
  const holidays = new Set(season.holidayWeeks)
  const rows: SeasonSessionRecord[] = []

  for (let weekNumber = 1; weekNumber <= totalWeeks; weekNumber++) {
    if (holidays.has(isoDate(seasonMonday + (weekNumber - 1) * WEEK_MS))) continue

    const phase = phaseForWeek(season.macrocycleId, weekNumber, catalog)
    if (phase?.type !== 'training') continue

    // No section is preset: the coach chooses Carga or Afinamiento on each session.
    for (let index = 0; index < season.frequency; index++) {
      const sessionNumber = rows.length + 1
      rows.push({
        id: seasonSessionId(season.id, sessionNumber),
        seasonId: season.id,
        sessionNumber,
        weekNumber,
        day: TRAINING_DAYS[index]!,
        mesocycleId: phase.id,
        sessionId: '',
        section: '',
        doneAt: '',
      })
    }
  }

  return rows
}

function phaseForWeek(
  macrocycleId: string,
  weekNumber: number,
  catalog: TrainingCatalogTables,
): MesocycleRecord | undefined {
  return catalog.mesocycles.find(
    (item) =>
      item.macrocycleId === macrocycleId &&
      weekNumber >= item.weekStart &&
      weekNumber <= item.weekEnd,
  )
}

/**
 * Records the section the coach chose for one session row, with its plan session.
 * Returns the same array when the row does not exist or already has that section.
 */
export function chooseSessionSection(
  rows: SeasonSessionRecord[],
  rowId: string,
  section: PlanSection,
): SeasonSessionRecord[] {
  const target = rows.find((row) => row.id === rowId)
  const sessionId = target ? `${target.mesocycleId}-${section}` : ''
  if (!target || (target.section === section && target.sessionId === sessionId)) return rows
  return rows.map((row) => (row === target ? { ...row, section, sessionId } : row))
}

/**
 * First exercise of a plan session (`${mesocycleId}-${section}`): first item of its first block.
 * Derived from the catalog on demand, so it never goes stale.
 */
export function firstExerciseIdOf(sessionId: string, catalog: TrainingCatalogTables): string | undefined {
  for (const phase of catalog.mesocycles) {
    for (const section of PLAN_SECTIONS) {
      if (`${phase.id}-${section}` === sessionId) return getPlanItems(phase, section, catalog)[0]?.exerciseId
    }
  }
  return undefined
}

function mondayOf(isoDate: string): number {
  const start = Date.parse(`${isoDate}T00:00:00Z`)
  return start - ((new Date(start).getUTCDay() + 6) % 7) * DAY_MS
}

function isoDate(timestamp: number): string {
  return new Date(timestamp).toISOString().slice(0, 10)
}
