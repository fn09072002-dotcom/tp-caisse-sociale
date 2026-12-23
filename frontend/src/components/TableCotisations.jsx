import Avatar from './ui/Avatar.jsx';
import EtatVide from './ui/EtatVide.jsx';
import { dateCourte, fcfa } from '../format.js';
import { PRESENCE } from './ChoixPresence.jsx';

export default function TableCotisations({ lignes }) {
  if (!lignes.length) {
    return <EtatVide titre="Aucune cotisation" texte="Aucune opération ne correspond." />;
  }
  return (
    <div className="table">
      <table>
        <thead>
          <tr><th>Date</th><th>Membre</th><th>Type</th><th>Référence</th><th>Présence</th><th className="montant">Épargne</th><th className="montant">Forfait</th><th className="montant">Total</th></tr>
        </thead>
        <tbody>
          {lignes.map((c) => (
            <tr key={c.id}>
              <td>{dateCourte(c.date)}</td>
              <td><span className="personne"><Avatar nom={c.membre} />{c.membre}</span></td>
              <td><span className="badge">{c.libelle}</span></td>
              <td>{c.referenceRecu}</td>
              <td><span className={`badge ${c.statutPresence === 'ABSENT' ? 'rouge' : ''}`}>{PRESENCE[c.statutPresence]}</span></td>
              <td className="montant">{fcfa(c.montant)}</td>
              <td className="montant">{fcfa(c.forfaitPresence)}</td>
              <td className="montant">{fcfa(c.totalEncaisse)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
