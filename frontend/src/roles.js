// Affichage seulement : les autorisations sont appliquées par le backend.
import { History, LayoutDashboard, PiggyBank, Settings, ShieldCheck, Users } from 'lucide-react';

export const PROFILS = [
  { id: 'mariama', nom: 'Mariama Sow', role: 'TRESORIERE' },
  { id: 'aminata', nom: 'Aminata Fall', role: 'PRESIDENTE' },
  { id: 'awa', nom: 'Awa Diallo', role: 'MEMBRE' },
];

export const ROLES = { TRESORIERE: 'Trésorière', PRESIDENTE: 'Présidente', MEMBRE: 'Membre' };

const TOUS = ['TRESORIERE', 'PRESIDENTE', 'MEMBRE'];
const BUREAU = ['TRESORIERE', 'PRESIDENTE'];

export const PAGES = [
  { id: 'dashboard', titre: 'Tableau de bord', icone: LayoutDashboard, roles: TOUS },
  { id: 'cotisations', titre: 'Cotisations', icone: PiggyBank, roles: ['TRESORIERE'] },
  { id: 'membres', titre: 'Membres', icone: Users, roles: BUREAU },
  { id: 'historique', titre: 'Historique', icone: History, roles: TOUS },
  { id: 'audit', titre: 'Journal d’audit', icone: ShieldCheck, roles: BUREAU },
  { id: 'parametres', titre: 'Paramètres', icone: Settings, roles: TOUS },
];
