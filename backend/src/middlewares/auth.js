import { utilisatrices } from '../store/memoryStore.js';

// Authentification SIMULÉE (démo) : le client dit qui il est avec l'en-tête X-Utilisateur.
// Le rôle est déduit côté serveur, jamais envoyé par le client.
export function identifier(req, res, next) {
  const utilisatrice = utilisatrices.find((u) => u.id === req.get('X-Utilisateur'));
  if (!utilisatrice) {
    return res.status(403).json({ erreur: 'Utilisatrice non identifiée.' });
  }
  req.utilisatrice = utilisatrice;
  next();
}

// RBAC
export const autoriser = (...roles) => (req, res, next) => {
  if (!roles.includes(req.utilisatrice.role)) {
    return res.status(403).json({ erreur: 'Action refusée pour votre rôle.' });
  }
  next();
};
