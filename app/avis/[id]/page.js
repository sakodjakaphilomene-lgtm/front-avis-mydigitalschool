'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { api } from '@/lib/api'
import ReviewCard from '@/components/review-card'
import Loader from '@/components/loader'
import Alert from '@/components/alert'

export default function AvisDetail() {
  const { id } = useParams()
  const [review, setReview] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api(`/avis/${id}`)
      .then(setReview)
      .catch((err) => setError(err.message))
  }, [id])

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
        ← Retour aux avis
      </Link>
      <div className="mt-6">
        {error && <Alert type="error">{error}</Alert>}
        {!review && !error && <Loader />}
        {review && <ReviewCard review={review} />}
      </div>
    </div>
  )
}
