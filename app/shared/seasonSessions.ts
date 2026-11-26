import { planSectionForWeek } from './planSection.ts'
import { getPlanItems, TRAINING_DAYS, type MesocycleRecord, type TrainingCatalogTables, type TrainingDay } from './training.ts'

const DAY_MS = 86_400_000
const WEEK_MS = 7 * DAY_MS

export interface SeasonSessionRecord {
  seasonId: string
  sessionNumber: number
  weekNumber: number
  day: TrainingDay
  mesocycleId: string
  sessionId: string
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

    // Every day of the week shares the plan session of the week's section; '' while the plan is pending.
    const section = planSectionForWeek(weekNumber, phase)
    const sessionId = getPlanItems(phase, section, catalog).length ? `${phase.id}-${section}` : ''
    for (let index = 0; index < season.frequency; index++) {
      rows.push({
        seasonId: season.id,
        sessionNumber: rows.length + 1,
        weekNumber,
        day: TRAINING_DAYS[index]!,
        mesocycleId: phase.id,
        sessionId,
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
 * First exercise of a plan session (`${mesocycleId}-${section}`): first item of its first block.
 * Derived from the catalog on demand, so it never goes stale.
 */
export function firstExerciseIdOf(sessionId: string, catalog: TrainingCatalogTables): string | undefined {
  for (const phase of catalog.mesocycles) {
    for (const section of ['A', 'B'] as const) {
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
