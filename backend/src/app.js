import express from 'express';
import cors from 'cors';
import { creerStore, utilisatrices } from './store/memoryStore.js';
import { creerCaisseService } from './services/caisseService.js';
import { creerRoutes } from './routes/caisseRoutes.js';

const exemples = [
  { membre: 'Awa Diallo', montant: 15000, referenceRecu: 'REC-2026-001', date: '2026-10-05T10:00:00.000Z' },
  { membre: 'Fatou Ndiaye', montant: 20000, referenceRecu: 'REC-2026-002', date: '2026-11-07T11:30:00.000Z' },
  { membre: 'Aminata Fall', montant: 10000, referenceRecu: 'REC-2026-003', date: '2026-12-04T09:15:00.000Z' },
];

export function creerApp() {
  const service = creerCaisseService(creerStore());
  const tresoriere = utilisatrices.find((u) => u.role === 'TRESORIERE');
  exemples.forEach(({ date, ...c }) => service.enregistrer(c, tresoriere, date));

  const app = express();
  app.use(cors({ origin: 'http://localhost:5173' }));
  app.use(express.json());
  app.use('/api', creerRoutes(service));

  app.use((err, req, res, next) => {
    const statut = err.statut ?? err.status ?? 500;
    if (statut === 500) console.error(err);
    const message = err.type === 'entity.parse.failed' ? 'JSON invalide.'
      : statut === 500 ? 'Erreur interne.' : err.message;
    res.status(statut).json({ erreur: message });
  });

  return app;
}
