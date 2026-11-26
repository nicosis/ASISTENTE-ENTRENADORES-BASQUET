import assert from 'node:assert/strict'
import { test } from 'node:test'
import { planSectionForWeek } from '../app/shared/planSection.ts'

test('weeks 1-4 use section A', () => {
  for (const week of [1, 2, 3, 4]) assert.equal(planSectionForWeek(week), 'A')
})

test('weeks 5-8 use section B', () => {
  for (const week of [5, 6, 7, 8]) assert.equal(planSectionForWeek(week), 'B')
})

test('the third 4-week block goes back to section A', () => {
  for (const week of [9, 10, 11, 12]) assert.equal(planSectionForWeek(week), 'A')
  assert.equal(planSectionForWeek(13), 'B')
  assert.equal(planSectionForWeek(40), 'B')
  assert.equal(planSectionForWeek(42), 'A')
})

test('invalid week numbers fall back to section A', () => {
  for (const week of [0, -3, Number.NaN, 2.5]) assert.equal(planSectionForWeek(week), 'A')
})
