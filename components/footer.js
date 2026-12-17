export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row sm:justify-between">
        <p>© 2026 DJAKA — projet réalisé en BTS SIO option SLAM.</p>
        <p>
          <a className="font-medium text-slate-700 hover:text-indigo-600" href="/connexion?suite=/admin">
            Espace équipe de l&apos;école
          </a>{' '}
          · Code source :{' '}
          <a className="font-medium text-slate-700 hover:text-indigo-600" href="https://github.com/sakodjakaphilomene-lgtm/front-avis-mydigitalschool">
            front
          </a>{' '}
          ·{' '}
          <a className="font-medium text-slate-700 hover:text-indigo-600" href="https://github.com/sakodjakaphilomene-lgtm/api-avis-mydigitalschool">
            API
          </a>
        </p>
      </div>
    </footer>
  )
}
