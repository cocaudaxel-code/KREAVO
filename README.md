# Kreavo°

La place de marché du contenu local — connecte les créateurs visuels (vidéastes, photographes, UGC, drone) et les commerçants locaux. Lancement à Nantes.

## Stack
- Frontend : React (Create React App)
- Base de données / Auth : Supabase
- Hébergement : Vercel
- Emails : EmailJS
- Cartes : Leaflet + CartoDB
- À venir : Stripe (paiement sécurisé avec fonds bloqués)

## Lancer le projet en local
```bash
npm install      # installe les dépendances (une fois, et après chaque clone)
npm start        # démarre l'app sur http://localhost:3000
npm run build    # génère la version de production dans /build
```

## Travailler sur un autre PC
```bash
git clone <url-de-ton-repo-github>
cd kairo
npm install
npm start
```

## Structure
- src/App.jsx — routage des pages
- src/pages/ — les pages (Hero, Créateurs, Commerçants, Messages, Devis/Factures...)
- src/components/ — Navbar, Footer, éléments partagés
- src/data/ — données (créateurs, villes, profils)
- src/lib/supabase.js — connexion et fonctions Supabase
- public/ — images et index.html

## Sécurité — important
- La clé Supabase dans le code est la clé anon (publique) : c'est normal, elle est faite pour être exposée côté client.
- Ne JAMAIS committer de clé secrète (ex. clé secrète Stripe). Elles doivent vivre dans des variables d'environnement côté serveur (Vercel Functions / Supabase Edge Functions).

## Charte
Fond blanc/gris clair, accent bleu électrique #2563EB, texte quasi-noir. Axé sur la confiance et la sécurité des transactions.
