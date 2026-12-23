import { dateHeure, fcfa } from '../api.js';

export default function JournalAudit({ lignes }) {
  return (
    <div className="table">
        <table>
          <thead>
            <tr><th>Horodatage</th><th>Enregistré par</th><th>Pour</th><th>Référence</th><th className="montant">Montant</th></tr>
          </thead>
          <tbody>
            {[...lignes].reverse().map((a) => (
              <tr key={a.id}>
                <td>{dateHeure(a.date)}</td><td>{a.auteur} ({a.role})</td><td>{a.membre}</td>
                <td>{a.referenceRecu}</td><td className="montant">{fcfa(a.montant)}</td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
  );
}
