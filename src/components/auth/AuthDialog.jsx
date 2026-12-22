import { useEffect, useId, useRef, useState } from 'react'
import { validateDateOfBirth } from '../../lib/validation'
import Icon from '../ui/Icon'
import styles from './AuthDialog.module.css'

/** Shown after a valid submit: the landing page has no backend, and says so instead of faking success. */
const NOT_CONNECTED = 'Accounts are not available on this preview yet — nothing was sent.'

/**
 * Log in / Sign up in a native <dialog> (focus trap, Esc to close and inert background for free).
 * Client-side only — nothing is sent anywhere. Sign-up validates the date of birth with the
 * rules and messages from documentation/date-of-birth-requirements.md (required, 18+).
 *
 * @param {{ mode: 'login' | 'register' | null, onModeChange: (m: 'login' | 'register' | null) => void }} props
 */
export default function AuthDialog({ mode, onModeChange }) {
  const ref = useRef(/** @type {HTMLDialogElement | null} */ (null))
  const id = useId()
  const [status, setStatus] = useState(
    /** @type {{ kind: 'idle' | 'error' | 'info', message?: string, field?: string }} */ ({ kind: 'idle' }),
  )

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (mode && !dialog.open) dialog.showModal()
    if (!mode && dialog.open) dialog.close()
  }, [mode])

  const switchMode = (m) => {
    setStatus({ kind: 'idle' })
    onModeChange(m)
  }

  const submit = (event) => {
    event.preventDefault()
    const form = /** @type {HTMLFormElement} */ (event.currentTarget)

    if (mode === 'register') {
      // Rules and messages from documentation/date-of-birth-requirements.md;
      // no min/max on the input so the browser doesn't replace them with its own wording.
      const dobError = validateDateOfBirth(new FormData(form).get('dateOfBirth'))
      if (dobError) {
        setStatus({ kind: 'error', message: dobError.message, field: 'dateOfBirth' })
        const dobInput = /** @type {HTMLInputElement | null} */ (form.querySelector('[name="dateOfBirth"]'))
        dobInput?.focus()
        return
      }
    }

    setStatus({ kind: 'info', message: NOT_CONNECTED })
  }

  const isRegister = mode === 'register'
  const titleId = `${id}-title`
  const errorId = `${id}-error`

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby={titleId} onClose={() => onModeChange(null)}>
      <div className={styles.head}>
        <h2 id={titleId}>{isRegister ? 'Create your account' : 'Log in'}</h2>
        <button type="button" className={styles.close} onClick={() => onModeChange(null)} aria-label="Close">
          <Icon name="close" size={20} />
        </button>
      </div>

      {/* key resets the uncontrolled fields when switching between log in and sign up */}
      <form key={mode ?? 'closed'} className={styles.form} onSubmit={submit}>
        {isRegister && (
          <div className={styles.row}>
            <label>
              First name
              <input name="firstName" autoComplete="given-name" required />
            </label>
            <label>
              Last name
              <input name="lastName" autoComplete="family-name" required />
            </label>
          </div>
        )}
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            minLength={8}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            required
          />
          {isRegister && <small>At least 8 characters</small>}
        </label>

        {isRegister && (
          <>
            <label>
              Date of birth
              <input
                name="dateOfBirth"
                type="date"
                required
                aria-invalid={status.field === 'dateOfBirth' || undefined}
                aria-describedby={`${id}-dob-hint ${status.field === 'dateOfBirth' ? errorId : ''}`.trim()}
              />
              <small id={`${id}-dob-hint`}>You must be at least 18 years old to register.</small>
            </label>
            <label>
              <span>
                Phone <span className={styles.optional}>(optional)</span>
              </span>
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
          </>
        )}

        <p
          id={errorId}
          className={styles.status}
          data-kind={status.kind}
          role={status.kind === 'error' ? 'alert' : 'status'}
        >
          {status.message}
        </p>

        <button className="btn btn--primary" type="submit">
          {isRegister ? 'Create account' : 'Log in'}
        </button>
      </form>

      <p className={styles.switch}>
        {isRegister ? 'Already have an account?' : 'New to TravelMate?'}{' '}
        <button type="button" onClick={() => switchMode(isRegister ? 'login' : 'register')}>
          {isRegister ? 'Log in' : 'Create an account'}
        </button>
      </p>
    </dialog>
  )
}
