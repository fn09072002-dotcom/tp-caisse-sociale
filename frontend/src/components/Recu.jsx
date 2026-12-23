import { fcfa } from '../format.js';
import { FORFAITS, PRESENCE } from './ChoixPresence.jsx';

// Aperçu en direct ; le tampon n'apparaît qu'après validation par le serveur.
export default function Recu({ donnees, valide }) {
  const { membre, montant, referenceRecu, libelle, statutPresence } = donnees;
  // Après validation, on affiche les chiffres renvoyés par le serveur.
  const forfait = donnees.forfaitPresence ?? FORFAITS[statutPresence];
  const total = donnees.totalEncaisse ?? (forfait && montant !== '' ? Number(montant) + forfait : null);
  return (
    <div className={`recu ${valide ? 'valide' : ''}`}>
      <header><strong>Femmes Espoir</strong><span>{valide ? 'Reçu de cotisation' : 'Aperçu du reçu'}</span></header>
      <p className="recu-montant">{montant === '' ? '— FCFA' : fcfa(Number(montant))}</p>
      <dl>
        <div><dt>Membre</dt><dd>{membre || '—'}</dd></div>
        <div><dt>Référence</dt><dd>{referenceRecu || '—'}</dd></div>
        <div><dt>Type</dt><dd>{libelle}</dd></div>
        <div><dt>Présence</dt><dd>{PRESENCE[statutPresence] ?? '—'}</dd></div>
        <div><dt>Forfait</dt><dd>{forfait ? fcfa(forfait) : '—'}</dd></div>
        <div><dt>Total encaissé</dt><dd>{total ? fcfa(total) : '—'}</dd></div>
      </dl>
      {valide && <span className="tampon">Validé</span>}
    </div>
  );
}
