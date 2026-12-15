// Mise en page commune des formulaires (connexion, inscription, mot de passe...).
export default function FormCard({ title, subtitle, children, footer }) {
  return (
    <div className="mx-auto w-full max-w-md px-6 py-12 sm:py-16">
      <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
      {subtitle && <p className="mt-2 text-center text-sm text-slate-600">{subtitle}</p>}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">{children}</div>
      {footer && <div className="mt-6 text-center text-sm text-slate-600">{footer}</div>}
    </div>
  )
}
