import { useEffect, useState } from 'react';
import { appelApi, fcfa } from '../api.js';

const VIDE = { membre: '', montant: '', referenceRecu: '', libelle: 'Épargne régulière' };

export default function FormulaireCotisation({ profil, onEnregistre }) {
  const [membres, setMembres] = useState([]);
  const [saisie, setSaisie] = useState(VIDE);
  const [message, setMessage] = useState(null);
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    appelApi('/membres', profil.id)
      .then(setMembres)
      .catch((e) => setMessage({ type: 'erreur', texte: e.message }));
  }, [profil.id]);

  const champ = (nom) => ({
    value: saisie[nom],
    onChange: (e) => setSaisie({ ...saisie, [nom]: e.target.value }),
  });

  async function envoyer(e) {
    e.preventDefault();
    setEnvoi(true); // bloque le double clic ; le serveur reste le vrai garde-fou (409)
    try {
      const c = await appelApi('/cotisations', profil.id, {
        ...saisie,
        montant: Number(saisie.montant),
      });
      setMessage({ type: 'succes', texte: `${fcfa(c.montant)} enregistrés pour ${c.membre} (${c.referenceRecu}).` });
      setSaisie(VIDE);
      await onEnregistre();
    } catch (err) {
      setMessage({ type: 'erreur', texte: err.message });
    } finally {
      setEnvoi(false);
    }
  }

  // noValidate : on laisse le serveur répondre pour montrer les erreurs 400 à la démo.
  return (
    <section className="carte">
      <h3>Enregistrer une cotisation</h3>
      <form onSubmit={envoyer} noValidate>
        <label>Membre
          <select {...champ('membre')}>
            <option value="">— choisir —</option>
            {membres.map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
        <label>Montant (FCFA)
          <input type="number" inputMode="numeric" placeholder="5000" {...champ('montant')} />
        </label>
        <label>Référence de reçu
          <input placeholder="REC-2026-004" {...champ('referenceRecu')} />
        </label>
        <label>Libellé
          <select {...champ('libelle')}>
            <option>Épargne régulière</option>
            <option>Épargne volontaire</option>
          </select>
        </label>
        <button disabled={envoi}>{envoi ? 'Envoi…' : 'Enregistrer'}</button>
      </form>
      {message && <p role="status" className={`message ${message.type}`}>{message.texte}</p>}
    </section>
  );
}
