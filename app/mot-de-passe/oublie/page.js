'use client'

import { useState } from 'react'
import Link from 'next/link'
import { api } from '@/lib/api'
import FormCard from '@/components/form-card'
import Field from '@/components/field'
import Button from '@/components/button'
import Alert from '@/components/alert'

export default function MotDePasseOublie() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState({ type: 'info', text: '' })
  const [sending, setSending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    try {
      const data = await api('/forgot-password', { method: 'POST', body: { email } })
      setMessage({ type: 'success', text: data.message })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
    setSending(false)
  }

  return (
    <FormCard
      title="Mot de passe oublié"
      subtitle="Indiquez votre adresse : vous recevrez un lien pour choisir un nouveau mot de passe."
      footer={
        <Link href="/connexion" className="font-semibold text-indigo-600 hover:text-indigo-500">
          ← Retour à la connexion
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="email" label="Adresse e-mail" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Alert type={message.type}>{message.text}</Alert>
        <Button type="submit" disabled={sending} className="w-full">
          {sending ? 'Envoi…' : 'Recevoir le lien'}
        </Button>
      </form>
    </FormCard>
  )
}
