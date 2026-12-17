'use client'

import { useEffect, useState } from 'react'
import { api, formatDate } from '@/lib/api'
import { useAuth } from '@/components/auth-provider'
import RequireAuth from '@/components/require-auth'
import Field from '@/components/field'
import Button from '@/components/button'
import Alert from '@/components/alert'
import Loader from '@/components/loader'

const STATUS_TEXT = {
  EN_ATTENTE: { type: 'info', text: 'Votre demande est en attente. Un administrateur de l\u2019école va vérifier votre identité avant de l\u2019accepter.' },
  REFUSEE: { type: 'error', text: 'Votre dernière demande a été refusée. Vous pouvez en envoyer une nouvelle avec plus de précisions.' },
  ACCEPTEE: { type: 'success', text: 'Votre demande a été acceptée : déconnectez-vous puis reconnectez-vous pour accéder à la modération.' },
}

function DemandeContent() {
  const { isAdmin } = useAuth()
  const [request, setRequest] = useState(undefined)
  const [fonction, setFonction] = useState('')
  const [motif, setMotif] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    api('/demandes-admin/moi')
      .then((data) => setRequest(data.request))
      .catch((err) => {
        setError(err.message)
        setRequest(null)
      })
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      const data = await api('/demandes-admin', { method: 'POST', body: { fonction, motif } })
      setRequest(data.request)
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  if (request === undefined) return <Loader />

  const status = request && STATUS_TEXT[request.status]
  const canAsk = !isAdmin && request?.status !== 'EN_ATTENTE' && request?.status !== 'ACCEPTEE'

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Demander un accès administrateur</h1>
      <p className="mt-2 text-slate-600">
        Pour la sécurité du site, personne ne peut se déclarer administrateur. Les membres de l&apos;équipe de
        l&apos;école font une demande, qu&apos;un administrateur existant vérifie puis accepte ou refuse.
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {isAdmin && <Alert type="success">Vous êtes déjà administrateur.</Alert>}
        {status && !isAdmin && (
          <div className="space-y-2">
            <Alert type={status.type}>{status.text}</Alert>
            <p className="text-sm text-slate-500">
              Demande du {formatDate(request.createdAt)} · {request.fonction}
            </p>
          </div>
        )}
        {canAsk && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <Field
              id="fonction"
              label="Votre fonction à l'école"
              placeholder="Ex. : responsable pédagogique BTS SIO"
              required
              maxLength={80}
              value={fonction}
              onChange={(e) => setFonction(e.target.value)}
            />
            <Field
              id="motif"
              label="Pourquoi avez-vous besoin de cet accès ?"
              textarea
              rows={4}
              required
              maxLength={500}
              hint="Donnez des éléments qui permettent de vous reconnaître (service, campus, responsable…)."
              value={motif}
              onChange={(e) => setMotif(e.target.value)}
            />
            <Alert type="error">{error}</Alert>
            <Button type="submit" disabled={sending} className="w-full">
              {sending ? 'Envoi…' : 'Envoyer ma demande'}
            </Button>
          </form>
        )}
        {!canAsk && <Alert type="error">{error}</Alert>}
      </div>
    </div>
  )
}

export default function DemandeAcces() {
  return (
    <RequireAuth>
      <DemandeContent />
    </RequireAuth>
  )
}
