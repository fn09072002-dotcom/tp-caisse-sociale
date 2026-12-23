import { Router } from 'express';
import { publique } from '../services/membreService.js';

export function routesAuth({ authService, jetons, connexion }) {
  const routes = Router();
  routes.post('/login', async (req, res) => res.json(await authService.connecter(req.body)));
  routes.post('/logout', connexion, (req, res) => {
    jetons.revoquer(req.jeton.jti);
    res.status(204).end();
  });
  routes.get('/me', connexion, (req, res) => res.json(publique(req.utilisatrice)));
  return routes;
}
