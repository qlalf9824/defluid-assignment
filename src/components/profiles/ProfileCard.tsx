import type { Profile } from '../../types/profile'

export default function ProfileCard({ profile }: { profile: Profile }) {
  const { image, title, description } = profile

  function handleLearnMore() {
    // NOTE: TODO: 프로필 상세 기능 추가 예정
    alert('This feature is coming soon.')
  }

  return (
    <article className="flex flex-col items-start">
      <img className="size-[108px] rounded-full" src={image} alt="" width={108} height={108} />
      <h2 className="type-heading mt-10">{title}</h2>
      <p className="type-body my-6 grow text-copy">{description}</p>
      <button
        type="button"
        className="type-link cursor-pointer text-link hover:text-link-hover focus-visible:outline-offset-4"
        aria-label={`Learn more — ${title}`}
        onClick={handleLearnMore}
      >
        Learn more
      </button>
    </article>
  )
}
