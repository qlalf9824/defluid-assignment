import { useEffect, useState } from 'react'
import { getBackground, saveBackground } from '../services/image'
import type { BackgroundImage } from '../types/image'

export function useBackgroundImage() {
  const [image, setImage] = useState<BackgroundImage | null>(null)

  useEffect(() => {
    let active = true
    const photo = new Image()
    getBackground().then(background => {
      if (!active || !background) return
      photo.onload = () => {
        saveBackground(background)
        setImage(background)
      }
      photo.src = background.url
    })

    return () => {
      active = false
      photo.onload = null
    }
  }, [])

  return image
}
