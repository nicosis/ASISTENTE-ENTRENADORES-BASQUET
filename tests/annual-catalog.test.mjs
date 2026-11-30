import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildOperationalSheetTables, parseCatalogTables, parseOperationalTables, syncTrainingTablesToGoogleSheets } from '../server/utils/googleSheets.ts'

test('plan_phases reads phase order 0, with or without the retired level columns', () => {
  const header = ['id', 'plan_template_id', 'phase_order', 'type', 'name', 'week_start', 'week_end', 'objective', 'load']
  const preseasonRow = ['CAD27-PT', 'CAD27', '0', 'training', 'Pretemporada', '1', '6', 'Volver, medir y construir la base. Aprender la técnica.', '5']
  const christmasRow = ['CAD27-NAVIDAD', 'CAD27', '0', 'holiday', 'Navidad', '19', '20', '', '0']
  const layouts = [
    [header, preseasonRow, christmasRow],
    [[...header, 'level_0_pct', 'level_1_2_pct', 'level_3_4_pct'], [...preseasonRow, '35', '45', '20'], [...christmasRow, '', '', '']],
  ]
  for (const phaseRows of layouts) {
    const tabs = new Map([
      ['plan_templates', [['id', 'name', 'age_category', 'total_weeks'], ['CAD27', 'Plan', 'cadete', '42']]],
      ['plan_phases', phaseRows],
    ])
    const [preseason, christmas] = parseCatalogTables(tabs).mesocycles
    assert.equal(preseason.phaseOrder, 0)
    assert.equal(preseason.type, 'training')
    assert.equal(preseason.load, 5)
    assert.equal(christmas.type, 'holiday')
    assert.ok(!('levelMix' in preseason))
  }
})

const credentials = { spreadsheetId: 'unused', clientEmail: 'unused', privateKey: 'unused' }

test('the app only builds operational tables, never catalog tabs', () => {
  const titles = buildOperationalSheetTables({}).map(table => table.title)
  assert.deepEqual(titles.sort(), [
    'coaches', 'players', 'season_holidays', 'season_sessions', 'season_weeks', 'seasons',
    'team_coaches', 'team_players', 'teams', 'weekly_reviews',
  ])
  for (const title of ['plan_templates', 'plan_phases', 'plan', 'ejercicios', 'plan_tests', 'microcycles']) {
    assert.equal(titles.includes(title), false, `${title} is edited only in Google Sheets`)
  }
})

test('operational tables keep their headers and row width', () => {
  const tables = new Map(buildOperationalSheetTables({ teamCoaches: [] }).map(table => [table.title, table]))
  assert.deepEqual(tables.get('team_coaches').headers, ['id', 'team_id', 'coach_id', 'role'])
  assert.equal(tables.get('team_coaches').rows.length, 0)
  for (const table of tables.values()) {
    assert.ok(table.rows.every(row => row.length === table.headers.length), `${table.title} row width`)
  }
})

test('sync refuses any payload that tries to write the catalog, before contacting Google', async () => {
  for (const payload of [{ catalog: {} }, { includeCatalog: true }, { catalog: {}, seasons: [] }]) {
    await assert.rejects(
      syncTrainingTablesToGoogleSheets(credentials, payload),
      /El catálogo no se escribe desde la aplicación/,
    )
  }
})

