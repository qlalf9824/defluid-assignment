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
          className="places-list grid grid-cols-1 gap-5 focus-visible:outline-offset-4 md:grid-flow-col md:grid-cols-none md:snap-x md:snap-proximity md:overflow-x-auto"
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
