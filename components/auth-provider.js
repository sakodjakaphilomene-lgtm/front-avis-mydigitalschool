'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api, TOKEN_KEY } from '@/lib/api'

const AuthContext = createContext(null)

// Garde en mémoire la personne connectée pour toute l'application.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  // Au chargement : si un jeton est enregistré, on vérifie auprès de l'API qu'il est encore valable.
  useEffect(() => {
    const check = localStorage.getItem(TOKEN_KEY)
      ? api('/me')
          .then(setUser)
          .catch(() => localStorage.removeItem(TOKEN_KEY))
      : Promise.resolve()
    check.finally(() => setReady(true))
  }, [])

  const signIn = useCallback(({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token)
    setUser(user)
  }, [])

  const signOut = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, ready, signIn, signOut, isAdmin: user?.role === 'ADMIN' }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
