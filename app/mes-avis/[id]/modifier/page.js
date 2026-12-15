'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { useAuth } from '@/components/auth-provider'
import RequireAuth from '@/components/require-auth'
import ReviewForm from '@/components/review-form'
import Loader from '@/components/loader'
import Alert from '@/components/alert'

function ModifierContent() {
  const { id } = useParams()
  const router = useRouter()
  const { isAdmin } = useAuth()
  const [review, setReview] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api(`/mes-avis/${id}`)
      .then(setReview)
      .catch((err) => setError(err.message))
  }, [id])

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Modifier un avis</h1>
      {!isAdmin && (
        <p className="mt-2 text-slate-600">Après modification, votre avis sera de nouveau relu avant publication.</p>
      )}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <Alert type="error">{error}</Alert>
        {!review && !error && <Loader />}
        {review && (
          <ReviewForm
            initial={review}
            submitLabel="Enregistrer"
            onSubmit={async (values) => {
              await api(`/avis/${id}`, { method: 'PUT', body: values })
              router.push(isAdmin ? '/admin' : '/mes-avis')
            }}
          />
        )}
      </div>
    </div>
  )
}

export default function ModifierAvis() {
  return (
    <RequireAuth>
      <ModifierContent />
    </RequireAuth>
  )
}
