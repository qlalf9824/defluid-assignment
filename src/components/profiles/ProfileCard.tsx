import type { Profile } from '../../types/profile'

export default function ProfileCard({ profile }: { profile: Profile }) {
  const { image, title, description } = profile

  return (
    <article className="flex flex-col items-start">
      <img className="size-[108px] rounded-full" src={image} alt="" width={108} height={108} />
      <h2 className="type-heading mt-10">{title}</h2>
      <p className="type-body my-6 grow text-copy">{description}</p>
      <a className="type-link text-link hover:text-link-hover focus-visible:outline-offset-4"
        href="#places" aria-label={`Learn more about places — ${title}`}>
        Learn more
      </a>
    </article>
  )
}
