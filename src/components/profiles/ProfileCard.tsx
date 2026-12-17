type ProfileProps = {
  image: string
  title: string
  description: string
}

export default function ProfileCard({ image, title, description }: ProfileProps) {
  return (
    <article className="flex flex-col items-start">
      <img className="size-[108px] rounded-full" src={image} alt="" />
      <h2 className="type-heading mt-10">{title}</h2>
      <p className="type-body my-6 grow text-copy">{description}</p>
      <a className="type-link text-link hover:text-link-hover focus-visible:outline-offset-4"
        href="#places" aria-label={`Learn more about places — ${title}`}>
        Learn more
      </a>
    </article>
  )
}
