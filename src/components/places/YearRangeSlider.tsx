import { Fragment, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { YEAR_STOPS, type YearRange, type YearStop } from '../../types/place'

interface YearRangeSliderProps {
  value: YearRange
  onChange: (range: YearRange) => void
}

export default function YearRangeSlider({ value, onChange }: YearRangeSliderProps) {
  const [start, end] = value
  const drag = useRef<{ fixed: YearStop; origin: YearStop; moved: boolean } | null>(null)
  const selectedPoint = useRef<YearStop | null>(null)

  function oppositeEnd(year: YearStop) {
    if (year <= start) return end
    if (year >= end) return start
    const index = YEAR_STOPS.indexOf(year)
    const left = index - YEAR_STOPS.indexOf(start)
    const right = YEAR_STOPS.indexOf(end) - index
    return left < right ? end : start
  }

  function selectRange(fixed: YearStop, year: YearStop) {
    if (year === fixed) return
    const next: YearRange = year < fixed ? [year, fixed] : [fixed, year]
    if (next[0] !== start || next[1] !== end) onChange(next)
  }

  function handleSelect(year: YearStop) {
    const previous = selectedPoint.current
    const isSecondPoint = (previous === start || previous === end) && previous !== year
    selectRange(isSecondPoint ? previous : oppositeEnd(year), year)
    selectedPoint.current = isSecondPoint ? null : year
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const year = nearestStop(event.currentTarget, event.clientX)
    drag.current = { fixed: oppositeEnd(year), origin: year, moved: false }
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
    const fixed = oppositeEnd(year)
    if (next === fixed) return
    selectRange(fixed, next)
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`button[value="${next}"]`)?.focus()
  }

  return (
    <div
      role="group"
      aria-label={`Year range: ${start} to ${end}`}
      className="flex w-full max-w-[408px] cursor-pointer touch-pan-y items-center rounded-full border border-filter-border p-1 select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onLostPointerCapture={handleDragEnd}
    >
      {YEAR_STOPS.map((year, index) => (
        <Fragment key={year}>
          {index > 0 && (
            <span className={`-mx-px h-2.5 flex-1 ${year > start && year <= end ? 'bg-ink' : 'bg-track'}`} />
          )}
          <button
            type="button"
            value={year}
            aria-pressed={year >= start && year <= end}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            className="type-handle size-10 cursor-pointer rounded-full bg-track text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-pressed:bg-ink"
          >
            {year}
          </button>
        </Fragment>
      ))}
    </div>
  )
}

function nearestStop(track: HTMLDivElement, x: number) {
  const buttons = track.querySelectorAll('button')
  const first = buttons[0].getBoundingClientRect()
  const last = buttons[buttons.length - 1].getBoundingClientRect()
  const fraction = (x - first.left - first.width / 2) / (last.left - first.left)
  const index = Math.round(fraction * (YEAR_STOPS.length - 1))
  return YEAR_STOPS[Math.max(0, Math.min(index, YEAR_STOPS.length - 1))]
}
