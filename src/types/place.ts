export const CONTINENT = {
  ASIA: 'Asia',
  EUROPE: 'Europe',
  AMERICA: 'America',
  OCEANIA: 'Oceania',
} as const

export const ALL_CONTINENTS = 'All'
export type Continent = (typeof CONTINENT)[keyof typeof CONTINENT]
export type ContinentFilterValue = typeof ALL_CONTINENTS | Continent

export const YEAR_STOPS = [1000, 1300, 1700, 2000] as const
export type YearStop = (typeof YEAR_STOPS)[number]
export type YearRange = readonly [YearStop, YearStop]
export const FULL_YEAR_RANGE: YearRange = [YEAR_STOPS[0], YEAR_STOPS[YEAR_STOPS.length - 1]]

export type Place = {
  id: string
  title: string
  continent: Continent
  year: number
  image: string
  description: string
}
