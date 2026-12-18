import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('filters all six year ranges together with each continent', async t => {
  // NOTE: Vite resolves the static image imports used by the place data.
  const vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  const { getPlaces } = await vite.ssrLoadModule('/src/services/place.ts')
  const continents = ['All', 'Asia', 'Europe', 'America', 'Oceania']
  const cases = [
    [[1000, 1300], [1, 0, 1, 0, 0]],
    [[1000, 1700], [6, 4, 2, 0, 0]],
    [[1000, 2000], [12, 4, 3, 3, 2]],
    [[1300, 1700], [5, 4, 1, 0, 0]],
    [[1300, 2000], [11, 4, 2, 3, 2]],
    [[1700, 2000], [6, 0, 1, 3, 2]],
  ]
  for (const [range, counts] of cases) {
    assert.deepEqual(continents.map(name => getPlaces(name, range).length), counts, range.join('-'))
  }
})
