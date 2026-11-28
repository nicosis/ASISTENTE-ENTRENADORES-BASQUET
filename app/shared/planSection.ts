export type PlanSection = 'A' | 'B'

/**
 * Both sections coexist in every session of the mesocycle: the coach picks one per session,
 * depending on the weekend games or on how the team looks that day.
 */
export const PLAN_SECTIONS: readonly PlanSection[] = ['A', 'B']

const PLAN_SECTION_LABELS: Record<PlanSection, string> = {
  A: 'Carga',
  B: 'Afinamiento',
}

/** Name the coach sees for a section: A is "Carga", B is "Afinamiento". */
export function planSectionLabel(section: PlanSection): string {
  return PLAN_SECTION_LABELS[section]
}

/** Reads a stored section; '' when the value is not A or B (no section chosen). */
export function parsePlanSection(value: unknown): PlanSection | '' {
  const normalized = typeof value === 'string' ? value.trim().toUpperCase() : ''
  return normalized === 'A' || normalized === 'B' ? normalized : ''
}

/**
 * "Mesociclo 3 · Fuerza base". The preseason and the recesses (phase order 0) show only their
 * name ("Pretemporada", "Navidad"); empty when no phase is selected.
 */
export function mesocycleLabel(phase: { phaseOrder: number; name: string }): string {
  if (!(phase.phaseOrder >= 1)) return phase.name
  return [`Mesociclo ${phase.phaseOrder}`, phase.name].filter(Boolean).join(' · ')
}

/** Kind of phase for headings: "Mesociclo N", "Pretemporada" (order 0), "Receso" or "Evaluación". */
export function phaseKindLabel(phase: { phaseOrder: number; type: string }): string {
  if (phase.type === 'holiday') return 'Receso'
  if (phase.type === 'assessment') return 'Evaluación'
  return phase.phaseOrder >= 1 ? `Mesociclo ${phase.phaseOrder}` : 'Pretemporada'
}
