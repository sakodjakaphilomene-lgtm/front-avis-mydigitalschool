import { StarIcon } from '@heroicons/react/20/solid'

// Affiche une note de 0 à 5 sous forme d'étoiles.
export default function Stars({ value, size = 'size-5' }) {
  const rounded = Math.round(value)
  return (
    <span className="inline-flex items-center" aria-label={`${value} sur 5`} title={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} aria-hidden="true" className={`${size} ${n <= rounded ? 'text-amber-400' : 'text-slate-200'}`} />
      ))}
    </span>
  )
}
