import { PLAN_SECTIONS, planSectionLabel, type PlanSection } from './planSection.ts'

export type { PlanSection } from './planSection.ts'
export type Frequency = 1 | 2 | 3
export type TrainingDay = 'dia1' | 'dia2' | 'dia3'
export type AgeCategory = 'alevin' | 'infantil' | 'cadete' | 'juvenil'
export type PhaseType = 'training' | 'holiday' | 'assessment'

export const TRAINING_DAYS: readonly TrainingDay[] = ['dia1', 'dia2', 'dia3']

/** One row of the `ejercicios` sheet. */
export interface ExerciseRecord {
  id: string
  name: string
  tips: string[]
  easier: string
  harder: string
}

/** One row of the `plan` sheet: an exercise inside a block of a mesocycle section. */
export interface PlanItemRecord {
  id: string
  /** Matches `MesocycleRecord.phaseOrder`. */
  mesocycleOrder: number
  block: string
  section: PlanSection
  category: string
  itemNumber: number
  exerciseId: string
  /** Optional tip that only applies to this row. */
  description: string
  /** Repetitions text, e.g. "X6 POR LADO". */
  load: string
  /** Work time per exercise, in seconds. */
  seconds: number
}

export interface MacrocycleRecord {
  id: string
  name: string
  ageCategory: AgeCategory
  totalWeeks: number
}

export interface MesocycleRecord {
  id: string
  macrocycleId: string
  phaseOrder: number
  type: PhaseType
  name: string
  weekStart: number
  weekEnd: number
  objective: string
  load: number
  /** Share of the block per player level (0 · I-II · III-IV), in percent; absent when not set. */
  levelMix?: PhaseLevelMix
}

export interface PhaseLevelMix {
  level0: number
  level12: number
  level34: number
}

export type MicrocycleStatus = 'planned' | 'active' | 'completed'

/** A week of a season (tab `season_weeks`). Objective and load come from its phase. */
export interface MicrocycleRecord {
  id: string
  seasonId: string
  /** Phase of the plan template (`plan_phase_id`). */
  mesocycleId: string
  weekNumber: number
  weekStart: string
  weekEnd: string
  status: MicrocycleStatus
}

export interface TestRecord {
  id: string
  macrocycleId: string
  testOrder: number
  name: string
  protocol: string
  milestoneWeeks: string[]
}

/** A session of one training day, derived from the plan rows of a mesocycle section. */
export interface PlanSessionRecord {
  /** `${mesocycleId}-${section}`: every day of the mesocycle shares the same content per section. */
  id: string
  mesocycleId: string
  section: PlanSection
  day: TrainingDay
  order: number
  name: string
  focus: string
  totalMinutes: number
  totalSeconds: number
}

export interface HydratedBlockExercise {
  id: string
  blockId: string
  exerciseId: string
  itemOrder: number
  category: string
  dose: string
  tip: string
  exercise: ExerciseRecord
}

export interface HydratedSessionBlock {
  id: string
  sessionId: string
  blockOrder: number
  name: string
  minutes: number
  seconds: number
  format: string
  items: HydratedBlockExercise[]
}

export interface HydratedPhaseSession {
  plan: MacrocycleRecord
  phase: MesocycleRecord
  weekNumber: number
  weekInPhase: number
  loadIndex: number
  isDeload: boolean
  section: PlanSection
  session: PlanSessionRecord
  blocks: HydratedSessionBlock[]
}

export interface TrainingCatalogTables {
  macrocycles: MacrocycleRecord[]
  mesocycles: MesocycleRecord[]
  planItems: PlanItemRecord[]
  exercises: ExerciseRecord[]
  tests: TestRecord[]
}

export const defaultTrainingCatalog: TrainingCatalogTables = {
  macrocycles: [],
  mesocycles: [],
  planItems: [],
  exercises: [],
  tests: [],
}

