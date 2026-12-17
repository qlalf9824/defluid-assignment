const years = [1000, 1300, 1700, 2000]

export default function YearRangeSlider() {
  return (
    <div role="img" aria-label="Year range from 1000 to 1300, maximum 2000"
      className="w-full max-w-[408px] rounded-full border border-filter-border p-1">
      <div className="relative isolate flex justify-between">
        <div className="absolute inset-x-5 top-[15px] -z-10 h-2.5 bg-track">
          <div className="h-full w-[30%] bg-ink" />
        </div>
        {years.map(year => (
          <span key={year}
            className={`type-handle grid size-10 place-items-center rounded-full text-surface ${year <= 1300 ? 'bg-ink' : 'bg-track'}`}>
            {year}
          </span>
        ))}
      </div>
    </div>
  )
}
