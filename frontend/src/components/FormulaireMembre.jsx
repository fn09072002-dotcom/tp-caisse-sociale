import { useState } from 'react';
import { appelApi } from '../api.js';
import { ROLES } from '../roles.js';

const VIDE = { nom: '', identifiant: '', role: 'MEMBRE', motDePasse: '' };

export default function FormulaireMembre({ recharger, notifier, onCree }) {
  const [saisie, setSaisie] = useState(VIDE);
  const [envoi, setEnvoi] = useState(false);
  const champ = (nom) => ({ value: saisie[nom], onChange: (e) => setSaisie({ ...saisie, [nom]: e.target.value }) });

  async function creer(e) {
    e.preventDefault();
    setEnvoi(true);
    try {
      const membre = await appelApi('/membres', saisie);
      notifier({ type: 'succes', texte: `${membre.nom} a été ajoutée.` });
      await recharger();
      onCree();
    } catch (err) {
      notifier({ type: 'erreur', texte: err.message });
      setEnvoi(false);
    }
  }

  return (
    <form noValidate onSubmit={creer}>
      <label>Nom complet<input {...champ('nom')} /></label>
      <label>E-mail ou téléphone<input {...champ('identifiant')} /></label>
      <label>Rôle
        <select {...champ('role')}>
          {Object.entries(ROLES).map(([valeur, libelle]) => <option key={valeur} value={valeur}>{libelle}</option>)}
        </select>
      </label>
      <label>Mot de passe initial<input type="password" autoComplete="new-password" placeholder="8 caractères minimum" {...champ('motDePasse')} /></label>
      <button className="btn" disabled={envoi}>{envoi ? 'Création…' : 'Créer la membre'}</button>
    </form>
  );
}
