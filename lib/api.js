// Toutes les requêtes vers l'API passent par ici.
// Le jeton de connexion est ajouté automatiquement quand la personne est connectée.

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/$/, '')

export const TOKEN_KEY = 'avis-mds-token'

export async function api(path, { method = 'GET', body } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  const token = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Le serveur ne répond pas. Vérifiez votre connexion et réessayez.')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(data.error || 'Une erreur est survenue.')
    error.status = response.status
    throw error
  }
  return data
}

// Formations proposées dans le formulaire d'avis.
export const FORMATIONS = [
  'BTS SIO',
  'Bachelor Développeur Web',
  'Bachelor Marketing Digital',
  'Bachelor Design',
  'Mastère Data & IA',
  'Mastère Chef de projet digital',
  'Autre',
]

export const formatDate = (value) =>
  new Date(value).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
