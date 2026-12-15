import { Geist } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/auth-provider'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

export const metadata = {
  title: {
    default: 'Avis MDS — les avis des étudiants MyDigitalSchool',
    template: '%s · Avis MDS',
  },
  description: 'Lisez et partagez des avis sur les formations MyDigitalSchool. Chaque avis est vérifié avant publication.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
