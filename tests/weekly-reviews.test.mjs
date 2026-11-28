import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// useWeeklyReviews imports Nuxt aliases, so this test checks its contract on the source text.
const source = readFileSync(fileURLToPath(new URL('../app/composables/useWeeklyReviews.ts', import.meta.url)), 'utf8')

test('weekly reviews are attached to the season week, not to a date', () => {
  assert.match(source, /review\.seasonWeekId === weekId/)
  assert.match(source, /seasonWeekId: week\.id/)
  assert.doesNotMatch(source, /weekStart: params/)
})
