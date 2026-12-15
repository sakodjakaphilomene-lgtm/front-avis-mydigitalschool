# Avis MyDigitalSchool — front

Site web où les étudiants de MyDigitalSchool lisent et partagent des avis sur leur formation. Chaque avis est relu par un modérateur avant d'être publié.

L'API utilisée est dans le dépôt [api-avis-mydigitalschool](https://github.com/sakodjakaphilomene-lgtm/api-avis-mydigitalschool).

**Démo en ligne : [front-avis-mydigitalschool.vercel.app](https://front-avis-mydigitalschool.vercel.app)**

Projet réalisé par **DJAKA**, étudiante en BTS SIO option SLAM.

![Page d'accueil](docs/accueil.png)

## Fonctionnalités
- Accueil : note moyenne, répartition des notes, avis publiés avec filtre par formation et tri
- Création de compte et connexion (jeton JWT gardé dans le navigateur, vérifié à chaque visite)
- Dépôt d'un avis avec une note en étoiles et la formation suivie
- Espace « Mes avis » : voir le statut (publié ou en attente), modifier, supprimer
- Espace « Modération » réservé aux administrateurs : publier, retirer, modifier ou supprimer un avis
- Mot de passe oublié : lien reçu par e-mail, valable 30 minutes et utilisable une seule fois
- Pages protégées : redirection vers la connexion, puis retour à la page demandée
- Site responsive (menu mobile) et accessible (libellés, navigation au clavier)

| Donner un avis | Modération |
|---|---|
| ![Formulaire d'avis](docs/donner-un-avis.png) | ![Espace de modération](docs/moderation.png) |

## Technologies
- [Next.js](https://nextjs.org) 16 (App Router) et React 19
- Tailwind CSS 4, Headless UI, Heroicons
- Déploiement sur Vercel

## Structure
```
app/              pages du site
  page.js           accueil et liste des avis
  avis/             détail d'un avis, dépôt d'un avis
  mes-avis/         avis de la personne connectée
  admin/            modération
  connexion/, inscription/, mot-de-passe/
components/       éléments réutilisables (navigation, carte d'avis, formulaire, étoiles...)
lib/api.js        appels à l'API (ajoute le jeton de connexion)
```

## Lancer le projet en local
```bash
npm install
cp .env.example .env.local   # adresse de l'API
npm run dev                  # http://localhost:3000
```

Comptes de démonstration créés par `npm run seed` côté API : un administrateur et un étudiant (voir le README de l'API).

---

© 2026 DJAKA
