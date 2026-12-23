import { utilisatrices } from '../store/memoryStore.js';

export const MONTANT_MAX = 5_000_000;

export class ErreurMetier extends Error {
  constructor(statut, message) {
    super(message);
    this.statut = statut;
  }
}

export function creerCaisseService(store) {
  const somme = (liste) => liste.reduce((total, c) => total + c.montant, 0);

  // ABAC : une MEMBRE ne voit que les lignes dont elle est propriétaire.
  const cotisationsVisibles = (utilisatrice) => {
    const toutes = store.listerCotisations();
    return utilisatrice.role === 'MEMBRE'
      ? toutes.filter((c) => c.membre === utilisatrice.nom)
      : toutes;
  };

  return {
    cotisationsVisibles,

    resume(utilisatrice) {
      const toutes = store.listerCotisations();
      const visibles = cotisationsVisibles(utilisatrice);
      return {
        soldeGlobal: somme(toutes),
        nombreCotisations: visibles.length,
        membresActives: new Set(toutes.map((c) => c.membre)).size,
        ...(utilisatrice.role === 'MEMBRE' && { soldePersonnel: somme(visibles) }),
      };
    },

    audit: () => store.listerAudit(),

    membres() {
      const toutes = store.listerCotisations();
      return utilisatrices.map(({ nom, role }) => {
        const siennes = toutes.filter((c) => c.membre === nom);
        return {
          nom,
          role,
          solde: somme(siennes),
          nombreCotisations: siennes.length,
          derniereCotisation: siennes.at(-1)?.date ?? null,
        };
      });
    },

    enregistrer(corps, auteur, date) {
      const { membre, montant, referenceRecu, libelle } = corps ?? {};

      // RM-01
      if (!Number.isInteger(montant) || montant <= 0 || montant > MONTANT_MAX) {
        throw new ErreurMetier(400, 'Montant invalide : entier entre 1 et 5 000 000 FCFA.');
      }
      if (!utilisatrices.some((u) => u.nom === membre)) {
        throw new ErreurMetier(400, 'Membre obligatoire et connue du groupement.');
      }
      if (typeof referenceRecu !== 'string' || !referenceRecu.trim()) {
        throw new ErreurMetier(400, 'La référence de reçu est obligatoire.');
      }

      // RM-03 : la référence est normalisée pour que "rec-1" et "REC-1 " soient un doublon.
      // Vérification et écriture sont synchrones : aucune autre requête ne s'intercale.
      const reference = referenceRecu.trim().toUpperCase();
      if (store.referenceExiste(reference)) {
        throw new ErreurMetier(409, `La référence ${reference} est déjà enregistrée.`);
      }

      return store.ajouter({
        membre,
        montant,
        referenceRecu: reference,
        libelle: (typeof libelle === 'string' && libelle.trim()) || 'Épargne régulière',
      }, auteur, date);
    },
  };
}
