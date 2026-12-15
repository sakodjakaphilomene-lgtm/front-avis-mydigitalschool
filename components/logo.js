import Link from 'next/link'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
      <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-sm text-white">
        ★
      </span>
      <span>
        Avis <span className="text-indigo-600">MDS</span>
      </span>
    </Link>
  )
}
