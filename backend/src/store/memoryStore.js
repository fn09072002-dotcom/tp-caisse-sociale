// Store mémoire. Seul ce fichier changera lors du passage à PostgreSQL
// (UNIQUE(reference_recu), UNIQUE(lower(nom)), UNIQUE(identifiant)).
export function creerStore() {
  const membres = [];
  const cotisations = [];
  const audit = [];

  return {
    listerMembres: () => [...membres],
    trouverMembre: (critere) => membres.find(critere),
    ajouterMembre(donnees) {
      const membre = { ...donnees, id: String(membres.length + 1), active: true };
      membres.push(membre);
      return membre;
    },
    changerStatut(id, active) {
      const membre = membres.find((m) => m.id === id);
      membre.active = active;
      return membre;
    },
    // Pas de suppression de membre : l'historique financier doit rester intègre.

    listerCotisations: () => [...cotisations],
    listerAudit: () => [...audit],
    referenceExiste: (ref) => cotisations.some((c) => c.referenceRecu === ref),

    // La cotisation et sa trace d'audit sont écrites ensemble, puis gelées.
    // `date` ne sert qu'aux données d'exemple : l'API ne permet pas de la choisir.
    ajouter(donnees, auteur, date = new Date().toISOString()) {
      const cotisation = Object.freeze({ id: cotisations.length + 1, ...donnees, date });
      cotisations.push(cotisation);
      const { id, libelle, ...trace } = cotisation;
      audit.push(Object.freeze({
        id: audit.length + 1,
        auteur: auteur.nom,
        role: auteur.role,
        action: 'ENREGISTREMENT_COTISATION',
        ...trace,
      }));
      return cotisation;
    },
  };
}
