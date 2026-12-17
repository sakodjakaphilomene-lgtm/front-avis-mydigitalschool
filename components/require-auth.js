'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from './auth-provider'
import Loader from './loader'

// Protège une page : redirige vers la connexion si besoin, ou refuse l'accès aux non-admins.
export default function RequireAuth({ admin = false, children }) {
  const { user, ready, isAdmin } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (ready && !user) router.replace(`/connexion?suite=${encodeURIComponent(pathname)}`)
  }, [ready, user, router, pathname])

  if (!ready || !user) return <Loader />

  if (admin && !isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès réservé</h1>
        <p className="mt-2 text-slate-600">
          Cette page est réservée à l&apos;équipe de l&apos;école. Vous êtes connecté avec un compte étudiant :
          déconnectez-vous, puis reconnectez-vous avec un compte administrateur.
        </p>
        <Link href="/demande-acces" className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-500">
          Vous faites partie de l&apos;équipe ? Demander un accès
        </Link>
      </div>
    )
  }
  return children
}
