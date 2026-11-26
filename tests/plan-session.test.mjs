import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  getHydratedSession,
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

test('a week builds its session from the plan rows of its mesocycle and section', () => {
  const session = getHydratedSession({ ...params, weekNumber: 2 }, catalog)
  assert.equal(session.section, 'A')
  assert.equal(session.session.id, 'CAD27-MES01-A')
  assert.equal(session.session.day, 'dia2')
  assert.deepEqual(session.blocks.map((block) => block.name), ['Activa', 'Fuerte'])
  assert.deepEqual(session.blocks[0].items.map((entry) => entry.exerciseId), ['EJ-001', 'EJ-002'])
  assert.equal(session.blocks[0].items[1].tip, 'Tip propio')
  assert.equal(session.blocks[1].items[0].dose, 'X6 POR LADO · 60"')
  assert.equal(session.blocks[1].minutes, 1)
  assert.equal(session.blocks[1].format, 'Tren inferior')
  assert.equal(session.session.totalMinutes, 2)
})

test('every training day of the week shares the same plan session', () => {
  const sessions = getWeeklySessionsForMesocycle(catalog.mesocycles[0], 1, 3, catalog)
  assert.deepEqual(sessions.map((entry) => entry.day), ['dia1', 'dia2', 'dia3'])
  assert.ok(sessions.every((entry) => entry.id === 'CAD27-MES01-A'))
  assert.equal(getWeeklySessionsForMesocycle(catalog.mesocycles[0], 1, 2, catalog).length, 2)
})

test('section B rows are used in weeks 3-4 of the mesocycle, then A again', () => {
  const withLongPhase = { ...catalog, mesocycles: [phase(1, 1, 8)] }
  const session = getHydratedSession({ ...params, weekNumber: 3 }, withLongPhase)
  assert.equal(session.section, 'B')
  assert.deepEqual(session.blocks[0].items.map((entry) => entry.exerciseId), ['EJ-004'])
  assert.equal(getHydratedSession({ ...params, weekNumber: 5 }, withLongPhase).section, 'A')
})

test('a mesocycle without plan rows is reported as pending', () => {
  const status = getTrainingDataStatus({ ...params, weekNumber: 5 }, catalog)
  assert.equal(status.available, false)
  assert.equal(status.code, 'pending-plan')
  assert.match(status.message, /mesociclo 2 \(Fase 2\) está pendiente de confirmar/)
  assert.throws(() => getHydratedSession({ ...params, weekNumber: 5 }, catalog), { code: 'pending-plan' })
  assert.throws(() => getWeeklySessionsForMesocycle(catalog.mesocycles[1], 5, 3, catalog), { code: 'pending-plan' })
})

test('a plan row pointing to an unknown exercise is reported', () => {
  const broken = { ...catalog, exercises: catalog.exercises.filter((entry) => entry.id !== 'EJ-003') }
  const status = getTrainingDataStatus({ ...params, weekNumber: 1 }, broken)
  assert.equal(status.code, 'missing-exercise')
  assert.match(status.message, /EJ-003/)
  assert.deepEqual(getTrainingDataStatus({ ...params, weekNumber: 1 }, catalog), { available: true })
})
