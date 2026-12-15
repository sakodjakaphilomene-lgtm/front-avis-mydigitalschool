'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { useAuth } from '@/components/auth-provider'
import FormCard from '@/components/form-card'
import Field from '@/components/field'
import Button from '@/components/button'
import Alert from '@/components/alert'

export default function Inscription() {
  const router = useRouter()
  const { signIn } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Les deux mots de passe ne sont pas identiques.')
    setSending(true)
    try {
      const { name, email, password } = form
      signIn(await api('/register', { method: 'POST', body: { name, email, password } }))
      router.push('/avis/nouveau')
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <FormCard
      title="Créer un compte"
      subtitle="Un compte permet de déposer et de modifier vos avis."
      footer={
        <>
          Déjà un compte ?{' '}
          <Link href="/connexion" className="font-semibold text-indigo-600 hover:text-indigo-500">
            Se connecter
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="name" label="Prénom ou pseudo (affiché sur vos avis)" autoComplete="given-name" maxLength={60} required value={form.name} onChange={update('name')} />
        <Field id="email" label="Adresse e-mail" type="email" autoComplete="email" required value={form.email} onChange={update('email')} />
        <Field
          id="password"
          label="Mot de passe"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          hint="8 caractères minimum, avec au moins une lettre et un chiffre."
          value={form.password}
          onChange={update('password')}
        />
        <Field id="confirm" label="Confirmer le mot de passe" type="password" autoComplete="new-password" required value={form.confirm} onChange={update('confirm')} />
        <Alert type="error">{error}</Alert>
        <Button type="submit" disabled={sending} className="w-full">
          {sending ? 'Création…' : 'Créer mon compte'}
        </Button>
      </form>
    </FormCard>
  )
}
