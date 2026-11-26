export type PlanSection = 'A' | 'B'

/** Number of consecutive weeks of a mesocycle that share one plan section. */
export const PLAN_SECTION_WEEKS = 2

/** "Mesociclo 3 · Fuerza base"; empty when no mesocycle is selected (phaseOrder < 1). */
export function mesocycleLabel(phase: { phaseOrder: number; name: string }): string {
  if (!(phase.phaseOrder >= 1)) return ''
  return [`Mesociclo ${phase.phaseOrder}`, phase.name].filter(Boolean).join(' · ')
}

/**
 * Plan section for a season week inside its mesocycle. Sections alternate every
 * PLAN_SECTION_WEEKS weeks counted from the mesocycle's first week (A, A, B, B, A...),
 * and every mesocycle starts again at A. Invalid weeks or weeks before the
 * mesocycle fall back to section A.
 */
export function planSectionForWeek(weekNumber: number, phase: { weekStart: number }): PlanSection {
  const weekInPhase = weekNumber - phase.weekStart + 1
  if (!Number.isInteger(weekInPhase) || weekInPhase < 1) return 'A'
  return Math.floor((weekInPhase - 1) / PLAN_SECTION_WEEKS) % 2 === 0 ? 'A' : 'B'
}
