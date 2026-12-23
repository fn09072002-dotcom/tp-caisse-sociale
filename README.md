# TP 2 — Caisse Sociale « Femmes Espoir » (Sprint 2)

React (Vite) + Node.js (Express) + store mémoire. Énoncés : `docs/`.

## Lancer (Node.js 20.19+ ou 22.12+)

```bash
cd backend && npm install && npm run init-env   # une seule fois : crée les fichiers .env
npm start                                       # http://localhost:3001
cd ../frontend && npm install && npm run dev    # http://localhost:5173 (autre terminal)
```

Tests : `cd backend && npm test`

`init-env` génère `JWT_SECRET` et le mot de passe de démo. Les fichiers `.env` ne sont jamais commités.
Comptes de démo : `mariama@`, `aminata@`, `awa@`, `fatou@` + `femmes-espoir.sn`.
`VITE_DEMO_PASSWORD` est visible dans le navigateur : à retirer hors démo de cours.

## Règles ajoutées

- RM-06 : forfait 100 (présente) ou 300 FCFA (absente), calculé par le serveur, séparé de l'épargne.
- RM-07 : création, activation et désactivation des membres ; `DELETE` → 405.
- RM-08 : `scrypt` + sel, JWT HS256 (2 h), 401 distinct de 403.

## API (en-tête `Authorization: Bearer <jeton>`)

| Route | Accès |
|-------|-------|
| POST `/api/auth/login` | public |
| POST `/api/auth/logout`, GET `/api/auth/me` | connectée |
| GET `/api/resume`, GET `/api/cotisations` (ou `/api/epargnes`) | connectée (une MEMBRE ne voit que les siennes) |
| POST `/api/cotisations` | TRESORIERE |
| GET `/api/audit` | TRESORIERE, PRESIDENTE |
| GET, POST `/api/membres`, PATCH `/api/membres/:id/statut` | TRESORIERE, PRESIDENTE |
| DELETE `/api/membres/:id` | toujours refusé (405) |

## Limites connues

Données et jetons révoqués en mémoire (perdus au redémarrage), pas de limite sur les tentatives de connexion.
