import Avatar from './ui/Avatar.jsx';
import EtatVide from './ui/EtatVide.jsx';
import { dateCourte, fcfa } from '../format.js';

export default function TableCotisations({ lignes }) {
  if (!lignes.length) {
    return <EtatVide titre="Aucune cotisation" texte="Aucune opération ne correspond." />;
  }
  return (
    <div className="table">
      <table>
        <thead>
          <tr><th>Date</th><th>Membre</th><th>Type</th><th>Référence</th><th className="montant">Montant</th></tr>
        </thead>
        <tbody>
          {lignes.map((c) => (
            <tr key={c.id}>
              <td>{dateCourte(c.date)}</td>
              <td><span className="personne"><Avatar nom={c.membre} />{c.membre}</span></td>
              <td><span className="badge">{c.libelle}</span></td>
              <td>{c.referenceRecu}</td>
              <td className="montant">{fcfa(c.montant)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
