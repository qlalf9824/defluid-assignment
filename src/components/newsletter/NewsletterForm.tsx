import { useId } from 'react'
import send from '../../assets/icon-send.png'

const borders = {
  initial: 'border-on-image',
  valid: 'border-valid',
  invalid: 'border-invalid',
}

type FormProps = {
  status?: keyof typeof borders
  email?: string
}

export default function NewsletterForm({ status = 'initial', email }: FormProps) {
  const inputId = useId()
  const errorId = `${inputId}-error`
  const invalid = status === 'invalid'

  return (
    <form className="mx-auto mt-14 max-w-[500px] md:mt-[106px]" noValidate
      onSubmit={event => event.preventDefault()}>
      <label htmlFor={inputId} className="type-label mb-4 block">Subscribe to our newsletter</label>
      <div className={`flex h-[50px] rounded-[7px] border bg-field backdrop-blur-[5px] focus-within:outline-2 focus-within:outline-offset-4 ${borders[status]}`}>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          defaultValue={email}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          className="type-input min-w-0 grow pl-[15px] outline-none placeholder:text-on-image"
        />
        <button type="submit" disabled={invalid} aria-label="Subscribe"
          className="grid w-14 shrink-0 place-items-center disabled:opacity-50">
          <img src={send} alt="" className="size-8" />
        </button>
      </div>
      {invalid && (
        <p id={errorId} className="type-input mt-2 pl-4 text-left text-invalid">
          Please enter a valid email!
        </p>
      )}
    </form>
  )
}
