import { useState } from 'react';
import TableauDeBord from './components/TableauDeBord.jsx';

const PROFILS = [
  { id: 'mariama', nom: 'Mariama Sow', role: 'TRESORIERE' },
  { id: 'aminata', nom: 'Aminata Fall', role: 'PRESIDENTE' },
  { id: 'awa', nom: 'Awa Diallo', role: 'MEMBRE' },
];

export default function App() {
  const [id, setId] = useState('mariama');
  const profil = PROFILS.find((p) => p.id === id);

  return (
    <>
      <header>
        <div>
          <h1>Caisse Sociale</h1>
          <p>Groupement « Femmes Espoir »</p>
        </div>
        <label>
          Connectée en tant que
          <select value={id} onChange={(e) => setId(e.target.value)}>
            {PROFILS.map((p) => (
              <option key={p.id} value={p.id}>{p.nom} — {p.role}</option>
            ))}
          </select>
        </label>
      </header>
      {/* key : à chaque changement de rôle, l'écran repart de zéro,
          aucune donnée du profil précédent ne reste affichée. */}
      <TableauDeBord key={profil.id} profil={profil} />
    </>
  );
}
