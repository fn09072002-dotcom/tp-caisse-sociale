import { useState } from 'react';
import { Check } from 'lucide-react';
import Confirmation from './ui/Confirmation.jsx';
import Recu from './Recu.jsx';
import ChoixPresence, { FORFAITS, PRESENCE } from './ChoixPresence.jsx';
import { appelApi } from '../api.js';
import { fcfa } from '../format.js';

const VIDE = { membre: '', montant: '', referenceRecu: '', libelle: 'Épargne régulière', statutPresence: '' };

export default function FormulaireCotisation({ membres, recharger, notifier }) {
  const [saisie, setSaisie] = useState(VIDE);
  const [aConfirmer, setAConfirmer] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [dernier, setDernier] = useState(null); // dernier reçu confirmé par le serveur

  const champ = (nom) => ({
    value: saisie[nom],
    onChange: (e) => { setDernier(null); setSaisie({ ...saisie, [nom]: e.target.value }); },
  });

  const forfait = FORFAITS[saisie.statutPresence];
  const total = forfait && saisie.montant !== '' ? Number(saisie.montant) + forfait : null;

  async function confirmer() {
    setEnvoi(true); // bloque le double clic ; le serveur reste le vrai garde-fou (409)
    try {
      const c = await appelApi('/cotisations', { ...saisie, montant: Number(saisie.montant) });
      notifier({ type: 'succes', texte: `${fcfa(c.montant)} enregistrés pour ${c.membre} (${c.referenceRecu}).` });
      setSaisie(VIDE);
      setDernier(c);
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
    <div className="saisie">
      <form noValidate onSubmit={(e) => { e.preventDefault(); notifier(null); setAConfirmer(true); }}>
        <label>Membre
          <select {...champ('membre')}>
            <option value="">Choisir une membre</option>
            {membres.filter((m) => m.active).map((m) => <option key={m.nom}>{m.nom}</option>)}
          </select>
        </label>
        <label>Montant (FCFA)
          <input type="number" inputMode="numeric" placeholder="5000" {...champ('montant')} />
        </label>
        <div className="puces" aria-label="Montants rapides">
          {[2000, 5000, 10000, 25000].map((m) => (
            <button type="button" key={m} aria-pressed={Number(saisie.montant) === m}
              onClick={() => { setDernier(null); setSaisie({ ...saisie, montant: String(m) }); }}>
              {m.toLocaleString('fr-FR')}
            </button>
          ))}
        </div>
        <label>Référence du reçu
          <input placeholder="REC-2026-004" {...champ('referenceRecu')} />
        </label>
        <label>Type de cotisation
          <select {...champ('libelle')}>
            <option>Épargne régulière</option>
            <option>Épargne volontaire</option>
          </select>
        </label>
        <ChoixPresence valeur={saisie.statutPresence}
          onChange={(statutPresence) => { setDernier(null); setSaisie({ ...saisie, statutPresence }); }} />
        <p className="total" aria-live="polite">Total encaissé <strong>{total === null ? '—' : fcfa(total)}</strong></p>
        <button className="btn"><Check size={17} /> Enregistrer</button>
      </form>

      <Recu donnees={dernier ?? saisie} valide={Boolean(dernier)} />

      {aConfirmer && (
        <Confirmation
          titre="Confirmer la cotisation"
          lignes={[
            ['Membre', saisie.membre || '—'],
            ['Montant', saisie.montant === '' ? '—' : fcfa(Number(saisie.montant))],
            ['Référence', saisie.referenceRecu || '—'],
            ['Type', saisie.libelle],
            ['Présence', PRESENCE[saisie.statutPresence] ?? '—'],
            ['Forfait', forfait ? fcfa(forfait) : '—'],
            ['Total encaissé', total === null ? '—' : fcfa(total)],
          ]}
          envoi={envoi}
          onConfirmer={confirmer}
          onAnnuler={() => setAConfirmer(false)}
        />
      )}
    </div>
  );
}
