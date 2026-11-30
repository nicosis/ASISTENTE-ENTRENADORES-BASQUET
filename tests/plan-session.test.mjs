import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  formatDuration,
  getHydratedSession,
  getMesocycles,
  getTrainingDataStatus,
  getWeeklySessionsForMesocycle,
} from '../app/shared/training.ts'

const phase = (order, weekStart, weekEnd) => ({
  id: `CAD27-MES0${order}`,
  macrocycleId: 'CAD27',
  phaseOrder: order,
  type: 'training',
  name: `Fase ${order}`,
  weekStart,
  weekEnd,
  objective: '',
  load: 5,
})

const item = (id, block, section, itemNumber, exerciseId, extra = {}) => ({
  id,
  mesocycleOrder: 1,
  block,
  section,
  category: 'Movilidad',
  itemNumber,
  exerciseId,
  description: '',
  load: 'X8',
  seconds: 30,
  ...extra,
})

const catalog = {
  macrocycles: [{ id: 'CAD27', name: 'Plan', ageCategory: 'cadete', totalWeeks: 42 }],
  mesocycles: [phase(1, 1, 3), phase(2, 4, 6)],
  planItems: [
    item('M01-FUE-A-001', 'Fuerte', 'A', 1, 'EJ-003', { category: 'Tren inferior', load: 'X6 POR LADO', seconds: 60 }),
    item('M01-ACT-A-002', 'Activa', 'A', 2, 'EJ-002', { description: 'Tip propio' }),
    item('M01-ACT-A-001', 'Activa', 'A', 1, 'EJ-001'),
    item('M01-ACT-B-001', 'Activa', 'B', 1, 'EJ-004'),
  ],
  exercises: ['EJ-001', 'EJ-002', 'EJ-003', 'EJ-004'].map((id) => ({
    id, name: `Ejercicio ${id}`, tips: ['t1'], easier: '', harder: '',
  })),
  tests: [],
}

const params = { ageCategory: 'cadete', macrocycleId: 'CAD27', frequency: 3, day: 'dia2' }

test('a session opens the plan rows of the chosen section: Carga is section A', () => {
  const session = getHydratedSession({ ...params, weekNumber: 2, section: 'A' }, catalog)
  assert.equal(session.section, 'A')
  assert.equal(session.session.id, 'CAD27-MES01-A')
  assert.equal(session.session.name, 'Carga')
  assert.equal(session.session.day, 'dia2')
  assert.deepEqual(session.blocks.map((block) => block.name), ['Activa', 'Fuerte'])
  assert.deepEqual(session.blocks[0].items.map((entry) => entry.exerciseId), ['EJ-001', 'EJ-002'])
  assert.equal(session.blocks[0].items[1].tip, 'Tip propio')
  assert.equal(session.blocks[1].items[0].dose, 'X6 POR LADO · 60"')
  assert.equal(session.blocks[1].seconds, 60)
  assert.equal(session.blocks[1].format, 'Tren inferior')
  assert.equal(session.session.totalSeconds, 120)
})

test('a block keeps its exact duration in seconds, without rounding', () => {
  const planItems = catalog.planItems.map((entry) =>
    entry.block === 'Activa' && entry.section === 'A' ? { ...entry, seconds: 45 } : entry,
  )
  const session = getHydratedSession({ ...params, weekNumber: 2, section: 'A' }, { ...catalog, planItems })
  assert.equal(session.blocks[0].seconds, 90)
  assert.equal(session.blocks[1].seconds, 60)
  assert.equal(session.session.totalSeconds, 150)
})

test('formatDuration shows minutes and the remaining seconds', () => {
  assert.equal(formatDuration(90), '1 min 30 s')
  assert.equal(formatDuration(60), '1 min')
  assert.equal(formatDuration(45), '45 s')
  assert.equal(formatDuration(0), '0 min')
})

test('Afinamiento opens section B in any week of the mesocycle', () => {
  const withLongPhase = { ...catalog, mesocycles: [phase(1, 1, 8)] }
  for (const weekNumber of [1, 2, 3, 4, 5, 8]) {
    const session = getHydratedSession({ ...params, weekNumber, section: 'B' }, withLongPhase)
    assert.equal(session.section, 'B')
    assert.equal(session.session.id, 'CAD27-MES01-B')
    assert.equal(session.session.name, 'Afinamiento')
    assert.deepEqual(session.blocks[0].items.map((entry) => entry.exerciseId), ['EJ-004'])
  }
})

