import Link from 'next/link'
import Stars from './stars'
import { formatDate } from '@/lib/api'

// Carte d'un avis. "actions" permet d'ajouter des boutons (espace perso, admin).
export default function ReviewCard({ review, actions, showStatus = false, linkToDetail = false }) {
  const initial = (review.name || '?').charAt(0).toUpperCase()

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-start gap-3">
        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
          {initial}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900">{review.name}</p>
          <p className="text-sm text-slate-500">
            {review.formation ? `${review.formation} · ` : ''}
            <time dateTime={review.date}>{formatDate(review.date)}</time>
          </p>
        </div>
        {showStatus && (
          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${review.approved ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
            {review.approved ? 'Publié' : 'En attente'}
          </span>
        )}
      </header>

      <div className="mt-4">
        <Stars value={review.rating} />
      </div>
      <p className="mt-3 whitespace-pre-line text-slate-700">
        {linkToDetail && review.description.length > 220 ? `${review.description.slice(0, 220)}…` : review.description}
      </p>

      {linkToDetail && review.description.length > 220 && (
        <Link href={`/avis/${review.id}`} className="mt-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500">
          Lire la suite
        </Link>
      )}

      {actions && <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">{actions}</div>}
    </article>
  )
}
