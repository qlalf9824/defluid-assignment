export const CONTINENT = {
  ASIA: 'Asia',
  EUROPE: 'Europe',
  AMERICA: 'America',
  OCEANIA: 'Oceania',
} as const

export const ALL_CONTINENTS = 'All'
export type Continent = (typeof CONTINENT)[keyof typeof CONTINENT]
export type ContinentFilterValue = typeof ALL_CONTINENTS | Continent

export type Place = {
  id: string
  title: string
  continent: Continent
  year: number
  image: string
  description: string
}
