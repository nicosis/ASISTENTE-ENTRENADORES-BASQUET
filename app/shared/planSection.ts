export type PlanSection = 'A' | 'B'

/** Number of consecutive season weeks that share one plan section. */
export const PLAN_SECTION_WEEKS = 4

/**
 * Plan section for a 1-based season week. Sections alternate every
 * PLAN_SECTION_WEEKS weeks from the season start (A, B, A, B...),
 * holiday weeks included. Invalid weeks fall back to section A.
 */
export function planSectionForWeek(weekNumber: number): PlanSection {
  if (!Number.isInteger(weekNumber) || weekNumber < 1) return 'A'
  return Math.floor((weekNumber - 1) / PLAN_SECTION_WEEKS) % 2 === 0 ? 'A' : 'B'
}
