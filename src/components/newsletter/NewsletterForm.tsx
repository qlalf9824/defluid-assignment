import { useId, useState, type ChangeEvent, type SubmitEvent } from 'react'
import send from '../../assets/icon-send.png'
import { EMAIL_STATUS, getEmailStatus, type EmailStatus } from '../../utils/validation'

const borders = {
  [EMAIL_STATUS.INITIAL]: 'border-on-image',
  [EMAIL_STATUS.VALID]: 'border-valid',
  [EMAIL_STATUS.INVALID]: 'border-invalid',
} satisfies Record<EmailStatus, string>

export default function NewsletterForm() {
  const inputId = useId()
  const errorId = `${inputId}-error`
  const [email, setEmail] = useState('')
  const status = getEmailStatus(email)
  const invalid = status === EMAIL_STATUS.INVALID
  const canSubmit = status === EMAIL_STATUS.VALID

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.currentTarget.value)
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (canSubmit) setEmail('')
  }

  return (
    <form
      className="mx-auto mt-14 max-w-[500px] md:mt-[106px]"
      noValidate
      onSubmit={handleSubmit}
    >
      <label htmlFor={inputId} className="type-label mb-4 block">Subscribe to our newsletter</label>
      <div className={`flex h-[50px] rounded-[7px] border bg-field backdrop-blur-[5px] focus-within:outline-2 focus-within:outline-offset-4 ${borders[status]}`}>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={handleEmailChange}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          className="type-input min-w-0 grow pl-[15px] outline-none placeholder:text-on-image"
        />
        <button type="submit" disabled={!canSubmit} aria-label="Subscribe"
          className="grid w-14 shrink-0 place-items-center disabled:opacity-50">
          <img src={send} alt="" className="size-8" />
        </button>
      </div>
      {invalid && (
        <p id={errorId} role="status" className="type-input mt-2 pl-4 text-left text-invalid">
          Please enter a valid email!
        </p>
      )}
    </form>
  )
}
