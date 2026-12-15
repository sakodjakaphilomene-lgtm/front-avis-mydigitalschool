'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { api } from '@/lib/api'
import FormCard from '@/components/form-card'
import Field from '@/components/field'
import Button from '@/components/button'
import Alert from '@/components/alert'

function ResetForm() {
  const token = useSearchParams().get('token') || ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [message, setMessage] = useState({ type: 'info', text: '' })
  const [done, setDone] = useState(false)
  const [sending, setSending] = useState(false)

  if (!token) {
    return (
      <Alert type="error">
        Ce lien est incomplet. Faites une nouvelle demande depuis la page « Mot de passe oublié ».
      </Alert>
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (password !== confirm) return setMessage({ type: 'error', text: 'Les deux mots de passe ne sont pas identiques.' })
    setSending(true)
    try {
      const data = await api('/reset-password', { method: 'POST', body: { token, newPassword: password } })
      setMessage({ type: 'success', text: data.message })
      setDone(true)
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
    setSending(false)
  }

  if (done) {
    return (
      <div className="space-y-5">
        <Alert type="success">{message.text}</Alert>
        <Button href="/connexion" className="w-full">
          Se connecter
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field
        id="password"
        label="Nouveau mot de passe"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
        hint="8 caractères minimum, avec au moins une lettre et un chiffre."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Field id="confirm" label="Confirmer" type="password" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      <Alert type={message.type}>{message.text}</Alert>
      <Button type="submit" disabled={sending} className="w-full">
        {sending ? 'Enregistrement…' : 'Changer mon mot de passe'}
      </Button>
    </form>
  )
}

export default function Reinitialiser() {
  return (
    <FormCard
      title="Nouveau mot de passe"
      footer={
        <Link href="/mot-de-passe/oublie" className="font-semibold text-indigo-600 hover:text-indigo-500">
          Demander un nouveau lien
        </Link>
      }
    >
      <Suspense>
        <ResetForm />
      </Suspense>
    </FormCard>
  )
}
