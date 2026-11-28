import assert from 'node:assert/strict'
import { test } from 'node:test'
import { phaseColorFor } from '../app/shared/phaseColors.ts'

test('the preseason and recesses (phase order 0) get their own color, not the color of mesocycle 1', () => {
  assert.notEqual(phaseColorFor(0), phaseColorFor(1))
  assert.match(phaseColorFor(0), /^#[0-9a-f]{6}$/)
})

test('mesocycles keep their colors by order', () => {
  assert.equal(phaseColorFor(1), '#4f7cac')
  assert.equal(phaseColorFor(2), '#5387a5')
  assert.equal(phaseColorFor(3), '#678a55')
})
