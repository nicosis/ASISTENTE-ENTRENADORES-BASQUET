import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as planSection from '../app/shared/planSection.ts'

const { mesocycleLabel, parsePlanSection, phaseKindLabel, PLAN_SECTIONS, planSectionLabel } = planSection

test('mesocycle label shows the mesocycle number and, when given, its name', () => {
  assert.equal(mesocycleLabel({ phaseOrder: 3, name: 'Fuerza base' }), 'Mesociclo 3 · Fuerza base')
  assert.equal(mesocycleLabel({ phaseOrder: 3, name: '' }), 'Mesociclo 3')
  assert.equal(mesocycleLabel({ phaseOrder: 0, name: '' }), '')
})

test('the preseason and the recesses (phase order 0) are labelled by their name', () => {
  assert.equal(mesocycleLabel({ phaseOrder: 0, name: 'Pretemporada' }), 'Pretemporada')
  assert.equal(mesocycleLabel({ phaseOrder: 0, name: 'Semana Santa' }), 'Semana Santa')
})

test('phase kind label: Mesociclo N, Pretemporada or Receso', () => {
  assert.equal(phaseKindLabel({ phaseOrder: 2, type: 'training' }), 'Mesociclo 2')
  assert.equal(phaseKindLabel({ phaseOrder: 0, type: 'training' }), 'Pretemporada')
  assert.equal(phaseKindLabel({ phaseOrder: 0, type: 'holiday' }), 'Receso')
  assert.equal(phaseKindLabel({ phaseOrder: 0, type: 'assessment' }), 'Evaluación')
})

test('both sections coexist in every session: A is Carga and B is Afinamiento', () => {
  assert.deepEqual([...PLAN_SECTIONS], ['A', 'B'])
  assert.equal(planSectionLabel('A'), 'Carga')
  assert.equal(planSectionLabel('B'), 'Afinamiento')
})

test('sections no longer alternate by week', () => {
  assert.equal('planSectionForWeek' in planSection, false)
  assert.equal('PLAN_SECTION_WEEKS' in planSection, false)
})

test('a stored section is read back as A, B or empty when not chosen', () => {
  assert.equal(parsePlanSection('A'), 'A')
  assert.equal(parsePlanSection(' b '), 'B')
  for (const value of ['', 'C', 'Carga', undefined, 3]) assert.equal(parsePlanSection(value), '')
})
