import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getEmailStatus } from '../src/utils/validation.ts'

test('clearing the field removes the error', () => {
  for (const email of ['', '   ', '\t']) {
    assert.equal(getEmailStatus(email), 'initial')
  }
})

test('rejects malformed addresses', () => {
  for (const email of ['emaildomaincom', 'a@', 'a@b', 'a b@c.com', 'a..b@c.com', 'a@-b.com', 'a@@b.com']) {
    assert.equal(getEmailStatus(email), 'invalid', email)
  }
})

test('accepts addresses with subdomains, tags and surrounding whitespace', () => {
  for (const email of ['email@domain.com', ' A.b+tag@sub.domain.co.kr ']) {
    assert.equal(getEmailStatus(email), 'valid', email)
  }
})
