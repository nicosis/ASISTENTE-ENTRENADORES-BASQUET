import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseEjerciciosRows, parsePlanRows, rowsByHeader } from '../server/utils/googleSheets.ts'

const PLAN_HEADERS = ['id', 'mesociclo', 'bloque', 'seccion', 'categoria', 'numero_ejercicio', 'ejercicio_id', 'descripcion', 'carga', 'tiempo']
const EJERCICIOS_HEADERS = ['ejercicio_id', 'nombre', 'tip_01', 'tip_02', 'tip_03', 'progresion_facil', 'progresion_dificil']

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

test('header names are matched case-insensitively and ignore blank header cells', () => {
  assert.deepEqual(rowsByHeader([[' Nombre ', '', 'TIP_01'], ['Gato', 'x', ' lento ']]), [{ nombre: 'Gato', tip_01: 'lento' }])
  assert.deepEqual(rowsByHeader([]), [])
})
