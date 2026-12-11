# Avis MyDigitalSchool — front

Interface web de l'application d'avis MyDigitalSchool. Elle permet de créer un compte, de se connecter, de lire, déposer et modifier des avis. Elle utilise l'API du dépôt [api-avis-mydigitalschool](https://github.com/sakodjakaphilomene-lgtm/api-avis-mydigitalschool).

**Démo en ligne : [front-avis-mydigitalschool.vercel.app](https://front-avis-mydigitalschool.vercel.app)**

Projet réalisé par **DJAKA**, étudiante en BTS SIO option SLAM.

## Fonctionnalités
- Inscription et connexion
- Mot de passe oublié et réinitialisation par e-mail
- Liste des avis, fiche détaillée d'un avis
- Ajout et modification d'un avis
- Barre de navigation responsive

## Technologies
- [Next.js](https://nextjs.org) 16 (App Router) et React 19
- Tailwind CSS 4, Headless UI, Heroicons
- Déploiement sur Vercel

## Structure
```
app/         pages (connexion, inscription, avis, mot de passe)
components/  formulaire, barre de navigation
service/     appels à l'API
```

## Lancer le projet en local
```bash
npm install
# indiquer l'adresse de l'API dans un fichier .env.local :
# NEXT_PUBLIC_API_URL=http://localhost:3000
npm run dev
```

---

© 2026 DJAKA
