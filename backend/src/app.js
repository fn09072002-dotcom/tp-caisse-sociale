import express from 'express';
import cors from 'cors';
import { creerStore } from './store/memoryStore.js';
import { creerCaisseService } from './services/caisseService.js';
import { creerMembreService } from './services/membreService.js';
import { creerAuthService } from './services/authService.js';
import { creerJetons } from './securite/jetons.js';
import { exigerConnexion } from './middlewares/auth.js';
import { routesAuth } from './routes/authRoutes.js';
import { routesCaisse } from './routes/caisseRoutes.js';
import { routesMembres } from './routes/membreRoutes.js';
import { chargerDonneesDemo } from './donneesDemo.js';

export async function creerApp({ secret = process.env.JWT_SECRET, motDePasseDemo = process.env.DEMO_PASSWORD } = {}) {
  const jetons = creerJetons(secret);
  const store = creerStore();
  const caisseService = creerCaisseService(store);
  const membreService = creerMembreService(store);
  const authService = await creerAuthService(store, jetons);
  await chargerDonneesDemo(store, membreService, caisseService, motDePasseDemo);

  const connexion = exigerConnexion(store, jetons);
  const app = express();
  app.use(cors({ origin: 'http://localhost:5173' }));
  app.use(express.json());
  app.use('/api/auth', routesAuth({ authService, jetons, connexion }));
  app.use('/api/membres', connexion, routesMembres(membreService));
  app.use('/api', connexion, routesCaisse(caisseService));

  app.use((err, req, res, next) => {
    const statut = err.statut ?? err.status ?? 500;
    if (statut === 500) console.error(err);
    const message = err.type === 'entity.parse.failed' ? 'JSON invalide.'
      : statut === 500 ? 'Erreur interne.' : err.message;
    res.status(statut).json({ erreur: message });
  });

  return app;
}
