import portrait from '../assets/profile-1.webp'
import sideProfile from '../assets/profile-2.webp'
import cat from '../assets/profile-3.webp'
import type { Profile } from '../types/profile'
import { shuffle } from '../utils/shuffle'

export function getProfiles(): Profile[] {
  return shuffle(profiles)
}

const profiles: readonly Profile[] = [
  {
    id: 'portrait',
    image: portrait,
    title: 'Sed ut perspiciatis',
    description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem.',
  },
  {
    id: 'sideProfile',
    image: sideProfile,
    title: 'Lorem ipsum dolor',
    description: 'Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.',
  },
  {
    id: 'cat',
    image: cat,
    title: 'Nemo enim ipsam',
    description: 'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor.',
  },
]
