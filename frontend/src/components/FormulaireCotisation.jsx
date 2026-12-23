import { useState } from 'react';
import { Check } from 'lucide-react';
import Confirmation from './ui/Confirmation.jsx';
import { appelApi } from '../api.js';
import { fcfa } from '../format.js';

const VIDE = { membre: '', montant: '', referenceRecu: '', libelle: 'Épargne régulière' };

export default function FormulaireCotisation({ profil, membres, recharger, notifier }) {
  const [saisie, setSaisie] = useState(VIDE);
  const [aConfirmer, setAConfirmer] = useState(false);
  const [envoi, setEnvoi] = useState(false);

  const champ = (nom) => ({
    value: saisie[nom],
    onChange: (e) => setSaisie({ ...saisie, [nom]: e.target.value }),
  });

  async function confirmer() {
    setEnvoi(true); // bloque le double clic ; le serveur reste le vrai garde-fou (409)
    try {
      const c = await appelApi('/cotisations', profil.id, { ...saisie, montant: Number(saisie.montant) });
      notifier({ type: 'succes', texte: `${fcfa(c.montant)} enregistrés pour ${c.membre} (${c.referenceRecu}).` });
      setSaisie(VIDE);
      await recharger();
    } catch (e) {
      notifier({ type: 'erreur', texte: e.message });
    } finally {
      setEnvoi(false);
      setAConfirmer(false);
    }
  }

  // noValidate : le serveur valide, ses réponses 400 / 409 sont affichées.
  return (
    <>
      <form noValidate onSubmit={(e) => { e.preventDefault(); notifier(null); setAConfirmer(true); }}>
        <label>Membre
          <select {...champ('membre')}>
            <option value="">Choisir une membre</option>
            {membres.map((m) => <option key={m.nom}>{m.nom}</option>)}
          </select>
        </label>
        <label>Montant (FCFA)
          <input type="number" inputMode="numeric" placeholder="5000" {...champ('montant')} />
        </label>
        <label>Référence du reçu
          <input placeholder="REC-2026-004" {...champ('referenceRecu')} />
        </label>
        <label>Type de cotisation
          <select {...champ('libelle')}>
            <option>Épargne régulière</option>
            <option>Épargne volontaire</option>
          </select>
        </label>
        <button className="btn"><Check size={17} /> Enregistrer</button>
      </form>

      {aConfirmer && (
        <Confirmation
          titre="Confirmer la cotisation"
          lignes={[
            ['Membre', saisie.membre || '—'],
            ['Montant', saisie.montant === '' ? '—' : fcfa(Number(saisie.montant))],
            ['Référence', saisie.referenceRecu || '—'],
            ['Type', saisie.libelle],
          ]}
          envoi={envoi}
          onConfirmer={confirmer}
          onAnnuler={() => setAConfirmer(false)}
        />
      )}
    </>
  );
}