const operational = {
  coaches: [{ id: 'ENT0001', name: 'Nicolás', role: 'admin' }],
  teams: [{ id: 'EQU0001', name: 'Cadete', club: 'BG', status: 'active' }],
  teamCoaches: [{ id: 'EQC0001', teamId: 'EQU0001', coachId: 'ENT0001', role: 'owner' }],
  players: [{ id: 'JUG0001', name: 'Ana' }],
  teamPlayers: [{ id: 'EJU0001', teamId: 'EQU0001', playerId: 'JUG0001', status: 'active' }],
  seasons: [{
    id: 'TEM0001', teamId: 'EQU0001', macrocycleId: 'CAD27', name: '2026-27', ageCategory: 'cadete',
    startsAt: '2026-08-17', frequency: 3, context: '', status: 'active',
    holidayWeeks: ['2026-12-28', '2026-12-21', '2026-12-21'],
  }],
  microcycles: [{
    id: 'MIC000001', seasonId: 'TEM0001', mesocycleId: 'CAD27-MES01', weekNumber: 1,
    weekStart: '2026-08-17', weekEnd: '2026-08-23', status: 'planned',
  }],
  seasonSessions: [
    { id: 'TEM0001-S001', seasonId: 'TEM0001', sessionNumber: 1, weekNumber: 1, day: 'dia1', mesocycleId: 'CAD27-MES01', sessionId: 'CAD27-MES01-B', section: 'B', doneAt: '2026-08-17T18:00:00.000Z' },
    { id: 'TEM0001-S002', seasonId: 'TEM0001', sessionNumber: 2, weekNumber: 1, day: 'dia2', mesocycleId: 'CAD27-MES01', sessionId: '', section: '', doneAt: '' },
  ],
  reviews: [{ id: 'OBS0001', seasonWeekId: 'MIC000001', text: 'Buena semana' }],
}

// Sheets returns every cell as text: write the tables, read them back as strings.
const asSheetTabs = (payload) => new Map(
  buildOperationalSheetTables(payload).map((table) => [table.title, [table.headers, ...table.rows.map((row) => row.map(String))]]),
)

test('season tabs use the new columns: no category, no copied phase data, sessions with id and done_at', () => {
  const tables = new Map(buildOperationalSheetTables(operational).map((table) => [table.title, table]))
  assert.deepEqual(tables.get('seasons').headers, ['id', 'team_id', 'plan_template_id', 'name', 'age_category', 'frequency', 'starts_at', 'context', 'status'])
  assert.deepEqual(tables.get('season_holidays').headers, ['season_id', 'week_start'])
  assert.deepEqual(tables.get('season_holidays').rows, [['TEM0001', '2026-12-21'], ['TEM0001', '2026-12-28']])
  assert.deepEqual(tables.get('season_weeks').headers, ['id', 'season_id', 'week_number', 'week_start', 'week_end', 'plan_phase_id', 'status'])
  assert.deepEqual(tables.get('season_sessions').headers, ['id', 'season_id', 'session_number', 'week_number', 'day', 'plan_phase_id', 'plan_session_id', 'done_at', 'section'])
  assert.deepEqual(tables.get('season_sessions').rows.map((row) => row.slice(-2)), [['2026-08-17T18:00:00.000Z', 'B'], ['', '']])
  assert.deepEqual(tables.get('weekly_reviews').headers, ['id', 'season_week_id', 'text'])
})

test('season_sessions written before the section column read back with no section chosen', () => {
  const tabs = asSheetTabs(operational)
  const [headers, ...rows] = tabs.get('season_sessions')
  const keep = headers.map((header, index) => [header, index]).filter(([header]) => header !== 'section').map(([, index]) => index)
  tabs.set('season_sessions', [keep.map((index) => headers[index]), ...rows.map((row) => keep.map((index) => row[index]))])
  const parsed = parseOperationalTables(tabs).seasonSessions
  assert.deepEqual(parsed.map((row) => [row.sessionId, row.section]), [['CAD27-MES01-B', ''], ['', '']])
})

test('operational tabs round-trip through Sheets, read by column name', () => {
  const parsed = parseOperationalTables(asSheetTabs(operational))
  assert.deepEqual(parsed, {
    ...operational,
    seasons: [{ ...operational.seasons[0], holidayWeeks: ['2026-12-21', '2026-12-28'] }],
  })
})

test('operational tabs are read by column name, whatever the column order', () => {
  const tabs = asSheetTabs(operational)
  const [headers, ...rows] = tabs.get('season_sessions')
  const order = headers.map((_, index) => index).reverse()
  tabs.set('season_sessions', [order.map((index) => headers[index]), ...rows.map((row) => order.map((index) => row[index]))])
  assert.deepEqual(parseOperationalTables(tabs).seasonSessions, operational.seasonSessions)
})
