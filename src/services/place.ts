import pisa from '../assets/card-pisa.webp'
import sagrada from '../assets/card-sagrada-familia.webp'
import fallingwater from '../assets/card-fallingwater.webp'
import basil from '../assets/card-saint-basils.webp'
import gyeongbokgung from '../assets/card-gyeongbokgung.webp'
import operaHouse from '../assets/card-sydney-opera-house.webp'
import tajMahal from '../assets/card-taj-mahal.webp'
import brooklyn from '../assets/card-brooklyn-bridge.webp'
import forbiddenCity from '../assets/card-forbidden-city.webp'
import harbourBridge from '../assets/card-sydney-harbour-bridge.webp'
import himeji from '../assets/card-himeji-castle.webp'
import goldenGate from '../assets/card-golden-gate-bridge.webp'
import { ALL_CONTINENTS, CONTINENT, type ContinentFilterValue, type Place, type YearRange } from '../types/place'

export function getPlaces(continent: ContinentFilterValue, [start, end]: YearRange): readonly Place[] {
  return places.filter(place =>
    (continent === ALL_CONTINENTS || place.continent === continent)
    && place.year >= start && place.year <= end
  )
}

const places: readonly Place[] = [
  {
    id: 'pisa',
    title: 'Italy, Pisa',
    year: 1173,
    continent: CONTINENT.EUROPE,
    image: pisa,
    description: 'The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation. The tower is one of three structures in Pisa’s Cathedral Square (Piazza dei Miracoli).',
  },
  {
    id: 'sagrada',
    title: 'Spain, Sagrada Família',
    year: 1882,
    continent: CONTINENT.EUROPE,
    image: sagrada,
    description: 'The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Catholic church in the world. Designed by Catalan architect Antoni Gaudí (1852–1926), its towers rise above the city.',
  },
  {
    id: 'fallingwater',
    title: 'US, Fallingwater',
    year: 1935,
    continent: CONTINENT.AMERICA,
    image: fallingwater,
    description: 'Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, about 70 miles (110 km) southeast of Pittsburgh in the United States, it is built partly over a waterfall on the Bear Run river.',
  },
  {
    id: 'saint-basils',
    title: "Russia, Saint Basil's Cathedral",
    year: 1555,
    continent: CONTINENT.EUROPE,
    image: basil,
    description: "The Cathedral of Vasily the Blessed, known in English as Saint Basil’s Cathedral, is an Orthodox church in Red Square in Moscow, and one of the most popular cultural symbols of Russia. Its brightly patterned domes mark the southern end of the square.",
  },
  {
    id: 'gyeongbokgung',
    title: 'Korea, Gyeongbokgung',
    year: 1395,
    continent: CONTINENT.ASIA,
    image: gyeongbokgung,
    description: 'Gwanghwamun marks the southern entrance to Gyeongbokgung Palace in Seoul. Beyond its three stone arches, a series of gates and courtyards leads toward the throne hall, with the slopes of Bugaksan rising behind the tiled roofs.',
  },
  {
    id: 'opera-house',
    title: 'Australia, Sydney Opera House',
    year: 1959,
    continent: CONTINENT.OCEANIA,
    image: operaHouse,
    description: 'The tiled shells of Sydney Opera House rise above Bennelong Point. Danish architect Jørn Utzon used sections of a single sphere to shape the different roofs. Their pale surfaces change colour with the light across the harbour.',
  },
  {
    id: 'taj-mahal',
    title: 'India, Taj Mahal',
    year: 1632,
    continent: CONTINENT.ASIA,
    image: tajMahal,
    description: 'On the bank of the Yamuna River in Agra, the Taj Mahal stands at the far end of a formal garden. Long pools mirror the white marble dome and four minarets. Up close, coloured stone inlays form delicate flowers across the walls.',
  },
  {
    id: 'brooklyn-bridge',
    title: 'US, Brooklyn Bridge',
    year: 1870,
    continent: CONTINENT.AMERICA,
    image: brooklyn,
    description: 'The Brooklyn Bridge crosses the East River between Brooklyn and Lower Manhattan. Its raised promenade takes pedestrians through pointed stone arches, between fans of steel cables that frame the New York skyline.',
  },
  {
    id: 'forbidden-city',
    title: 'China, Forbidden City',
    year: 1406,
    continent: CONTINENT.ASIA,
    image: forbiddenCity,
    description: 'From Jingshan Hill, the golden roofs of the Forbidden City stretch south through central Beijing. A moat and high red walls enclose the ceremonial halls, residential courts and gardens of the former imperial palace.',
  },
  {
    id: 'harbour-bridge',
    title: 'Australia, Sydney Harbour Bridge',
    year: 1923,
    continent: CONTINENT.OCEANIA,
    image: harbourBridge,
    description: 'Sydney Harbour Bridge carries trains, cars, cyclists and pedestrians between the city centre and the North Shore. The steel arch was built out from both shores until the two halves met above the water.',
  },
  {
    id: 'himeji',
    title: 'Japan, Himeji Castle',
    year: 1333,
    continent: CONTINENT.ASIA,
    image: himeji,
    description: 'Himeji Castle takes its nickname, White Heron Castle, from the white plaster walls and sweeping roofs of its keep. The approach winds through successive gates and narrow passages above the city of Himeji.',
  },
  {
    id: 'golden-gate',
    title: 'US, Golden Gate Bridge',
    year: 1933,
    continent: CONTINENT.AMERICA,
    image: goldenGate,
    description: 'The Golden Gate Bridge spans the strait where San Francisco Bay meets the Pacific Ocean. The International Orange finish makes its two towers stand out against the green hills of Marin County and the fog rolling in from the coast.',
  },
]
