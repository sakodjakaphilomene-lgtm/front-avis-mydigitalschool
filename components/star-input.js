'use client'

import { useState } from 'react'
import { StarIcon } from '@heroicons/react/20/solid'

const labels = ['', 'Très décevant', 'Décevant', 'Correct', 'Bien', 'Excellent']

// Choix de la note en cliquant sur les étoiles (utilisable aussi au clavier).
export default function StarInput({ value, onChange }) {
  const [hover, setHover] = useState(0)
  const shown = hover || value

  return (
    <fieldset>
      <legend className="text-sm font-medium text-slate-700">Votre note</legend>
      <div className="mt-2 flex items-center gap-3">
        <div className="flex" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer p-0.5" onMouseEnter={() => setHover(n)}>
              <input
                type="radio"
                name="rating"
                value={n}
                checked={value === n}
                onChange={() => onChange(n)}
                className="peer sr-only"
                required
              />
              <span className="sr-only">{n} sur 5</span>
              <StarIcon
                aria-hidden="true"
                className={`size-9 transition peer-focus-visible:rounded peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 ${n <= shown ? 'text-amber-400' : 'text-slate-200'}`}
              />
            </label>
          ))}
        </div>
        <span className="text-sm text-slate-600">{labels[shown]}</span>
      </div>
    </fieldset>
  )
}
