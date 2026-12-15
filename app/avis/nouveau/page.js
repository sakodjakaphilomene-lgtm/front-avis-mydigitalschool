'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import RequireAuth from '@/components/require-auth'
import ReviewForm from '@/components/review-form'
import Button from '@/components/button'

export default function NouvelAvis() {
  const [sent, setSent] = useState(false)

  return (
    <RequireAuth>
      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Donner mon avis</h1>
        <p className="mt-2 text-slate-600">Votre avis sera publié après relecture par un modérateur.</p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {sent ? (
            <div className="text-center">
              <p className="text-lg font-semibold text-slate-900">Merci pour votre avis !</p>
              <p className="mt-2 text-slate-600">Il apparaîtra sur le site dès qu&apos;il aura été validé.</p>
              <div className="mt-6 flex justify-center gap-3">
                <Button href="/mes-avis">Voir mes avis</Button>
                <Button variant="secondary" href="/">
                  Retour à l&apos;accueil
                </Button>
              </div>
            </div>
          ) : (
            <ReviewForm
              submitLabel="Envoyer mon avis"
              onSubmit={async (values) => {
                await api('/avis', { method: 'POST', body: values })
                setSent(true)
              }}
            />
          )}
        </div>
      </div>
    </RequireAuth>
  )
}
