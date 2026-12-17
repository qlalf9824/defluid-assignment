const emailPattern = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i

export const EMAIL_STATUS = {
  INITIAL: 'initial',
  VALID: 'valid',
  INVALID: 'invalid',
} as const
export type EmailStatus = (typeof EMAIL_STATUS)[keyof typeof EMAIL_STATUS]

export function getEmailStatus(value: string): EmailStatus {
  const email = value.trim()
  if (!email) return EMAIL_STATUS.INITIAL
  return emailPattern.test(email) ? EMAIL_STATUS.VALID : EMAIL_STATUS.INVALID
}
