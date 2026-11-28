import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildSeasonSessions, chooseSessionSection, doneCountForWeek, firstExerciseIdOf, setWeekSessionsDone } from '../app/shared/seasonSessions.ts'

// Same phase ranges as the 42-week cadete plan; plan rows only for mesocycles 1-3.
const macrocycleId = 'CAD27'
const phaseRanges = [[1, 3], [4, 6], [7, 10], [11, 14], [15, 20], [21, 24], [25, 28], [29, 33], [34, 37], [38, 41], [42, 42]]
const planItem = (mesocycleOrder, section, block, itemNumber, exerciseId) => ({
  id: `M0${mesocycleOrder}-${block}-${section}-00${itemNumber}`, mesocycleOrder, block, section,
  category: '', itemNumber, exerciseId, description: '', load: 'X8', seconds: 30,
})
const catalog = {
  macrocycles: [{ id: macrocycleId, name: 'Plan', ageCategory: 'cadete', totalWeeks: 42 }],
  mesocycles: phaseRanges.map(([weekStart, weekEnd], index) => ({
    id: `${macrocycleId}-MES${String(index + 1).padStart(2, '0')}`, macrocycleId, phaseOrder: index + 1,
    type: index === 10 ? 'assessment' : 'training', name: `Fase ${index + 1}`, weekStart, weekEnd, objective: '', load: 5,
  })),
  planItems: [1, 2, 3].flatMap((order) => ['A', 'B'].flatMap((section) => [
    planItem(order, section, 'Fuerte', 1, `EJ-${order}${section}2`),
    planItem(order, section, 'Activa', 1, `EJ-${order}${section}1`),
  ])),
  exercises: [],
  tests: [],
}

const season = (overrides = {}) => ({
  id: 'TEM-1',
  macrocycleId,
  startsAt: '2026-08-17',
  frequency: 3,
  holidayWeeks: [],
  ...overrides,
})

test('numbers the first session of the season as week 1, day 1, with no section chosen yet', () => {
  const rows = buildSeasonSessions(season(), 42, catalog)
  assert.deepEqual(rows[0], {
    id: 'TEM-1-S001',
    seasonId: 'TEM-1',
    sessionNumber: 1,
    weekNumber: 1,
    day: 'dia1',
    mesocycleId: 'CAD27-MES01',
    sessionId: '',
    section: '',
    doneAt: '',
  })
})

test('new rows never preset a section: the coach chooses Carga or Afinamiento on each session', () => {
  const rows = buildSeasonSessions(season(), 42, catalog)
  assert.ok(rows.length > 0)
  assert.ok(rows.every((row) => row.sessionId === '' && row.section === ''))
})

test('weeks of a mesocycle with a pending plan keep their rows', () => {
  const rows = buildSeasonSessions(season(), 42, catalog)
  const week11 = rows.filter((row) => row.weekNumber === 11)
  assert.equal(week11.length, 3)
  assert.ok(week11.every((row) => row.mesocycleId === 'CAD27-MES04' && row.sessionId === ''))
})

test('choosing a section records it with its plan session on that row only', () => {
  const rows = buildSeasonSessions(season(), 42, catalog)
  const chosen = chooseSessionSection(rows, 'TEM-1-S005', 'B')
  const row = chosen.find((entry) => entry.id === 'TEM-1-S005')
  assert.equal(row.section, 'B')
  assert.equal(row.sessionId, 'CAD27-MES01-B')
  assert.equal(row.doneAt, '')
  assert.ok(chosen.every((entry, index) => entry.id === 'TEM-1-S005' || entry === rows[index]))
  assert.equal(rows.find((entry) => entry.id === 'TEM-1-S005').section, '')

  const changed = chooseSessionSection(chosen, 'TEM-1-S005', 'A')
  assert.deepEqual(
    [changed.find((entry) => entry.id === 'TEM-1-S005').section, changed.find((entry) => entry.id === 'TEM-1-S005').sessionId],
    ['A', 'CAD27-MES01-A'],
  )
})

test('choosing the same section again or an unknown row changes nothing', () => {
  const rows = chooseSessionSection(buildSeasonSessions(season(), 42, catalog), 'TEM-1-S001', 'A')
  assert.equal(chooseSessionSection(rows, 'TEM-1-S001', 'A'), rows)
  assert.equal(chooseSessionSection(rows, 'NO-EXISTE', 'B'), rows)
})