/** Display order of the plan blocks; unknown blocks follow in sheet order. */
export const PLAN_BLOCK_ORDER: readonly string[] = ['Activa', 'Rápido', 'Fuerte', 'Juega']

export type TrainingDataIssueCode =
  | 'missing-plan'
  | 'missing-phase'
  | 'pending-plan'
  | 'missing-exercise'

export interface TrainingDataStatus {
  available: boolean
  code?: TrainingDataIssueCode
  message?: string
}

export class TrainingDataUnavailableError extends Error {
  readonly code: TrainingDataIssueCode

  constructor(code: TrainingDataIssueCode, message: string) {
    super(message)
    this.code = code
    this.name = 'TrainingDataUnavailableError'
  }
}

function unavailable(code: TrainingDataIssueCode, message: string): never {
  throw new TrainingDataUnavailableError(code, message)
}

function findMacrocycle(
  ageCategory: AgeCategory,
  catalog: TrainingCatalogTables,
  macrocycleId?: string,
): MacrocycleRecord | undefined {
  return catalog.macrocycles.find(
    (plan) =>
      (macrocycleId !== undefined ? plan.id === macrocycleId : plan.ageCategory === ageCategory) &&
      plan.ageCategory === ageCategory,
  )
}

function missingPlanMessage(ageCategory: AgeCategory, macrocycleId?: string): string {
  return macrocycleId !== undefined
    ? `No existe el plan ${macrocycleId} de esta temporada.`
    : `No hay un plan disponible para la categoría ${ageCategory}.`
}

function findPhaseForWeek(
  macrocycleId: string,
  weekNumber: number,
  catalog: TrainingCatalogTables,
  mesocycleId?: string,
): MesocycleRecord | undefined {
  return catalog.mesocycles.find(
    (item) =>
      item.macrocycleId === macrocycleId &&
      (mesocycleId === undefined || item.id === mesocycleId) &&
      weekNumber >= item.weekStart &&
      weekNumber <= item.weekEnd,
  )
}

function pendingPlanMessage(phase: MesocycleRecord): string {
  return phase.phaseOrder >= 1
    ? `El plan del mesociclo ${phase.phaseOrder} (${phase.name}) está pendiente de confirmar.`
    : `El plan de ${phase.name} está pendiente de confirmar.`
}

/** Plan rows of one mesocycle section, in block and exercise order. */
export function getPlanItems(
  phase: MesocycleRecord,
  section: PlanSection,
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
): PlanItemRecord[] {
  const items = catalog.planItems.filter(
    (item) => item.mesocycleOrder === phase.phaseOrder && item.section === section,
  )
  const blockRank = (block: string): number => {
    const known = PLAN_BLOCK_ORDER.indexOf(block)
    if (known >= 0) return known
    return PLAN_BLOCK_ORDER.length + items.findIndex((item) => item.block === block)
  }
  return [...items].sort(
    (a, b) => blockRank(a.block) - blockRank(b.block) || a.itemNumber - b.itemNumber,
  )
}

/**
 * Verifies the data required to render the session of one season week.
 * A mesocycle without plan rows is reported as `pending-plan`.
 */
export function getTrainingDataStatus(
  params: {
    ageCategory: AgeCategory
    macrocycleId?: string
    mesocycleId?: string
    weekNumber: number
    day: TrainingDay
  },
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
): TrainingDataStatus {
  const plan = findMacrocycle(params.ageCategory, catalog, params.macrocycleId)
  if (!plan) {
    return { available: false, code: 'missing-plan', message: missingPlanMessage(params.ageCategory, params.macrocycleId) }
  }

  const phase = findPhaseForWeek(plan.id, params.weekNumber, catalog, params.mesocycleId)
  if (!phase) {
    return { available: false, code: 'missing-phase', message: 'No hay una fase configurada para esta semana.' }
  }

  const items = PLAN_SECTIONS.flatMap((section) => getPlanItems(phase, section, catalog))
  if (!items.length) {
    return { available: false, code: 'pending-plan', message: pendingPlanMessage(phase) }
  }

  const missingExercise = items.find(
    (item) => !catalog.exercises.some((exercise) => exercise.id === item.exerciseId),
  )
  if (missingExercise) {
    return {
      available: false,
      code: 'missing-exercise',
      message: `No existe el ejercicio ${missingExercise.exerciseId} referenciado por el plan.`,
    }
  }

  return { available: true }
}

