import { Router } from 'express';
import { identifier, autoriser } from '../middlewares/auth.js';
import { utilisatrices } from '../store/memoryStore.js';

export function creerRoutes(service) {
  const routes = Router();
  routes.use(identifier);

  routes.get('/membres', autoriser('TRESORIERE'), (req, res) => {
    res.json(utilisatrices.map((u) => u.nom));
  });

  routes.get('/resume', (req, res) => res.json(service.resume(req.utilisatrice)));

  routes.get('/cotisations', (req, res) => {
    res.json(service.cotisationsVisibles(req.utilisatrice));
  });

  routes.post('/cotisations', autoriser('TRESORIERE'), (req, res) => {
    res.status(201).json(service.enregistrer(req.body, req.utilisatrice));
  });

  routes.get('/audit', autoriser('TRESORIERE', 'PRESIDENTE'), (req, res) => {
    res.json(service.audit());
  });

  return routes;
}
