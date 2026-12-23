const comptes = [
  { nom: 'Mariama Sow', identifiant: 'mariama@femmes-espoir.sn', role: 'TRESORIERE' },
  { nom: 'Aminata Fall', identifiant: 'aminata@femmes-espoir.sn', role: 'PRESIDENTE' },
  { nom: 'Awa Diallo', identifiant: 'awa@femmes-espoir.sn', role: 'MEMBRE' },
  { nom: 'Fatou Ndiaye', identifiant: 'fatou@femmes-espoir.sn', role: 'MEMBRE' },
];

const cotisations = [
  { membre: 'Awa Diallo', montant: 15000, statutPresence: 'PRESENT', referenceRecu: 'REC-2026-001', date: '2026-10-05T10:00:00.000Z' },
  { membre: 'Fatou Ndiaye', montant: 20000, statutPresence: 'ABSENT', referenceRecu: 'REC-2026-002', date: '2026-11-07T11:30:00.000Z' },
  { membre: 'Aminata Fall', montant: 10000, statutPresence: 'PRESENT', referenceRecu: 'REC-2026-003', date: '2026-12-04T09:15:00.000Z' },
];

export async function chargerDonneesDemo(store, membreService, caisseService, motDePasse) {
  if (!motDePasse) throw new Error('DEMO_PASSWORD manquant. Lancez : npm run init-env');
  for (const compte of comptes) await membreService.creer({ ...compte, motDePasse });
  const tresoriere = store.trouverMembre((m) => m.role === 'TRESORIERE');
  cotisations.forEach(({ date, ...c }) => caisseService.enregistrer(c, tresoriere, date));
}
