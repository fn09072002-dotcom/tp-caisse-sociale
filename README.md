# TP 1 — Caisse Sociale « Femmes Espoir » (Sprint 1 / MVP)

React (Vite) + Node.js (Express) + store mémoire. Énoncé : `docs/enonce-partie-1.pdf`.

## Lancer (Node.js 20.19+ ou 22.12+), dans deux terminaux

```bash
cd backend && npm install && npm start      # http://localhost:3001
cd frontend && npm install && npm run dev   # http://localhost:5173
```

Tests : `cd backend && npm test`

Les données sont en mémoire : elles repartent des 3 exemples à chaque redémarrage du backend.

## API (en-tête `X-Utilisateur` : mariama, aminata, awa, fatou)

| Route | Accès |
|-------|-------|
| GET `/api/resume` | tous |
| GET `/api/cotisations` | tous (une MEMBRE ne voit que les siennes) |
| POST `/api/cotisations` | TRESORIERE |
| GET `/api/membres` | TRESORIERE |
| GET `/api/audit` | TRESORIERE, PRESIDENTE |

L'authentification est **simulée** : n'importe qui peut envoyer n'importe quel en-tête.
À remplacer par une vraie authentification avant toute mise en production.

## Démonstration (2 minutes)

1. Mariama Sow : enregistrer une cotisation pour Awa Diallo, puis renvoyer la même référence (409).
2. Awa Diallo : montrer son solde personnel.
3. Aminata Fall : montrer le solde global et le journal d'audit.
