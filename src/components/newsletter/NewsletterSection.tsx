import { useBackgroundImage } from '../../hooks/useBackgroundImage'
import NewsletterForm from './NewsletterForm'

const referral = '?utm_source=defluid_assignment&utm_medium=referral'

export default function NewsletterSection() {
  const image = useBackgroundImage()

  return (
    <section className="relative isolate bg-ink text-center text-on-image">
      {image && (
        <>
          <img src={image.url} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-overlay" />
        </>
      )}
      <div className="page-container py-20 md:min-h-[740px] md:pt-[152px]">
        <h2 className="type-heading">Sed ut perspiciatis unde omnis</h2>
        <p className="type-body mt-[23px] text-image-copy">
          There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary.
        </p>
        <p className="type-note mt-8 border-t border-divider pt-8 text-image-note">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore.
        </p>
        <NewsletterForm />
        {image && (
          <p className="absolute right-4 bottom-3 left-4 text-right text-xs text-on-image drop-shadow-md">
            Photo by{' '}
            <a className="underline underline-offset-2" href={`https://unsplash.com/@${encodeURIComponent(image.username)}${referral}`}>
              {image.author}
            </a>{' '}
            on <a className="underline underline-offset-2" href={`https://unsplash.com/${referral}`}>Unsplash</a>
          </p>
        )}
      </div>
    </section>
  )
}
