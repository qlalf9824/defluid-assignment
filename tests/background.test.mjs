import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { test } from 'node:test'
import { backgroundHandler } from '../api/background.ts'
import { getBackground, saveBackground } from '../src/services/image.ts'

const image = {
  id: 'ocean',
  author: 'Photographer',
  username: 'example',
  url: 'https://images.unsplash.com/photo-example?ixid=demo',
}

test('only the server sees the key and the original image tracking parameter survives', async t => {
  const localFetch = globalThis.fetch
  const upstream = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(new URL(url).hostname, 'api.unsplash.com')
    assert.equal(options.headers.Authorization, 'Client-ID fake-key')
    return Response.json({
      id: image.id, urls: { raw: image.url },
      user: { name: image.author, username: image.username },
    })
  })
  for (const key of [undefined, 'fake-key']) {
    const server = createServer(backgroundHandler(key))
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    t.after(() => server.close())
    const response = await localFetch(`http://127.0.0.1:${server.address().port}/api/background`)
    assert.equal(response.status, key ? 200 : 204)
    if (key) {
      const data = await response.json()
      assert.equal(data.author, image.author)
      assert.equal(data.username, image.username)
      assert.equal(new URL(data.url).searchParams.get('ixid'), 'demo')
      assert.equal(JSON.stringify(data).includes(key), false)
    }
  }
  assert.equal(upstream.mock.callCount(), 1)
})

test('deduplicates requests, ignores broken storage and reuses a loaded photo', async t => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  let stored = 'invalid json'
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: () => stored,
      setItem: (_, value) => { stored = value },
    },
  })
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else delete globalThis.localStorage
  })
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json(image))
  assert.deepEqual(await Promise.all([getBackground(), getBackground()]), [image, image])
  assert.equal(stored, 'invalid json')
  saveBackground(image)
  assert.deepEqual(await getBackground(), image)
  assert.equal(request.mock.callCount(), 1)

  stored = JSON.stringify({ id: image.id, url: image.url })
  assert.deepEqual(await getBackground(), image)
  assert.equal(request.mock.calls.at(-1).arguments[0], '/api/background?id=ocean')

  localStorage.getItem = localStorage.setItem = () => { throw new Error('storage blocked') }
  assert.doesNotThrow(() => saveBackground(image))
  request.mock.mockImplementation(async () => new Response(null, { status: 429 }))
  assert.equal(await getBackground(), null)
  request.mock.mockImplementation(async () => { throw new Error('offline') })
  assert.equal(await getBackground(), null)
})
