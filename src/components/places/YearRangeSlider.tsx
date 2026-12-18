import { Fragment } from 'react'
import { useYearRangeSlider } from '../../hooks/useYearRangeSlider'
import { YEAR_STOPS, type YearRange } from '../../types/place'

interface YearRangeSliderProps {
  value: YearRange
  onChange: (range: YearRange) => void
}

export default function YearRangeSlider({ value, onChange }: YearRangeSliderProps) {
  const [start, end] = value
  const {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleDragEnd,
    handleClick,
    handleKeyDown,
  } = useYearRangeSlider(value, onChange)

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
