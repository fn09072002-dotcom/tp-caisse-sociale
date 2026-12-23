import { fcfa } from '../format.js';

// Aperçu en direct ; le tampon n'apparaît qu'après validation par le serveur.
export default function Recu({ donnees, valide }) {
  const { membre, montant, referenceRecu, libelle } = donnees;
  return (
    <div className={`recu ${valide ? 'valide' : ''}`}>
      <header><strong>Femmes Espoir</strong><span>{valide ? 'Reçu de cotisation' : 'Aperçu du reçu'}</span></header>
      <p className="recu-montant">{montant === '' ? '— FCFA' : fcfa(Number(montant))}</p>
      <dl>
        <div><dt>Membre</dt><dd>{membre || '—'}</dd></div>
        <div><dt>Référence</dt><dd>{referenceRecu || '—'}</dd></div>
        <div><dt>Type</dt><dd>{libelle}</dd></div>
      </dl>
      {valide && <span className="tampon">Validé</span>}
    </div>
  );
}
