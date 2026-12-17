import { useState } from 'react'
import { getProfiles } from '../../services/profile'
import ProfileCard from './ProfileCard'

export default function ProfilesSection() {
  const [profiles] = useState(getProfiles)

  return (
    <section className="page-container py-16 md:pt-[120px] md:pb-[110px]">
      <h1 className="type-section max-w-[620px]">Snap photos and share like never before</h1>
      <div className="mt-12 grid gap-12 md:mt-[70px] md:grid-cols-3 md:gap-5">
        {profiles.map(profile => <ProfileCard key={profile.id} profile={profile} />)}
      </div>
    </section>
  )
}
