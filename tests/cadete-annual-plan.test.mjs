import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as annualPlan from '../app/shared/cadeteAnnualPlan.ts'
import { alignCadeteCatalog, getCadeteWeeks } from '../app/shared/cadeteCalendar.ts'

const { getAnnualSeasonStart, getCurrentSeasonStart } = annualPlan

// The season periods of the cadete template: preseason, 3 mesocycles and the Christmas and Easter recesses.
export const seasonPeriods = [
  { id: 'CAD27-PT', phaseOrder: 0, type: 'training', name: 'Pretemporada', weekStart: 1, weekEnd: 6 },
  { id: 'CAD27-M1', phaseOrder: 1, type: 'training', name: 'M1', weekStart: 7, weekEnd: 18 },
  { id: 'CAD27-NAVIDAD', phaseOrder: 0, type: 'holiday', name: 'Navidad', weekStart: 19, weekEnd: 20 },
  { id: 'CAD27-M2', phaseOrder: 2, type: 'training', name: 'M2', weekStart: 21, weekEnd: 31 },
  { id: 'CAD27-SEMANA-SANTA', phaseOrder: 0, type: 'holiday', name: 'Semana Santa', weekStart: 32, weekEnd: 32 },
  { id: 'CAD27-M3', phaseOrder: 3, type: 'training', name: 'M3', weekStart: 33, weekEnd: 42 },
]

test('starts automatically on the third Monday of August', () => {
  assert.equal(getAnnualSeasonStart(2026), '2026-08-17')
  assert.equal(getAnnualSeasonStart(2027), '2027-08-16')
  assert.equal(getAnnualSeasonStart(2028), '2028-08-21')
  assert.equal(getCurrentSeasonStart(new Date('2027-01-15T12:00:00Z')), '2026-08-17')
  assert.equal(getCurrentSeasonStart(new Date('2027-08-01T12:00:00Z')), '2027-08-16')
})

test('the old 11-phase annual guide is gone: phases come only from plan_phases', () => {
  for (const name of ['getAnnualPlanWeek', 'getAnnualCalendar', 'annualSessionBlocks']) {
    assert.equal(name in annualPlan, false, name)
  }
})

test('the season periods with their recesses cover the 42 weeks and pass unchanged', () => {
  const catalog = {
    macrocycles: [{ id: 'CAD27', ageCategory: 'cadete', totalWeeks: 42 }],
    mesocycles: seasonPeriods.map((phase) => ({ ...phase, macrocycleId: 'CAD27', objective: '', load: 7 })),
    planItems: [],
  }
  const result = alignCadeteCatalog(catalog, '2026-08-17', ['2026-12-21', '2026-12-28', '2027-03-22'])
  assert.deepEqual(result.mesocycles, catalog.mesocycles)
  assert.equal(result.macrocycles[0].totalWeeks, 42)
})

test('a gap between periods is still rejected', () => {
  const catalog = {
    macrocycles: [{ id: 'CAD27', ageCategory: 'cadete', totalWeeks: 42 }],
    mesocycles: seasonPeriods
      .filter((phase) => phase.type !== 'holiday')
      .map((phase) => ({ ...phase, macrocycleId: 'CAD27', objective: '', load: 7 })),
    planItems: [],
  }
  assert.throws(() => alignCadeteCatalog(catalog, '2026-08-17'), /42 semanas sin huecos/)
})

test('the 42-week calendar labels weeks with the new periods; recesses stay with the period before', () => {
  const weeks = getCadeteWeeks('2026-08-17', ['2026-12-21', '2026-12-28', '2027-03-22'], true)
  assert.equal(weeks.length, 42)
  const periodOf = (week) => weeks[week - 1].period
  assert.deepEqual([1, 6, 7, 18, 19, 20, 21, 31, 32, 33, 42].map(periodOf), ['PT', 'PT', 'M1', 'M1', 'M1', 'M1', 'M2', 'M2', 'M2', 'M3', 'M3'])
  assert.deepEqual([19, 20, 32, 33].map((week) => weeks[week - 1].holiday), [true, true, true, false])
  assert.equal(weeks[41].weekStart, '2027-05-31')
})