export function resolveMacrocycle(
  ageCategory: AgeCategory = 'cadete',
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
  macrocycleId?: string,
): MacrocycleRecord {
  return findMacrocycle(ageCategory, catalog, macrocycleId)
    ?? unavailable('missing-plan', missingPlanMessage(ageCategory, macrocycleId))
}

export interface MesocycleWeekContext {
  phase: MesocycleRecord
  weekNumber: number
  weekInPhase: number
  loadIndex: number
  isDeload: boolean
}

export function getMesocycles(
  macrocycleId: string,
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
): MesocycleRecord[] {
  return catalog.mesocycles
    .filter((phase) => phase.macrocycleId === macrocycleId)
    // Preseason and recesses share phase order 0, so phases are listed in calendar order.
    .sort((a, b) => a.weekStart - b.weekStart || a.phaseOrder - b.phaseOrder)
}

export function getMesocycleForWeek(
  macrocycleId: string,
  weekNumber: number,
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
  mesocycleId?: string,
): MesocycleWeekContext {
  const plan = catalog.macrocycles.find((item) => item.id === macrocycleId)
  if (!plan) return unavailable('missing-plan', `No existe el plan ${macrocycleId}.`)
  const clampedWeek = Math.max(1, Math.min(plan.totalWeeks, weekNumber))
  const phase = findPhaseForWeek(macrocycleId, clampedWeek, catalog, mesocycleId)
  if (!phase) {
    return unavailable('missing-phase', `No hay una fase configurada para la semana ${clampedWeek}.`)
  }
  const weekInPhase = Math.max(1, clampedWeek - phase.weekStart + 1)
  const weeksInPhase = phase.weekEnd - phase.weekStart + 1
  const loadIndex = phase.load
  const isDeload = phase.type === 'training' && weekInPhase === weeksInPhase && loadIndex <= 4
  return { phase, weekNumber: clampedWeek, weekInPhase, loadIndex, isDeload }
}

// Sessions already scheduled in the season before weekNumber: every training week
// before it adds `frequency` sessions, while holiday or rest weeks add none.
export function getSeasonSessionOffset(
  macrocycleId: string,
  weekNumber: number,
  frequency: Frequency,
  isHolidayWeek: (week: number) => boolean,
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
): number {
  let sessions = 0
  for (let week = 1; week < weekNumber; week++) {
    if (isHolidayWeek(week)) continue
    try {
      if (getMesocycleForWeek(macrocycleId, week, catalog).phase.type === 'training') {
        sessions += frequency
      }
    } catch {
      continue
    }
  }
  return sessions
}

function totalSecondsOf(items: PlanItemRecord[]): number {
  return items.reduce((sum, item) => sum + item.seconds, 0)
}

function totalMinutesOf(items: PlanItemRecord[]): number {
  return Math.round(totalSecondsOf(items) / 60)
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (!seconds) return `${minutes} min`
  return minutes ? `${minutes} min ${seconds} s` : `${seconds} s`
}

function planSessionsFor(
  phase: MesocycleRecord,
  section: PlanSection,
  items: PlanItemRecord[],
  frequency: Frequency,
): PlanSessionRecord[] {
  const totalMinutes = totalMinutesOf(items)
  const totalSeconds = totalSecondsOf(items)
  return TRAINING_DAYS.slice(0, frequency).map((day, index) => ({
    id: `${phase.id}-${section}`,
    mesocycleId: phase.id,
    section,
    day,
    order: index + 1,
    name: planSectionLabel(section),
    focus: phase.name,
    totalMinutes,
    totalSeconds,
  }))
}

