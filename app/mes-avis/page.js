'use client'

import { useEffect, useState } from 'react'
import { api } from '@/lib/api'
import RequireAuth from '@/components/require-auth'
import ReviewCard from '@/components/review-card'
import Button from '@/components/button'
import Loader from '@/components/loader'
import Alert from '@/components/alert'

function MesAvisContent() {
  const [reviews, setReviews] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api('/mes-avis')
      .then(setReviews)
      .catch((err) => setError(err.message))
  }, [])

  async function remove(id) {
    if (!window.confirm('Supprimer définitivement cet avis ?')) return
    try {
      await api(`/avis/${id}`, { method: 'DELETE' })
      setReviews((list) => list.filter((r) => r.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Mes avis</h1>
        <Button href="/avis/nouveau">Nouvel avis</Button>
      </div>

      <div className="mt-8 space-y-6">
        <Alert type="error">{error}</Alert>
        {!reviews && !error && <Loader />}
        {reviews?.length === 0 && (
          <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
            Vous n&apos;avez pas encore donné d&apos;avis.
          </p>
        )}
        {reviews?.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            showStatus
            actions={
              <>
                <Button variant="secondary" href={`/mes-avis/${review.id}/modifier`}>
                  Modifier
                </Button>
                <Button variant="danger" onClick={() => remove(review.id)}>
                  Supprimer
                </Button>
              </>
            }
          />
        ))}
      </div>
    </div>
  )
}

export default function MesAvis() {
  return (
    <RequireAuth>
      <MesAvisContent />
    </RequireAuth>
  )
}
