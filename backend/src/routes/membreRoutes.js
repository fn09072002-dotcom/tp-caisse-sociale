import { Router } from 'express';
import { autoriser } from '../middlewares/auth.js';

export function routesMembres(service) {
  const routes = Router();
  routes.use(autoriser('TRESORIERE', 'PRESIDENTE'));
  routes.get('/', (req, res) => res.json(service.lister()));
  routes.post('/', async (req, res) => res.status(201).json(await service.creer(req.body)));
  routes.patch('/:id/statut', (req, res) => {
    res.json(service.changerStatut(req.params.id, req.body?.active, req.utilisatrice));
  });
  routes.delete('/:id', (req, res) => {
    res.set('Allow', 'PATCH').status(405).json({ erreur: 'Suppression interdite : désactivez la membre.' });
  });
  return routes;
}
