import portrait from '../../assets/profile-1.png'
import sideProfile from '../../assets/profile-2.png'
import cat from '../../assets/profile-3.png'
import ProfileCard from './ProfileCard'

const profiles = [
  {
    image: portrait,
    title: 'Sed ut perspiciatis',
    description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem.',
  },
  {
    image: sideProfile,
    title: 'Lorem ipsum dolor',
    description: 'Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.',
  },
  {
    image: cat,
    title: 'Nemo enim ipsam',
    description: 'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor.',
  },
]

export default function ProfilesSection() {
  return (
    <section className="page-container py-16 md:pt-[120px] md:pb-[110px]">
      <h1 className="type-section max-w-[620px]">Snap photos and share like never before</h1>
      <div className="mt-12 grid gap-12 md:mt-[70px] md:grid-cols-3 md:gap-5">
        {profiles.map(profile => <ProfileCard key={profile.title} {...profile} />)}
      </div>
    </section>
  )
}
