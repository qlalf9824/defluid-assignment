import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createYearRange, getFixedYear, getNearestYear } from '../src/utils/yearRange.ts'

test('snaps to evenly spaced stops and clamps positions outside the track', () => {
  assert.deepEqual([-1, 0.49, 0.5, 1.1].map(getNearestYear), [1000, 1300, 1700, 2000])
})

test('keeps the farther endpoint fixed and keeps the start on ties', () => {
  assert.equal(getFixedYear([1000, 2000], 1300), 2000)
  assert.equal(getFixedYear([1000, 2000], 1700), 1000)
  assert.equal(getFixedYear([1000, 1700], 1300), 1000)
  assert.equal(getFixedYear([1300, 1700], 1000), 1700)
  assert.equal(getFixedYear([1300, 1700], 2000), 1300)
})

test('orders endpoints in either direction and rejects a single year', () => {
  assert.deepEqual(createYearRange(1300, 1700), [1300, 1700])
  assert.deepEqual(createYearRange(1700, 1300), [1300, 1700])
  assert.equal(createYearRange(1700, 1700), null)
})
