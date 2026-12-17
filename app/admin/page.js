'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { api } from '@/lib/api'
import RequireAuth from '@/components/require-auth'
import ReviewCard from '@/components/review-card'
import Button from '@/components/button'
import Loader from '@/components/loader'
import Alert from '@/components/alert'

const TABS = [
  { key: 'attente', label: 'En attente' },
  { key: 'valide', label: 'Publiés' },
  { key: '', label: 'Tous' },
]

function AdminContent() {
  const [tab, setTab] = useState('attente')
  // On garde l'onglet avec la liste, pour afficher le chargement quand on change d'onglet.
  const [data, setData] = useState({ tab: null, list: null })
  const reviews = data.tab === tab ? data.list : null
  const [message, setMessage] = useState({ type: 'info', text: '' })

  const load = useCallback(() => {
    api(`/admin/avis${tab ? `?statut=${tab}` : ''}`)
      .then((list) => setData({ tab, list }))
      .catch((err) => setMessage({ type: 'error', text: err.message }))
  }, [tab])

  useEffect(load, [load])

  async function act(id, request) {
    try {
      const data = await request()
      setMessage({ type: 'success', text: data.message })
      load()
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  const approve = (id) => act(id, () => api(`/admin/avis/${id}/valider`, { method: 'PUT' }))
  const unapprove = (id) => act(id, () => api(`/admin/avis/${id}/refuser`, { method: 'PUT' }))
  const remove = (id) => {
    if (window.confirm('Supprimer définitivement cet avis ?')) act(id, () => api(`/avis/${id}`, { method: 'DELETE' }))
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Modération des avis</h1>
      <p className="mt-2 text-slate-600">Validez les avis avant qu&apos;ils n&apos;apparaissent sur le site.</p>
      <Link href="/admin/demandes" className="mt-3 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-500">
        Demandes d&apos;accès administrateur →
      </Link>

      <div role="tablist" className="mt-8 inline-flex rounded-lg bg-slate-200/70 p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-md px-4 py-1.5 text-sm font-semibold ${tab === t.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-6">
        <Alert type={message.type}>{message.text}</Alert>
        {!reviews && <Loader />}
        {reviews?.length === 0 && (
          <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
            {tab === 'attente' ? 'Aucun avis en attente. Tout est à jour !' : 'Aucun avis.'}
          </p>
        )}
        {reviews?.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            showStatus
            actions={
              <>
                {review.approved ? (
                  <Button variant="secondary" onClick={() => unapprove(review.id)}>
                    Retirer de la publication
                  </Button>
                ) : (
                  <Button variant="success" onClick={() => approve(review.id)}>
                    Publier
                  </Button>
                )}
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

export default function Admin() {
  return (
    <RequireAuth admin>
      <AdminContent />
    </RequireAuth>
  )
}
