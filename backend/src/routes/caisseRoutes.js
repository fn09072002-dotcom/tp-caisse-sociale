import { Router } from 'express';
import { autoriser } from '../middlewares/auth.js';

export function routesCaisse(service) {
  const routes = Router();
  const chemins = ['/cotisations', '/epargnes']; // /epargnes : nom utilisé par le Crash Test

  routes.get('/resume', (req, res) => res.json(service.resume(req.utilisatrice)));
  routes.get(chemins, (req, res) => res.json(service.cotisationsVisibles(req.utilisatrice)));
  routes.post(chemins, autoriser('TRESORIERE'), (req, res) => {
    res.status(201).json(service.enregistrer(req.body, req.utilisatrice));
  });
  routes.get('/audit', autoriser('TRESORIERE', 'PRESIDENTE'), (req, res) => res.json(service.audit()));
  return routes;
}
