import { ErreurMetier } from '../erreurs.js';

export const MONTANT_MAX = 5_000_000;
export const FORFAITS = Object.freeze({ PRESENT: 100, ABSENT: 300 }); // RM-06

const somme = (liste, champ = 'montant') => liste.reduce((total, l) => total + l[champ], 0);

export function creerCaisseService(store) {
  // ABAC : une MEMBRE ne voit que les lignes dont elle est propriétaire.
  const cotisationsVisibles = (utilisatrice) => {
    const toutes = store.listerCotisations();
    return utilisatrice.role === 'MEMBRE'
      ? toutes.filter((c) => c.membre === utilisatrice.nom)
      : toutes;
  };

  return {
    cotisationsVisibles,
    audit: () => store.listerAudit(),

    resume(utilisatrice) {
      const toutes = store.listerCotisations();
      const visibles = cotisationsVisibles(utilisatrice);
      const commun = {
        soldeGlobal: somme(toutes), // épargne seule : les forfaits sont comptés à part
        nombreCotisations: visibles.length,
        membresActives: store.listerMembres().filter((m) => m.active).length,
      };
      return utilisatrice.role === 'MEMBRE'
        ? { ...commun, soldePersonnel: somme(visibles), forfaitsPersonnels: somme(visibles, 'forfaitPresence') }
        : { ...commun, cumulForfaits: somme(toutes, 'forfaitPresence') };
    },

    enregistrer(corps, auteur, date) {
      // Seuls ces champs sont lus : un forfait ou un total envoyé par le client est ignoré.
      const { membre, montant, referenceRecu, libelle, statutPresence } = corps ?? {};

      if (!Number.isInteger(montant) || montant <= 0 || montant > MONTANT_MAX) {
        throw new ErreurMetier(400, 'Montant invalide : entier entre 1 et 5 000 000 FCFA.');
      }
      const cible = store.trouverMembre((m) => m.nom === membre);
      if (!cible) throw new ErreurMetier(400, 'Membre obligatoire et connue du groupement.');
      if (!cible.active) throw new ErreurMetier(400, 'Cette membre est désactivée.');
      if (typeof referenceRecu !== 'string' || !referenceRecu.trim()) {
        throw new ErreurMetier(400, 'La référence de reçu est obligatoire.');
      }
      if (!Object.hasOwn(FORFAITS, statutPresence)) {
        throw new ErreurMetier(400, 'Statut de présence obligatoire : PRESENT ou ABSENT.');
      }

      const reference = referenceRecu.trim().toUpperCase();
      if (store.referenceExiste(reference)) {
        throw new ErreurMetier(409, `La référence ${reference} est déjà enregistrée.`);
      }

      const forfaitPresence = FORFAITS[statutPresence];
      return store.ajouter({
        membre: cible.nom,
        montant,
        statutPresence,
        forfaitPresence,
        totalEncaisse: montant + forfaitPresence,
        referenceRecu: reference,
        libelle: (typeof libelle === 'string' && libelle.trim()) || 'Épargne régulière',
      }, auteur, date);
    },
  };
}
