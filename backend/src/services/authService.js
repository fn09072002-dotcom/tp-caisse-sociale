import { randomBytes } from 'node:crypto';
import { ErreurMetier } from '../erreurs.js';
import { hacher, verifier } from '../securite/motDePasse.js';
import { normaliserIdentifiant, publique } from './membreService.js';

export async function creerAuthService(store, jetons) {
  // Empreinte factice : le temps de réponse ne révèle pas si le compte existe.
  const factice = await hacher(randomBytes(16).toString('hex'));

  return {
    async connecter(corps) {
      const identifiant = normaliserIdentifiant(corps?.identifiant);
      const motDePasse = typeof corps?.motDePasse === 'string' ? corps.motDePasse : '';
      const membre = store.trouverMembre((m) => m.identifiant === identifiant);
      const correct = await verifier(motDePasse, membre?.passwordHash ?? factice);
      if (!membre || !correct || !membre.active) {
        throw new ErreurMetier(401, 'Identifiant ou mot de passe incorrect.');
      }
      return { token: jetons.signer(membre.id), utilisateur: publique(membre) };
    },
  };
}
