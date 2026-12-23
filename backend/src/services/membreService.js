import { ErreurMetier } from '../erreurs.js';
import { hacher } from '../securite/motDePasse.js';

export const ROLES = ['MEMBRE', 'TRESORIERE', 'PRESIDENTE'];

const nettoyer = (texte) => (typeof texte === 'string' ? texte.normalize('NFC').trim().replace(/\s+/g, ' ') : '');
export const normaliserIdentifiant = (texte) => {
  const valeur = nettoyer(texte).toLowerCase();
  return valeur.includes('@') ? valeur : valeur.replace(/[ .-]/g, '');
};
const identifiantValide = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\+?\d{9,15}$/.test(v);

// Liste blanche : le hachage du mot de passe ne sort jamais du serveur.
export const publique = ({ id, nom, identifiant, role, active }) => ({ id, nom, identifiant, role, active });

export function creerMembreService(store) {
  function verifierUnicite(nom, identifiant) {
    if (store.trouverMembre((m) => m.nom.toLowerCase() === nom.toLowerCase())) {
      throw new ErreurMetier(409, 'Une membre porte déjà ce nom.');
    }
    if (store.trouverMembre((m) => m.identifiant === identifiant)) {
      throw new ErreurMetier(409, 'Cet identifiant est déjà utilisé.');
    }
  }

  return {
    async creer(corps) {
      const nom = nettoyer(corps?.nom);
      const identifiant = normaliserIdentifiant(corps?.identifiant);
      const { role, motDePasse } = corps ?? {};
      if (!nom) throw new ErreurMetier(400, 'Le nom complet est obligatoire.');
      if (!identifiantValide(identifiant)) throw new ErreurMetier(400, 'Identifiant invalide : e-mail ou téléphone.');
      if (!ROLES.includes(role)) throw new ErreurMetier(400, 'Rôle invalide.');
      if (typeof motDePasse !== 'string' || motDePasse.length < 8) {
        throw new ErreurMetier(400, 'Mot de passe initial : 8 caractères minimum.');
      }
      const passwordHash = await hacher(motDePasse);
      // Vérifié après le hachage, juste avant l'écriture : deux requêtes simultanées ne passent pas.
      verifierUnicite(nom, identifiant);
      return publique(store.ajouterMembre({ nom, identifiant, role, passwordHash }));
    },

    lister() {
      const cotisations = store.listerCotisations();
      return store.listerMembres().map((membre) => {
        const siennes = cotisations.filter((c) => c.membre === membre.nom);
        return {
          ...publique(membre),
          solde: siennes.reduce((t, c) => t + c.montant, 0),
          nombreCotisations: siennes.length,
          derniereCotisation: siennes.at(-1)?.date ?? null,
        };
      });
    },

    changerStatut(id, active, auteur) {
      if (typeof active !== 'boolean') throw new ErreurMetier(400, '`active` doit valoir true ou false.');
      if (!store.trouverMembre((m) => m.id === id)) throw new ErreurMetier(404, 'Membre introuvable.');
      if (id === auteur.id && !active) throw new ErreurMetier(400, 'Vous ne pouvez pas désactiver votre propre compte.');
      return publique(store.changerStatut(id, active));
    },
  };
}
