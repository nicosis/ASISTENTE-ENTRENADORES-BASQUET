import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { buildTrainingSheetTables } from '../server/utils/googleSheets.ts'

const catalog = JSON.parse(await readFile(new URL('../odd/plan-data/catalog.json', import.meta.url), 'utf8'))

test('builds a complete Sheets snapshot from the 42-week catalog and the master plan', () => {
  const tables = buildTrainingSheetTables({ catalog, includeCatalog: true })
  const tableByName = new Map(tables.map(table => [table.title, table]))
  assert.equal(tables.length, 14)
  for (const phase of catalog.mesocycles) {
    assert.deepEqual(Object.keys(phase).sort(), ['id', 'load', 'macrocycleId', 'name', 'objective', 'phaseOrder', 'type', 'weekEnd', 'weekStart'])
  }
  assert.deepEqual(tableByName.get('team_coaches').headers, ['id', 'team_id', 'coach_id', 'role'])
  assert.equal(tableByName.get('team_coaches').rows.length, 0)
  assert.equal(tableByName.get('macrocycles').rows.length, 1)
  assert.equal(tableByName.get('mesocycles').rows.length, 11)
  assert.equal(tableByName.get('plan').rows.length, 132)
  assert.equal(tableByName.get('ejercicios').rows.length, 146)
  assert.equal(tableByName.get('tests').rows.length, 7)
  for (const title of ['mesocycle_sessions', 'training_blocks', 'block_exercises', 'block_exercise_doses', 'exercises', 'home_sessions']) {
    assert.equal(tableByName.has(title), false, `${title} is no longer written`)
  }
  for (const table of tables) {
    assert.ok(table.rows.every(row => row.length === table.headers.length), `${table.title} row width`)
  }
})

test('the catalog only has plan rows for the confirmed mesocycles 1-3', () => {
  assert.deepEqual([...new Set(catalog.planItems.map(item => item.mesocycleOrder))].sort(), [1, 2, 3])
  for (const order of [1, 2, 3]) {
    for (const section of ['A', 'B']) {
      assert.equal(catalog.planItems.filter(item => item.mesocycleOrder === order && item.section === section).length, 22)
    }
  }
})

test('keeps the assessment phase separate from training and holidays', () => {
  const assessment = catalog.mesocycles.find(phase => phase.type === 'assessment')
  assert.deepEqual([assessment.weekStart, assessment.weekEnd], [42, 42])
  assert.equal(catalog.tests.every(item => item.milestoneWeeks.join('|') === 'S1|S21|S42'), true)
})

test('refuses catalog replacement without the explicit flag and leaves the catalog unchanged', async () => {
  const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const catalogPath = resolve(repositoryRoot, 'odd/plan-data/catalog.json')
  const hash = value => createHash('sha256').update(value).digest('hex')
  const before = hash(await readFile(catalogPath))
  const result = spawnSync(process.execPath, ['odd/plan-data/importCatalog.mjs'], {
    cwd: repositoryRoot,
    encoding: 'utf8',
  })
  const after = hash(await readFile(catalogPath))
  assert.equal(result.status, 2)
  assert.match(result.stderr, /without --replace-catalog/)
  assert.equal(result.stdout, '')
  assert.equal(after, before)
})
