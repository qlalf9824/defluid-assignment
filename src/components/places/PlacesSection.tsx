import ContinentFilter from './ContinentFilter'
import PlaceCard from './PlaceCard'
import YearRangeSlider from './YearRangeSlider'
import { places, type Place } from './places'

export default function PlacesSection({ results = places }: { results?: Place[] }) {
  return (
    <section id="places" className="page-container py-16 md:pt-[120px] md:pb-20">
      <h2 className="type-section">Duis tincidunt ut ligula vitae mollis.</h2>
      <div className="my-10 flex flex-wrap items-center gap-5 md:mt-[59px] md:mb-[67px]">
        <ContinentFilter />
        <YearRangeSlider />
      </div>
      {results.length ? (
        <div
          role="region"
          aria-label="Places"
          tabIndex={0}
          className="grid auto-cols-[100%] grid-flow-col snap-x snap-proximity gap-5 overflow-x-auto focus-visible:outline-offset-4 md:auto-cols-[calc((100%_-_1.25rem)/2)] lg:auto-cols-[calc((100%_-_3.75rem)/4)]"
        >
          {results.map(place => <PlaceCard key={place.id} place={place} />)}
        </div>
      ) : (
        <div className="rounded-[10px] bg-card py-16 text-center">
          <p className="type-heading" role="status">No places found.</p>
          <button type="button" className="type-tab mt-6 rounded-full bg-ink px-6 py-3 text-surface">
            Reset filters
          </button>
        </div>
      )}
    </section>
  )
}
