import type { MouseEvent } from 'react'
import { ALL_CONTINENTS, CONTINENT, type ContinentFilterValue } from '../../types/place'

const continents = [ALL_CONTINENTS, ...Object.values(CONTINENT)] as const

type ContinentFilterProps = {
  value: ContinentFilterValue
  onChange: (value: ContinentFilterValue) => void
}

export default function ContinentFilter({ value, onChange }: ContinentFilterProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const selected = continents.find(name => name === event.currentTarget.value)
    if (selected) onChange(selected)
  }

  return (
    <div role="group" aria-label="Continent"
      className="flex min-h-[50px] max-w-full flex-wrap justify-center rounded-[25px] border border-filter-border p-1">
      {continents.map(name => (
        <button
          key={name}
          type="button"
          value={name}
          onClick={handleClick}
          aria-pressed={name === value}
          className="type-tab h-10 min-w-0 cursor-pointer rounded-full px-2 aria-pressed:bg-ink aria-pressed:text-surface sm:min-w-16 sm:px-4"
        >
          {name}
        </button>
      ))}
    </div>
  )
}
