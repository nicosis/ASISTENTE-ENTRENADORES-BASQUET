import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mesocycleLabel, planSectionForWeek } from '../app/shared/planSection.ts'

test('mesocycle label shows the mesocycle number and, when given, its name', () => {
  assert.equal(mesocycleLabel({ phaseOrder: 3, name: 'Fuerza base' }), 'Mesociclo 3 · Fuerza base')
  assert.equal(mesocycleLabel({ phaseOrder: 3, name: '' }), 'Mesociclo 3')
  assert.equal(mesocycleLabel({ phaseOrder: 0, name: '' }), '')
})

test('sections alternate every 2 weeks inside a mesocycle: A, A, B, B, A, A', () => {
  const phase = { weekStart: 15 }
  assert.deepEqual([15, 16, 17, 18, 19, 20].map((week) => planSectionForWeek(week, phase)), ['A', 'A', 'B', 'B', 'A', 'A'])
})

test('every mesocycle starts again at section A', () => {
  // Cadete phases: weeks 1-3, 4-6 and 7-10.
  assert.deepEqual([1, 2, 3].map((week) => planSectionForWeek(week, { weekStart: 1 })), ['A', 'A', 'B'])
  assert.deepEqual([4, 5, 6].map((week) => planSectionForWeek(week, { weekStart: 4 })), ['A', 'A', 'B'])
  assert.deepEqual([7, 8, 9, 10].map((week) => planSectionForWeek(week, { weekStart: 7 })), ['A', 'A', 'B', 'B'])
})

test('invalid weeks or weeks before the mesocycle fall back to section A', () => {
  for (const week of [0, -3, Number.NaN, 2.5, 6]) assert.equal(planSectionForWeek(week, { weekStart: 7 }), 'A')
})
