import { YEAR_STOPS, type YearRange, type YearStop } from '../types/place.ts'

export function getNearestYear(fraction: number): YearStop {
  const index = Math.round(fraction * (YEAR_STOPS.length - 1))
  return YEAR_STOPS[Math.max(0, Math.min(index, YEAR_STOPS.length - 1))]
}

export function getFixedYear([start, end]: YearRange, year: YearStop): YearStop {
  if (year <= start) return end
  if (year >= end) return start

  const index = YEAR_STOPS.indexOf(year)
  const left = index - YEAR_STOPS.indexOf(start)
  const right = YEAR_STOPS.indexOf(end) - index
  return left < right ? end : start
}

export function createYearRange(first: YearStop, second: YearStop): YearRange | null {
  if (first === second) return null
  return first < second ? [first, second] : [second, first]
}
