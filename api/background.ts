// NOTE: Unsplash API 키를 브라우저에 노출하지 않고 로컬과 Vercel에서 같은 배경 이미지 API를 제공하기 위한 서버 파일입니다.
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { BackgroundImage } from '../src/types/image.ts'

const endpoint = 'https://api.unsplash.com/photos/random?query=ocean&orientation=landscape&content_filter=high'

type UnsplashPhoto = {
  id: string
  user: { name: string; username: string }
  urls: { raw: string }
}

export function backgroundHandler(accessKey?: string) {
  return async (request: IncomingMessage, response: ServerResponse) => {
    response.setHeader('Cache-Control', 'no-store')
    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' }).end()
      return
    }
    if (!accessKey) {
      response.writeHead(204).end()
      return
    }

    try {
      const id = new URLSearchParams(request.url?.split('?')[1]).get('id')
      if (id !== null && !/^[\w-]{1,64}$/.test(id)) {
        response.writeHead(400).end()
        return
      }
      const result = await fetch(id ? `https://api.unsplash.com/photos/${id}` : endpoint, {
        headers: { Authorization: `Client-ID ${accessKey}` },
        signal: AbortSignal.timeout(5000),
        redirect: 'error',
      })
      if (!result.ok) {
        response.writeHead(result.status === 429 ? 429 : 502).end()
        return
      }

      const photo = await result.json() as UnsplashPhoto
      const url = new URL(photo.urls.raw)
      url.searchParams.set('w', '1920')
      url.searchParams.set('auto', 'format')
      url.searchParams.set('fit', 'max')
      const image: BackgroundImage = {
        id: photo.id,
        author: photo.user.name,
        username: photo.user.username,
        url: url.href,
      }
      response.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(image))
    } catch {
      response.writeHead(502).end()
    }
  }
}

export default backgroundHandler(process.env.UNSPLASH_ACCESS_KEY)