test('without a chosen section a session opens Carga, whatever the week', () => {
  const withLongPhase = { ...catalog, mesocycles: [phase(1, 1, 8)] }
  for (const weekNumber of [1, 3, 4, 7]) {
    assert.equal(getHydratedSession({ ...params, weekNumber }, withLongPhase).section, 'A')
  }
})

test('every training day of the week offers Carga and Afinamiento', () => {
  const sessions = getWeeklySessionsForMesocycle(catalog.mesocycles[0], 3, catalog)
  assert.deepEqual(sessions.map((entry) => [entry.day, entry.order]), [['dia1', 1], ['dia2', 2], ['dia3', 3]])
  for (const entry of sessions) {
    assert.equal(entry.focus, 'Fase 1')
    assert.deepEqual(entry.variants.map((variant) => [variant.section, variant.name, variant.id, variant.totalSeconds]), [
      ['A', 'Carga', 'CAD27-MES01-A', 120],
      ['B', 'Afinamiento', 'CAD27-MES01-B', 30],
    ])
    assert.ok(entry.variants.every((variant) => variant.day === entry.day))
  }
  assert.equal(getWeeklySessionsForMesocycle(catalog.mesocycles[0], 2, catalog).length, 2)
})

test('a section without plan rows is left out of the day options', () => {
  const onlyA = { ...catalog, planItems: catalog.planItems.filter((entry) => entry.section === 'A') }
  const [first] = getWeeklySessionsForMesocycle(onlyA.mesocycles[0], 1, onlyA)
  assert.deepEqual(first.variants.map((variant) => variant.section), ['A'])
  assert.throws(() => getHydratedSession({ ...params, weekNumber: 1, section: 'B' }, onlyA), { code: 'pending-plan' })
})

test('a mesocycle without plan rows is reported as pending', () => {
  const status = getTrainingDataStatus({ ...params, weekNumber: 5 }, catalog)
  assert.equal(status.available, false)
  assert.equal(status.code, 'pending-plan')
  assert.match(status.message, /mesociclo 2 \(Fase 2\) está pendiente de confirmar/)
  assert.throws(() => getHydratedSession({ ...params, weekNumber: 5 }, catalog), { code: 'pending-plan' })
  assert.throws(() => getWeeklySessionsForMesocycle(catalog.mesocycles[1], 3, catalog), { code: 'pending-plan' })
})

test('a preseason without plan rows is reported as pending by its name', () => {
  const preseason = { ...phase(1, 1, 6), id: 'CAD27-PT', phaseOrder: 0, name: 'Pretemporada' }
  const withPreseason = { ...catalog, mesocycles: [preseason, { ...phase(1, 7, 18) }] }
  const status = getTrainingDataStatus({ ...params, weekNumber: 2 }, withPreseason)
  assert.equal(status.code, 'pending-plan')
  assert.equal(status.message, 'El plan de Pretemporada está pendiente de confirmar.')
  // Plan rows of mesocycle 1 never leak into the preseason (phase order 0).
  assert.equal(getHydratedSession({ ...params, weekNumber: 7 }, withPreseason).session.id, 'CAD27-MES01-A')
})

test('phases are listed in calendar order, with the preseason and recesses (order 0) in place', () => {
  const mesocycles = [
    { ...phase(2, 21, 31), id: 'M2' },
    { ...phase(1, 32, 32), id: 'SS', phaseOrder: 0, type: 'holiday' },
    { ...phase(1, 7, 18), id: 'M1' },
    { ...phase(1, 1, 6), id: 'PT', phaseOrder: 0 },
    { ...phase(1, 19, 20), id: 'NAV', phaseOrder: 0, type: 'holiday' },
  ]
  assert.deepEqual(getMesocycles('CAD27', { ...catalog, mesocycles }).map((entry) => entry.id), ['PT', 'M1', 'NAV', 'M2', 'SS'])
})

test('a plan row pointing to an unknown exercise is reported, in either section', () => {
  const broken = { ...catalog, exercises: catalog.exercises.filter((entry) => entry.id !== 'EJ-003') }
  const status = getTrainingDataStatus({ ...params, weekNumber: 1 }, broken)
  assert.equal(status.code, 'missing-exercise')
  assert.match(status.message, /EJ-003/)
  const brokenB = { ...catalog, exercises: catalog.exercises.filter((entry) => entry.id !== 'EJ-004') }
  assert.equal(getTrainingDataStatus({ ...params, weekNumber: 1 }, brokenB).code, 'missing-exercise')
  assert.deepEqual(getTrainingDataStatus({ ...params, weekNumber: 1 }, catalog), { available: true })
})