test('marking sessions done keeps the section each one was chosen with', () => {
  const rows = chooseSessionSection(buildSeasonSessions(season(), 42, catalog), 'TEM-1-S004', 'B')
  const done = setWeekSessionsDone(rows, 'TEM-1', 2, 1, '2026-08-25T18:00:00.000Z')
  const row = done.find((entry) => entry.id === 'TEM-1-S004')
  assert.deepEqual([row.section, row.sessionId, row.doneAt], ['B', 'CAD27-MES01-B', '2026-08-25T18:00:00.000Z'])
})

test('numbers sessions by frequency per training week', () => {
  const rows = buildSeasonSessions(season(), 42, catalog)
  assert.deepEqual(rows.slice(0, 4).map((row) => [row.sessionNumber, row.weekNumber, row.day]), [
    [1, 1, 'dia1'],
    [2, 1, 'dia2'],
    [3, 1, 'dia3'],
    [4, 2, 'dia1'],
  ])
})

test('skips holiday weeks when counting sessions', () => {
  // With the season starting 2026-08-17, week 19 starts 2026-12-21.
  const rows = buildSeasonSessions(season({ holidayWeeks: ['2026-12-21', '2026-12-28', '2027-03-22'] }), 42, catalog)
  const session40 = rows.find((row) => row.sessionNumber === 40)
  assert.equal(session40.weekNumber, 14)
  assert.equal(session40.day, 'dia1')
  assert.equal(session40.mesocycleId, 'CAD27-MES04')
  assert.equal(session40.sessionId, '')
  assert.equal(rows.some((row) => row.weekNumber === 19), false)
})

test('derives the first exercise of a session from its first block, first item', () => {
  assert.equal(firstExerciseIdOf('CAD27-MES01-A', catalog), 'EJ-1A1')
  assert.equal(firstExerciseIdOf('CAD27-MES04-A', catalog), undefined)
  assert.equal(firstExerciseIdOf('NO-EXISTE', catalog), undefined)
})

test('uses the season frequency to number sessions', () => {
  const rows = buildSeasonSessions(season({ frequency: 2 }), 42, catalog)
  assert.deepEqual(rows.slice(0, 3).map((row) => [row.sessionNumber, row.weekNumber, row.day]), [
    [1, 1, 'dia1'],
    [2, 1, 'dia2'],
    [3, 2, 'dia1'],
  ])
})

test('does not add rows for weeks that are not training weeks', () => {
  const trainingWeeks = new Set(catalog.mesocycles
    .filter((item) => item.type === 'training')
    .flatMap((item) => Array.from({ length: item.weekEnd - item.weekStart + 1 }, (_, index) => item.weekStart + index)))
  const rows = buildSeasonSessions(season(), 42, catalog)
  assert.ok(rows.every((row) => trainingWeeks.has(row.weekNumber)))
})

test('weekly progress comes from done_at: marking done sets the first sessions, undo clears the last', () => {
  const rows = buildSeasonSessions(season(), 42, catalog)
  assert.equal(doneCountForWeek(rows, 'TEM-1', 2), 0)
  const two = setWeekSessionsDone(rows, 'TEM-1', 2, 2, '2026-08-25T18:00:00.000Z')
  assert.equal(doneCountForWeek(two, 'TEM-1', 2), 2)
  assert.deepEqual(two.filter((row) => row.weekNumber === 2).map((row) => row.doneAt), ['2026-08-25T18:00:00.000Z', '2026-08-25T18:00:00.000Z', ''])
  const three = setWeekSessionsDone(two, 'TEM-1', 2, 3, '2026-08-27T18:00:00.000Z')
  assert.deepEqual(three.filter((row) => row.weekNumber === 2).map((row) => row.doneAt), ['2026-08-25T18:00:00.000Z', '2026-08-25T18:00:00.000Z', '2026-08-27T18:00:00.000Z'])
  const undone = setWeekSessionsDone(three, 'TEM-1', 2, 1, 'unused')
  assert.deepEqual(undone.filter((row) => row.weekNumber === 2).map((row) => row.doneAt), ['2026-08-25T18:00:00.000Z', '', ''])
  assert.ok(undone.filter((row) => row.weekNumber !== 2).every((row, index) => row === rows.filter((r) => r.weekNumber !== 2)[index]))
  assert.equal(doneCountForWeek(undone, 'OTRA', 2), 0)
})
