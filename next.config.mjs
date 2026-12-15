/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  // Les anciennes adresses du site renvoient vers les nouvelles.
  async redirects() {
    return [
      { source: '/avis', destination: '/', permanent: true },
      { source: '/register', destination: '/inscription', permanent: true },
      { source: '/avis/ajouter-avis', destination: '/avis/nouveau', permanent: true },
      { source: '/password-forgot', destination: '/mot-de-passe/oublie', permanent: true },
      { source: '/password-reset', destination: '/mot-de-passe/reinitialiser', permanent: true },
    ]
  },
}

export default nextConfig
