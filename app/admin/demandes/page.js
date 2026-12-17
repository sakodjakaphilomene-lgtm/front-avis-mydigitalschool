'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { api, formatDate } from '@/lib/api'
import RequireAuth from '@/components/require-auth'
import Button from '@/components/button'
import Loader from '@/components/loader'
import Alert from '@/components/alert'

const TABS = [
  { key: 'attente', label: 'En attente' },
  { key: 'acceptee', label: 'Acceptées' },
  { key: 'refusee', label: 'Refusées' },
]
const BADGE = {
  EN_ATTENTE: ['En attente', 'bg-amber-50 text-amber-700'],
  ACCEPTEE: ['Acceptée', 'bg-emerald-50 text-emerald-700'],
  REFUSEE: ['Refusée', 'bg-red-50 text-red-700'],
}

function DemandesContent() {
  const [tab, setTab] = useState('attente')
  const [data, setData] = useState({ tab: null, list: null })
  const requests = data.tab === tab ? data.list : null
  const [message, setMessage] = useState({ type: 'info', text: '' })

  const load = useCallback(() => {
    api(`/admin/demandes?statut=${tab}`)
      .then((list) => setData({ tab, list }))
      .catch((err) => setMessage({ type: 'error', text: err.message }))
  }, [tab])

  useEffect(load, [load])

  async function decide(id, action) {
    if (action === 'accepter' && !window.confirm('Donner les droits administrateur à cette personne ?')) return
    try {
      const res = await api(`/admin/demandes/${id}/${action}`, { method: 'PUT' })
      setMessage({ type: 'success', text: res.message })
      load()
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/admin" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
        ← Modération des avis
      </Link>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Demandes d&apos;accès administrateur</h1>
      <p className="mt-2 text-slate-600">
        Vérifiez que la personne fait bien partie de l&apos;équipe de l&apos;école (adresse e-mail, fonction) avant
        d&apos;accepter.
      </p>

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
        {!requests && <Loader />}
        {requests?.length === 0 && (
          <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
            {tab === 'attente' ? 'Aucune demande en attente.' : 'Aucune demande.'}
          </p>
        )}
        {requests?.map((r) => (
          <article key={r.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{r.user.name || 'Sans nom'}</p>
                <p className="text-sm text-slate-600">{r.user.email}</p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${BADGE[r.status][1]}`}>{BADGE[r.status][0]}</span>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              {r.fonction} · demande du {formatDate(r.createdAt)}
            </p>
            <p className="mt-2 whitespace-pre-line text-slate-700">{r.motif}</p>
            {r.status === 'EN_ATTENTE' && (
              <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <Button variant="success" onClick={() => decide(r.id, 'accepter')}>
                  Accepter
                </Button>
                <Button variant="danger" onClick={() => decide(r.id, 'refuser')}>
                  Refuser
                </Button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export default function Demandes() {
  return (
    <RequireAuth admin>
      <DemandesContent />
    </RequireAuth>
  )
}
