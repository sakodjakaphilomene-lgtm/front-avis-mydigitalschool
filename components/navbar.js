'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { useAuth } from './auth-provider'
import Logo from './logo'
import Button from './button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, isAdmin, signOut } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  // Les liens changent selon que la personne est connectée et selon son rôle.
  const links = [
    { href: '/', label: 'Les avis' },
    { href: '/avis/nouveau', label: 'Donner mon avis' },
    ...(user ? [{ href: '/mes-avis', label: 'Mes avis' }] : []),
    ...(isAdmin ? [{ href: '/admin', label: 'Modération' }] : []),
  ]

  const logout = () => {
    signOut()
    setOpen(false)
    router.push('/')
  }

  const linkClass = (href) =>
    `text-sm font-semibold ${pathname === href ? 'text-indigo-600' : 'text-slate-700 hover:text-slate-900'}`

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Navigation principale" className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={pathname === l.href ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-slate-600">Bonjour {user.name}</span>
              <Button variant="secondary" onClick={logout}>
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Link href="/connexion" className="text-sm font-semibold text-slate-700 hover:text-slate-900">
                Connexion
              </Link>
              <Button href="/inscription">Créer un compte</Button>
            </>
          )}
        </div>

        <button type="button" onClick={() => setOpen(true)} className="-m-2 rounded-md p-2 text-slate-700 md:hidden">
          <span className="sr-only">Ouvrir le menu</span>
          <Bars3Icon aria-hidden="true" className="size-6" />
        </button>
      </nav>

      <Dialog open={open} onClose={setOpen} className="md:hidden">
        <div className="fixed inset-0 z-40 bg-slate-900/20" aria-hidden="true" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full max-w-xs overflow-y-auto bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} className="-m-2 rounded-md p-2 text-slate-700">
              <span className="sr-only">Fermer le menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-8 flex flex-col gap-5">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
            <hr className="border-slate-200" />
            {user ? (
              <>
                <p className="text-sm text-slate-600">Connecté(e) : {user.name}</p>
                <Button variant="secondary" onClick={logout}>
                  Déconnexion
                </Button>
              </>
            ) : (
              <>
                <Link href="/connexion" onClick={() => setOpen(false)} className={linkClass('/connexion')}>
                  Connexion
                </Link>
                <Button href="/inscription" onClick={() => setOpen(false)}>
                  Créer un compte
                </Button>
              </>
            )}
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
