'use client'

import { useEffect, useMemo, useState } from 'react'
import { api } from '@/lib/api'
import Stars from '@/components/stars'
import ReviewCard from '@/components/review-card'
import Button from '@/components/button'
import Loader from '@/components/loader'
import Alert from '@/components/alert'

const SORTS = {
  recent: { label: 'Les plus récents', fn: (a, b) => new Date(b.date) - new Date(a.date) },
  best: { label: 'Les mieux notés', fn: (a, b) => b.rating - a.rating },
  worst: { label: 'Les moins bien notés', fn: (a, b) => a.rating - b.rating },
}

export default function Home() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [formation, setFormation] = useState('')
  const [sort, setSort] = useState('recent')

  useEffect(() => {
    api('/avis')
      .then(setData)
      .catch((err) => setError(err.message))
  }, [])

  const reviews = useMemo(() => data?.reviews ?? [], [data])
  const formations = useMemo(() => [...new Set(reviews.map((r) => r.formation).filter(Boolean))].sort(), [reviews])
  const shown = useMemo(
    () => reviews.filter((r) => !formation || r.formation === formation).sort(SORTS[sort].fn),
    [reviews, formation, sort],
  )

  // Nombre d'avis pour chaque note, pour les barres de répartition.
  const distribution = [5, 4, 3, 2, 1].map((n) => ({ n, count: reviews.filter((r) => r.rating === n).length }))

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr] md:items-center md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Avis d&apos;étudiants</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Ce que les étudiants pensent de MyDigitalSchool
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Des avis déposés par des étudiants inscrits, et relus par un modérateur avant d&apos;être publiés.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/avis/nouveau">Donner mon avis</Button>
              <Button href="#avis" variant="secondary">
                Lire les avis
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            {data ? (
              <>
                <div className="flex items-end gap-3">
                  <span className="text-5xl font-bold text-slate-900">
                    {data.stats.average !== null ? data.stats.average.toLocaleString('fr-FR') : '–'}
                  </span>
                  <span className="pb-1.5 text-slate-500">/ 5</span>
                </div>
                <div className="mt-2">
                  <Stars value={data.stats.average || 0} />
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  {data.stats.total} avis publié{data.stats.total > 1 ? 's' : ''}
                </p>
                <ul className="mt-5 space-y-1.5" aria-label="Répartition des notes">
                  {distribution.map(({ n, count }) => (
                    <li key={n} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-14">{n} étoile{n > 1 ? 's' : ''}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <span
                          className="block h-full rounded-full bg-amber-400"
                          style={{ width: `${reviews.length ? (count / reviews.length) * 100 : 0}%` }}
                        />
                      </span>
                      <span className="w-6 text-right">{count}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              !error && <Loader />
            )}
          </div>
        </div>
      </section>

      <section id="avis" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Tous les avis</h2>
          <div className="flex flex-wrap gap-3">
            <label className="text-sm text-slate-600">
              <span className="sr-only">Filtrer par formation</span>
              <select
                value={formation}
                onChange={(e) => setFormation(e.target.value)}
                className="rounded-lg border-0 bg-white px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-slate-300"
              >
                <option value="">Toutes les formations</option>
                {formations.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </label>
            <label className="text-sm text-slate-600">
              <span className="sr-only">Trier</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border-0 bg-white px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-slate-300"
              >
                {Object.entries(SORTS).map(([key, s]) => (
                  <option key={key} value={key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8">
          {error && <Alert type="error">{error}</Alert>}
          {!data && !error && <Loader />}
          {data && shown.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
              Aucun avis pour le moment. Soyez le premier à donner le vôtre !
            </p>
          )}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((review) => (
              <ReviewCard key={review.id} review={review} linkToDetail />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
