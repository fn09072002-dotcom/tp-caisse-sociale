// Store mémoire. Seul ce fichier changera lors du passage à PostgreSQL
// (avec une contrainte UNIQUE(reference_recu)).

export const utilisatrices = Object.freeze([
  { id: 'mariama', nom: 'Mariama Sow', role: 'TRESORIERE' },
  { id: 'aminata', nom: 'Aminata Fall', role: 'PRESIDENTE' },
  { id: 'awa', nom: 'Awa Diallo', role: 'MEMBRE' },
  { id: 'fatou', nom: 'Fatou Ndiaye', role: 'MEMBRE' },
].map(Object.freeze));

export function creerStore() {
  const cotisations = [];
  const audit = [];

  return {
    listerCotisations: () => [...cotisations],
    listerAudit: () => [...audit],
    referenceExiste: (ref) => cotisations.some((c) => c.referenceRecu === ref),

    // La cotisation et sa trace d'audit sont toujours écrites ensemble.
    // Les objets sont gelés : ni modifiables ni supprimables via le store.
    // `date` ne sert qu'aux données d'exemple : l'API ne permet pas de la choisir.
    ajouter(donnees, auteur, date = new Date().toISOString()) {
      const cotisation = Object.freeze({
        id: cotisations.length + 1,
        ...donnees,
        date,
      });
      cotisations.push(cotisation);
      audit.push(Object.freeze({
        id: audit.length + 1,
        date,
        auteur: auteur.nom,
        role: auteur.role,
        action: 'ENREGISTREMENT_COTISATION',
        membre: cotisation.membre,
        montant: cotisation.montant,
        referenceRecu: cotisation.referenceRecu,
      }));
      return cotisation;
    },
  };
}
