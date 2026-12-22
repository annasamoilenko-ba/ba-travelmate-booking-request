import { useId, useMemo, useState } from 'react'
import { SUGGESTIONS } from '../../../data/content'
import styles from './SearchForm.module.css'

const MIN_CHARS = 2
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/**
 * Destination autocomplete — WAI-ARIA 1.2 combobox pattern.
 * BRD FR-G-001.1: suggestions after 2 letters; a destination counts only once picked from the list.
 *
 * @param {{
 *   value: { id: string | null, label: string },
 *   onChange: (v: { id: string | null, label: string }) => void,
 *   error?: string,
 *   inputRef?: import('react').Ref<HTMLInputElement>,
 * }} props
 */
export default function DestinationField({ value, onChange, error, inputRef }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1) // -1 = no option highlighted (WAI-ARIA APG)

  const matches = useMemo(() => {
    const q = norm(value.label.trim())
    if (q.length < MIN_CHARS) return []
    // rank: name starts with query → name contains it → only the detail (country/type) matches
    const rank = (s) => (norm(s.label).startsWith(q) ? 0 : norm(s.label).includes(q) ? 1 : 2)
    return SUGGESTIONS.filter((s) => norm(s.label).includes(q) || norm(s.detail).includes(q))
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 6)
  }, [value.label])

  const expanded = open && matches.length > 0
  const listId = `${id}-list`
  const optionId = (i) => `${id}-opt-${i}`

  const select = (s) => {
    onChange({ id: s.id, label: s.label })
    setOpen(false)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((i) => (expanded ? (i + 1) % matches.length : 0))
    } else if (e.key === 'ArrowUp' && expanded) {
      e.preventDefault()
      setActive((i) => (i <= 0 ? matches.length - 1 : i - 1))
    } else if (e.key === 'Enter' && expanded && active >= 0) {
      e.preventDefault()
      select(matches[active])
    } else if (e.key === 'Escape' && expanded) {
      e.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className={styles.field} data-invalid={Boolean(error)}>
      <label htmlFor={`${id}-input`}>Where to?</label>
      <input
        ref={inputRef}
        id={`${id}-input`}
        name="destination"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-activedescendant={expanded && active >= 0 ? optionId(active) : undefined}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-error` : `${id}-hint`}
        placeholder="City, region or hotel"
        autoComplete="off"
        value={value.label}
        onChange={(e) => {
          onChange({ id: null, label: e.target.value })
          setActive(-1)
          setOpen(true)
        }}
        onKeyDown={onKeyDown}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      />
      <span id={`${id}-hint`} className="visually-hidden">
        Type at least 2 letters and choose from the suggestions.
      </span>
      {error && (
        <span id={`${id}-error`} className={styles.error}>
          {error}
        </span>
      )}

      <ul id={listId} role="listbox" aria-label="Destinations" className={styles.listbox} hidden={!expanded}>
        {matches.map((s, i) => (
          <li
            key={s.id}
            id={optionId(i)}
            role="option"
            aria-selected={i === active}
            className={styles.option}
            // mousedown (not click) fires before the input's blur closes the list
            onMouseDown={(e) => {
              e.preventDefault()
              select(s)
            }}
            onMouseEnter={() => setActive(i)}
          >
            <b>{s.label}</b>
            <small>{s.detail}</small>
          </li>
        ))}
      </ul>
    </div>
  )
}
