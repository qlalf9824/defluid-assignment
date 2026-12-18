import type { Place } from '../../types/place'

export default function PlaceCard({ place }: { place: Place }) {
  return (
    <article className="min-h-[415px] snap-start rounded-[10px] bg-card p-5 pt-[15px]">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h3 className="type-card-title">{place.title}</h3>
        <span className="type-card-year">{place.year}</span>
      </div>
      <img
        className="aspect-[360/227] w-full rounded-[5px] object-cover"
        src={place.image}
        alt=""
        width={360}
        height={227}
        loading="lazy"
        decoding="async"
      />
      <p className="type-card-body mt-5 line-clamp-6">{place.description}</p>
    </article>
  )
}
