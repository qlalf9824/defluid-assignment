const continents = ['All', 'Asia', 'Europe', 'America', 'Oceania']

export default function ContinentFilter() {
  return (
    <div role="group" aria-label="Continent"
      className="flex min-h-[50px] max-w-full flex-wrap justify-center rounded-[25px] border border-filter-border p-1">
      {continents.map(name => (
        <button key={name} type="button" aria-pressed={name === 'All'}
          className="type-tab h-10 min-w-0 rounded-full px-2 aria-pressed:bg-ink aria-pressed:text-surface sm:min-w-16 sm:px-4">
          {name}
        </button>
      ))}
    </div>
  )
}
