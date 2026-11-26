import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildOperationalSheetTables, syncTrainingTablesToGoogleSheets } from '../server/utils/googleSheets.ts'

const credentials = { spreadsheetId: 'unused', clientEmail: 'unused', privateKey: 'unused' }

test('the app only builds operational tables, never catalog tabs', () => {
  const titles = buildOperationalSheetTables({}).map(table => table.title)
  assert.deepEqual(titles.sort(), [
    'coaches', 'microcycles', 'players', 'season_sessions', 'seasons',
    'team_coaches', 'team_players', 'teams', 'weekly_reviews',
  ])
  for (const title of ['macrocycles', 'mesocycles', 'plan', 'ejercicios', 'tests']) {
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
