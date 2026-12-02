import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import {
  EXERCISE_IMAGE_PLACEHOLDER_URL,
  getExerciseImagePlaceholder,
  getExerciseImages,
} from '../app/shared/exerciseImages.ts'

test('builds the initial and final image URLs from the exercise ID', () => {
  assert.deepEqual(getExerciseImages('EJ-001'), [
    { label: 'Posición inicial', url: '/images/exercises/EJ-001-inicial.webp' },
    { label: 'Posición final', url: '/images/exercises/EJ-001-final.webp' },
  ])
})

test('keeps initial and final images for blocks other than juega', () => {
  assert.equal(getExerciseImages('EJ-001', 'Calienta').length, 2)
})

test('uses a single whiteboard image for the juega block', () => {
  const expected = [{ label: 'Pizarra', url: '/images/exercises/EJ-081-pizarra.webp' }]
  assert.deepEqual(getExerciseImages('EJ-081', 'Juega'), expected)
  assert.deepEqual(getExerciseImages('EJ-081', ' juega '), expected)
})

test('keeps the placeholder images available as a fallback', () => {
  assert.ok(existsSync(`public${EXERCISE_IMAGE_PLACEHOLDER_URL}`), 'Missing placeholder image')
  assert.ok(existsSync(`public${getExerciseImagePlaceholder('Juega')}`), 'Missing juega placeholder image')
})
