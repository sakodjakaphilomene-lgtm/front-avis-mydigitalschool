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
  const tab = (active) =>
    `flex-1 rounded-lg px-3 py-2.5 text-center text-sm font-semibold transition ${
      active ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-white hover:text-slate-900'
    }`
  return (
    <FormCard
      title="Connexion"
      subtitle={
        equipe
          ? 'Réservé aux administrateurs de l\u2019école : relisez et validez les avis.'
          : 'Connectez-vous pour donner votre avis et suivre vos avis.'
      }
      footer={
        equipe ? (
          <>
            Vous faites partie de l&apos;équipe mais n&apos;avez pas encore d&apos;accès ?{' '}
            <Link href="/demande-acces" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Demander un accès
            </Link>
            <span className="mt-2 block text-xs text-slate-500">
              Créez d&apos;abord un compte, puis envoyez votre demande : un administrateur la vérifiera.
            </span>
          </>
        ) : (
          <>
            Pas encore de compte ?{' '}
            <Link href="/inscription" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Créer un compte étudiant
            </Link>
          </>
        )
      }
    >
      <div role="tablist" aria-label="Type de compte" className="mb-6 flex gap-1 rounded-xl bg-slate-100 p-1">
        <Link href="/connexion" role="tab" aria-selected={!equipe} className={tab(!equipe)} replace>
          Étudiant
        </Link>
        <Link href="/connexion?suite=/admin" role="tab" aria-selected={equipe} className={tab(equipe)} replace>
          Administrateur
        </Link>
      </div>
      <LoginForm key={equipe ? 'admin' : 'etudiant'} />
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
