import type { BackgroundImage } from '../types/image'
import { readStorage, writeStorage } from '../utils/storage.ts'

const storageKey = 'defluid:newsletter-background:v1'
let pending: Promise<BackgroundImage | null> | undefined

function hasPhoto(value: unknown): value is Pick<BackgroundImage, 'id' | 'url'> {
  if (!value || typeof value !== 'object') return false
  const image = value as Partial<BackgroundImage>
  return typeof image.id === 'string' && image.id.length > 0
    && typeof image.url === 'string' && image.url.startsWith('https://images.unsplash.com/')
}

function isBackground(value: unknown): value is BackgroundImage {
  return hasPhoto(value)
    && 'author' in value && typeof value.author === 'string' && value.author.length > 0
    && 'username' in value && typeof value.username === 'string' && value.username.length > 0
}

async function requestBackground(id?: string) {
  const path = id ? `/api/background?id=${encodeURIComponent(id)}` : '/api/background'
  const response = await fetch(path, { signal: AbortSignal.timeout(8000) })
  if (response.status !== 200) return null
  const image: unknown = await response.json()
  return isBackground(image) && (!id || image.id === id) ? image : null
}

export function getBackground(): Promise<BackgroundImage | null> {
  const saved = readStorage(storageKey)
  if (isBackground(saved)) return Promise.resolve(saved)

  // NOTE: Share the request across concurrent mounts, including React StrictMode.
  pending ??= requestBackground(hasPhoto(saved) ? saved.id : undefined)
    .catch(() => null)
    .finally(() => { pending = undefined })
  return pending
}

export function saveBackground(image: BackgroundImage) {
  writeStorage(storageKey, image)
}
