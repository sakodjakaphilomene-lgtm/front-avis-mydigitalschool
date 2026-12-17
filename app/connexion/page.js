'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { api } from '@/lib/api'
import { useAuth } from '@/components/auth-provider'
import FormCard from '@/components/form-card'
import Field from '@/components/field'
import Button from '@/components/button'
import Alert from '@/components/alert'

function LoginForm() {
  const router = useRouter()
  const params = useSearchParams()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  // Après la connexion, on revient sur la page demandée (seulement une page du site).
  const next = params.get('suite')
  const destination = next && next.startsWith('/') && !next.startsWith('//') ? next : null

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      const session = await api('/login', { method: 'POST', body: { email, password } })
      signIn(session)
      // Un administrateur arrive directement sur l'espace de modération.
      router.push(destination || (session.user?.role === 'ADMIN' ? '/admin' : '/'))
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field id="email" label="Adresse e-mail" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <div>
        <Field id="password" label="Mot de passe" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <Link href="/mot-de-passe/oublie" className="mt-2 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-500">
          Mot de passe oublié ?
        </Link>
      </div>
      <Alert type="error">{error}</Alert>
      <Button type="submit" disabled={sending} className="w-full">
        {sending ? 'Connexion…' : 'Se connecter'}
      </Button>
    </form>
  )
}

function ConnexionPage() {
  const params = useSearchParams()
  const equipe = params.get('suite') === '/admin'
  return (
    <FormCard
      title={equipe ? 'Espace équipe de l\u2019école' : 'Connexion'}
      subtitle={
        equipe
          ? 'Réservé aux administrateurs : connectez-vous pour relire et valider les avis.'
          : 'Connectez-vous pour donner votre avis.'
      }
      footer={
        equipe ? (
          <>
            Vous êtes étudiant ?{' '}
            <Link href="/connexion" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Connexion étudiant
            </Link>
          </>
        ) : (
          <>
            Pas encore de compte ?{' '}
            <Link href="/inscription" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Créer un compte
            </Link>
            <span className="mt-3 block">
              Vous faites partie de l&apos;équipe de l&apos;école ?{' '}
              <Link href="/connexion?suite=/admin" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Espace modération
              </Link>
            </span>
          </>
        )
      }
    >
      <LoginForm />
    </FormCard>
  )
}

export default function Connexion() {
  return (
    <Suspense>
      <ConnexionPage />
    </Suspense>
  )
}