/** One training day of the week with the sections the coach can choose from. */
export interface DaySessionOptions {
  day: TrainingDay
  order: number
  focus: string
  /** One session per section with plan rows, in section order (Carga, then Afinamiento). */
  variants: PlanSessionRecord[]
}

/** One entry per training day of the week; every day offers the same sections of the mesocycle. */
export function getWeeklySessionsForMesocycle(
  phase: MesocycleRecord,
  frequency: Frequency,
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
): DaySessionOptions[] {
  const sessionsBySection = PLAN_SECTIONS
    .map((section) => ({ section, items: getPlanItems(phase, section, catalog) }))
    .filter(({ items }) => items.length)
    .map(({ section, items }) => planSessionsFor(phase, section, items, frequency))
  if (!sessionsBySection.length) return unavailable('pending-plan', pendingPlanMessage(phase))

  return TRAINING_DAYS.slice(0, frequency).map((day, index) => ({
    day,
    order: index + 1,
    focus: phase.name,
    variants: sessionsBySection.map((sessions) => sessions[index]!),
  }))
}

function formatDose(item: PlanItemRecord): string {
  const time = item.seconds > 0 ? `${item.seconds}"` : ''
  return [item.load, time].filter(Boolean).join(' · ')
}

export function getHydratedSession(
  params: {
    ageCategory?: AgeCategory
    macrocycleId?: string
    mesocycleId?: string
    frequency: Frequency
    weekNumber?: number
    day: TrainingDay
    /** Section the coach opened; Carga (A) when not given. */
    section?: PlanSection
  },
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
): HydratedPhaseSession {
  const plan = resolveMacrocycle(params.ageCategory || 'cadete', catalog, params.macrocycleId)
  const weekNumber = params.weekNumber || 1
  const { phase, weekInPhase, loadIndex, isDeload } =
    getMesocycleForWeek(plan.id, weekNumber, catalog, params.mesocycleId)

  const section = params.section ?? 'A'
  const items = getPlanItems(phase, section, catalog)
  if (!items.length) return unavailable('pending-plan', pendingPlanMessage(phase))

  const session = planSessionsFor(phase, section, items, params.frequency)
    .find((item) => item.day === params.day)
  if (!session) {
    return unavailable('pending-plan', 'No hay una sesión configurada para el día seleccionado.')
  }

  const blockNames = [...new Set(items.map((item) => item.block))]
  const blocks: HydratedSessionBlock[] = blockNames.map((blockName, blockIndex) => {
    const blockId = `${session.id}-${blockName}`
    const blockItems = items.filter((item) => item.block === blockName)
    return {
      id: blockId,
      sessionId: session.id,
      blockOrder: blockIndex + 1,
      name: blockName,
      minutes: totalMinutesOf(blockItems),
      seconds: totalSecondsOf(blockItems),
      format: [...new Set(blockItems.map((item) => item.category).filter(Boolean))].join(' · '),
      items: blockItems.map((item) => {
        const exercise = catalog.exercises.find((ex) => ex.id === item.exerciseId)
          ?? unavailable('missing-exercise', `No existe el ejercicio ${item.exerciseId} referenciado por el plan.`)
        return {
          id: item.id,
          blockId,
          exerciseId: item.exerciseId,
          itemOrder: item.itemNumber,
          category: item.category,
          dose: formatDose(item),
          tip: item.description,
          exercise,
        }
      }),
    }
  })

  return { plan, phase, weekNumber, weekInPhase, loadIndex, isDeload, section, session, blocks }
}

export function getPlanTests(
  macrocycleId: string,
  catalog: TrainingCatalogTables = defaultTrainingCatalog,
): TestRecord[] {
  return catalog.tests.filter((item) => item.macrocycleId === macrocycleId)
}
