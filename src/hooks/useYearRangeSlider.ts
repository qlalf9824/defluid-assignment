import { useRef, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { YEAR_STOPS, type YearRange, type YearStop } from '../types/place'
import { createYearRange, getFixedYear, getNearestYear } from '../utils/yearRange'

interface DragGesture {
  fixed: YearStop
  origin: YearStop
  moved: boolean
}

export function useYearRangeSlider(value: YearRange, onChange: (range: YearRange) => void) {
  const [start, end] = value
  const drag = useRef<DragGesture | null>(null)
  const selectedPoint = useRef<YearStop | null>(null)

  function selectRange(fixed: YearStop, year: YearStop) {
    const next = createYearRange(fixed, year)
    if (next && (next[0] !== start || next[1] !== end)) onChange(next)
  }

  function handleSelect(year: YearStop) {
    const previous = selectedPoint.current
    const isSecondPoint = (previous === start || previous === end) && previous !== year
    selectRange(isSecondPoint ? previous : getFixedYear(value, year), year)
    selectedPoint.current = isSecondPoint ? null : year
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const year = nearestStop(event.currentTarget, event.clientX)
    drag.current = { fixed: getFixedYear(value, year), origin: year, moved: false }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    if (!event.isPrimary || !gesture) return
    const year = nearestStop(event.currentTarget, event.clientX)
    if (!gesture.moved && year === gesture.origin) return
    gesture.moved = true
    selectedPoint.current = null
    selectRange(gesture.fixed, year)
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || !drag.current) return
    if (!drag.current.moved) handleSelect(drag.current.origin)
    drag.current = null
  }

  function handleDragEnd() {
    drag.current = null
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const year = YEAR_STOPS.find(stop => stop === Number(event.currentTarget.value))
    if (event.detail === 0 && year) handleSelect(year)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const year = YEAR_STOPS.find(stop => stop === Number(event.currentTarget.value))
    if (!year) return
    const index = YEAR_STOPS.indexOf(year)
    let next: YearStop
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        next = YEAR_STOPS[Math.max(0, index - 1)]
        break
      case 'ArrowRight':
      case 'ArrowUp':
        next = YEAR_STOPS[Math.min(YEAR_STOPS.length - 1, index + 1)]
        break
      default:
        return
    }
    event.preventDefault()
    selectedPoint.current = null
    const fixed = getFixedYear(value, year)
    if (next === fixed) return
    selectRange(fixed, next)
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`button[value="${next}"]`)?.focus()
  }

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleDragEnd,
    handleClick,
    handleKeyDown,
  }
}

function nearestStop(track: HTMLDivElement, x: number) {
  const buttons = track.querySelectorAll('button')
  const first = buttons[0].getBoundingClientRect()
  const last = buttons[buttons.length - 1].getBoundingClientRect()
  const fraction = (x - first.left - first.width / 2) / (last.left - first.left)
  return getNearestYear(fraction)
}
