import Carte from '../components/ui/Carte.jsx';
import { ROLES } from '../roles.js';

const DROITS = {
  TRESORIERE: ['Enregistrer les cotisations', 'Gérer les membres', 'Consulter les soldes et l’historique complet', 'Consulter le journal d’audit'],
  PRESIDENTE: ['Gérer les membres', 'Consulter les soldes et l’historique complet', 'Consulter le journal d’audit'],
  MEMBRE: ['Consulter vos cotisations et votre solde', 'Consulter le solde global, sans détail des autres membres'],
};

// Lecture seule : la modification de compte est hors périmètre du Sprint 2.
export default function Parametres({ profil }) {
  return (
    <>
      <Carte titre="Mon profil">
        <p><strong>{profil.nom}</strong> · {ROLES[profil.role]}</p>
      </Carte>
      <Carte titre="Mes autorisations">
        <ul className="droits">{DROITS[profil.role].map((d) => <li key={d}>{d}</li>)}</ul>
      </Carte>
    </>
  );
}
