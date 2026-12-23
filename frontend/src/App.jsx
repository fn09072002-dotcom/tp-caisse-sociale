import { useState } from 'react';
import Espace from './layout/Espace.jsx';
import { PROFILS } from './roles.js';

export default function App() {
  const [id, setId] = useState('mariama');
  const profil = PROFILS.find((p) => p.id === id);

  // key : changer de profil détruit tout l'écran, aucune donnée ne passe d'un rôle à l'autre.
  return <Espace key={id} profil={profil} onChangerProfil={setId} />;
}
