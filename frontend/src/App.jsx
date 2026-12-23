import { useState } from 'react';
import TableauDeBord from './components/TableauDeBord.jsx';

const PROFILS = [
  { id: 'mariama', nom: 'Mariama Sow', role: 'TRESORIERE' },
  { id: 'aminata', nom: 'Aminata Fall', role: 'PRESIDENTE' },
  { id: 'awa', nom: 'Awa Diallo', role: 'MEMBRE' },
];

const ROLES = { TRESORIERE: 'Trésorière', PRESIDENTE: 'Présidente', MEMBRE: 'Membre' };

export default function App() {
  const [id, setId] = useState('mariama');
  const profil = PROFILS.find((p) => p.id === id);

  return (
    <>
      <header>
        <div className="barre">
          <div className="marque">
            <span className="logo">FE</span>
            <div>
              <h1>Caisse Sociale</h1>
              <p>Groupement « Femmes Espoir »</p>
            </div>
          </div>
          <nav aria-label="Profil de démonstration">
            {PROFILS.map((p) => (
              <button key={p.id} className="profil" aria-pressed={p.id === id} onClick={() => setId(p.id)}>
                <strong>{p.nom}</strong>
                <small>{ROLES[p.role]}</small>
              </button>
            ))}
          </nav>
        </div>
      </header>
      {/* key : à chaque changement de rôle, l'écran repart de zéro,
          aucune donnée du profil précédent ne reste affichée. */}
      <TableauDeBord key={profil.id} profil={profil} />
    </>
  );
}
