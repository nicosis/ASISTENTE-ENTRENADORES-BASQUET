import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import {
  EXERCISE_IMAGE_PLACEHOLDER_URL,
  getExerciseImages,
} from '../app/shared/exerciseImages.ts'

test('builds the initial and final image URLs from the exercise ID', () => {
  assert.deepEqual(getExerciseImages('EJ-001'), {
    initial: '/images/exercises/EJ-001-inicial.webp',
    final: '/images/exercises/EJ-001-final.webp',
  })
})

test('keeps the placeholder image available as a fallback', () => {
  assert.ok(existsSync(`public${EXERCISE_IMAGE_PLACEHOLDER_URL}`), 'Missing placeholder image')
})
