import { useId, useState } from 'react'
import HotelRow from '../../../components/ui/HotelRow'
import { CURRENCIES } from '../../../lib/format'
import styles from './Visuals.module.css'

/**
 * Hotel cards side by side + currency switch (BRD FR-G-002, FR-G-008).
 * @param {{ hotels: import('../../../data/types').Hotel[], nights: number }} props
 */
export default function CompareList({ hotels, nights }) {
  const [currency, setCurrency] = useState('USD')
  const name = useId()

  return (
    <>
      <div className={styles.compare}>
        {hotels.map((h, i) => (
          <HotelRow
            key={h.id}
            hotel={h}
            nights={nights}
            currency={currency}
            className={styles.compareRow}
            style={{ '--i': i }}
          />
        ))}
      </div>

      <div className={styles.footer}>
        <fieldset className={styles.segmented}>
          <legend className="visually-hidden">Currency</legend>
          {CURRENCIES.map((c) => (
            <label key={c.code}>
              <input
                type="radio"
                name={name}
                value={c.code}
                checked={currency === c.code}
                onChange={() => setCurrency(c.code)}
              />
              <span>{c.code}</span>
            </label>
          ))}
        </fieldset>
        <span className="note">Example hotels · demo exchange rates</span>
      </div>
    </>
  )
}
