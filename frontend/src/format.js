export const fcfa = (n) => `${n.toLocaleString('fr-FR')} FCFA`;
export const dateCourte = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
export const dateHeure = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
export const initiales = (nom) => nom.split(' ').map((m) => m[0]).join('');
export const somme = (lignes) => lignes.reduce((total, l) => total + l.montant, 0);
export const sansAccents = (texte) => texte.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
