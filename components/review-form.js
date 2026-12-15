'use client'

import { useState } from 'react'
import StarInput from './star-input'
import Field from './field'
import Button from './button'
import Alert from './alert'
import { FORMATIONS } from '@/lib/api'

// Formulaire utilisé pour déposer un avis et pour le modifier.
export default function ReviewForm({ initial = {}, submitLabel, onSubmit }) {
  const [rating, setRating] = useState(initial.rating || 0)
  const [formation, setFormation] = useState(initial.formation || '')
  const [description, setDescription] = useState(initial.description || '')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!rating) return setError('Choisissez une note de 1 à 5 étoiles.')
    setSending(true)
    try {
      await onSubmit({ rating, formation, description })
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <StarInput value={rating} onChange={setRating} />

      <div>
        <label htmlFor="formation" className="block text-sm font-medium text-slate-700">
          Votre formation
        </label>
        <select
          id="formation"
          value={formation}
          onChange={(e) => setFormation(e.target.value)}
          className="mt-1.5 block w-full rounded-lg border-0 bg-white px-3 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600"
        >
          <option value="">Je préfère ne pas le dire</option>
          {FORMATIONS.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>

      <Field
        textarea
        id="description"
        label="Votre avis"
        rows={6}
        minLength={10}
        maxLength={1000}
        required
        placeholder="Qu'avez-vous pensé des cours, des formateurs, de l'ambiance, de l'alternance ?"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        hint={`${description.length} / 1000 caractères (10 minimum)`}
      />

      <Alert type="error">{error}</Alert>

      <Button type="submit" disabled={sending} className="w-full">
        {sending ? 'Envoi…' : submitLabel}
      </Button>
    </form>
  )
}
