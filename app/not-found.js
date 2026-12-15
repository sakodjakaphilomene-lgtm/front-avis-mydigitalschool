import Button from '@/components/button'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-sm font-semibold text-indigo-600">Erreur 404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Page introuvable</h1>
      <p className="mt-3 text-slate-600">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Button href="/" className="mt-8">
        Retour à l&apos;accueil
      </Button>
    </div>
  )
}
