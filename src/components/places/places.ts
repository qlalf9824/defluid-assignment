import pisa from '../../assets/card-pisa.png'
import sagrada from '../../assets/card-sagrada-familia.png'
import fallingwater from '../../assets/card-fallingwater.png'
import basil from '../../assets/card-saint-basils.png'

export const places = [
  {
    id: 'pisa',
    title: 'Italy, Pisa',
    year: 1173,
    continent: 'Europe',
    image: pisa,
    description: 'The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation. The tower is one of three structures in Pisa’s Cathedral Square (Piazza dei Miracoli).',
  },
  {
    id: 'sagrada',
    title: 'Spain, Sagrada Família',
    year: 1882,
    continent: 'Europe',
    image: sagrada,
    description: 'The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Catholic church in the world. Designed by Catalan architect Antoni Gaudí (1852–1926), its towers rise above the city.',
  },
  {
    id: 'fallingwater',
    title: 'US, Fallingwater',
    year: 1935,
    continent: 'America',
    image: fallingwater,
    description: 'Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, about 70 miles (110 km) southeast of Pittsburgh in the United States, it is built partly over a waterfall on the Bear Run river.',
  },
  {
    id: 'saint-basils',
    title: "Russia, Saint Basil's Cathedral",
    year: 1555,
    continent: 'Europe',
    image: basil,
    description: "The Cathedral of Vasily the Blessed, known in English as Saint Basil’s Cathedral, is an Orthodox church in Red Square in Moscow, and one of the most popular cultural symbols of Russia. Its brightly patterned domes mark the southern end of the square.",
  },
]

export type Place = (typeof places)[number]
