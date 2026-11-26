import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { parseCsv } from '../odd/plan-data/csv.mjs'
import {
  buildTrainingSheetTables,
  EJERCICIOS_HEADERS,
  OBSOLETE_CATALOG_TITLES,
  PLAN_HEADERS,
  parseEjerciciosRows,
  parsePlanRows,
} from '../server/utils/googleSheets.ts'

const masterCsv = (name) =>
  parseCsv(readFileSync(fileURLToPath(new URL(`../odd/plan-data/master/${name}.csv`, import.meta.url)), 'utf8'))

test('plan rows are read by column name, whatever the column order', () => {
  const rows = [
    ['tiempo', 'ID', 'seccion', 'mesociclo', 'bloque', 'ejercicio_id', 'carga', 'numero_ejercicio', 'categoria', 'descripcion', 'extra'],
    ['40', 'M01-ACT-A-002', 'a', '1', 'Activa', 'EJ-004', 'X8 POR LADO', '2', 'Movilidad', 'Tips: muslo quieto', 'ignored'],
  ]
  assert.deepEqual(parsePlanRows(rows), [{
    id: 'M01-ACT-A-002',
    mesocycleOrder: 1,
    block: 'Activa',
    section: 'A',
    category: 'Movilidad',
    itemNumber: 2,
    exerciseId: 'EJ-004',
    description: 'Tips: muslo quieto',
    load: 'X8 POR LADO',
    seconds: 40,
  }])
})

test('plan rows without id, exercise, mesocycle or an A/B section are skipped', () => {
  const header = [...PLAN_HEADERS]
  const row = (overrides) => header.map((key) => overrides[key] ?? {
    id: 'X', mesociclo: '1', bloque: 'Activa', seccion: 'A', ejercicio_id: 'EJ-001',
  }[key] ?? '')
  const rows = [header, row({ seccion: 'C' }), row({ ejercicio_id: '' }), row({ id: '' }), row({ mesociclo: '' }), row({})]
  assert.equal(parsePlanRows(rows).length, 1)
})

test('ejercicios rows keep only the master columns, with empty tips dropped', () => {
  const rows = [
    [...EJERCICIOS_HEADERS],
    ['EJ-001', 'ROTACIONES RODILLAS 90/90', 'espalda recta', '', 'rodillas juntas', 'Sin girar', 'Con banda'],
    ['', 'sin id', '', '', '', '', ''],
  ]
  assert.deepEqual(parseEjerciciosRows(rows), [{
    id: 'EJ-001',
    name: 'ROTACIONES RODILLAS 90/90',
    tips: ['espalda recta', 'rodillas juntas'],
    easier: 'Sin girar',
    harder: 'Con banda',
  }])
})

test('the master CSV exports parse completely and reference known exercises', () => {
  const planItems = parsePlanRows(masterCsv('plan'))
  const exercises = parseEjerciciosRows(masterCsv('ejercicios'))
  assert.equal(planItems.length, 132)
  assert.equal(exercises.length, 146)
  assert.deepEqual([...new Set(planItems.map((item) => item.mesocycleOrder))].sort(), [1, 2, 3])
  const known = new Set(exercises.map((item) => item.id))
  assert.ok(planItems.every((item) => known.has(item.exerciseId)))
})

test('plan and ejercicios are written with the master headers and round-trip', () => {
  const planItems = parsePlanRows(masterCsv('plan'))
  const exercises = parseEjerciciosRows(masterCsv('ejercicios'))
  const catalog = { macrocycles: [], mesocycles: [], planItems, exercises, tests: [] }
  const tables = buildTrainingSheetTables({ catalog })
  const plan = tables.find((table) => table.title === 'plan')
  const ejercicios = tables.find((table) => table.title === 'ejercicios')
  assert.deepEqual(plan.headers, [...PLAN_HEADERS])
  assert.deepEqual(ejercicios.headers, [...EJERCICIOS_HEADERS])
  const asStrings = (table) => [table.headers, ...table.rows.map((row) => row.map(String))]
  assert.deepEqual(parsePlanRows(asStrings(plan)), planItems)
  assert.deepEqual(parseEjerciciosRows(asStrings(ejercicios)), exercises)
  for (const title of OBSOLETE_CATALOG_TITLES) {
    assert.ok(!tables.some((table) => table.title === title), `${title} must not be written`)
  }
})

test('csv parser handles quoted commas, quotes and line breaks', () => {
  assert.deepEqual(parseCsv('﻿a,b\r\n"x, y","say ""hi""\nnext"\n\n'), [['a', 'b'], ['x, y', 'say "hi"\nnext']])
})
