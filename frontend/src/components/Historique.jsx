import { dateHeure, fcfa } from '../api.js';

export default function Historique({ lignes }) {
  return (
    <div className="table">
        <table>
          <thead>
            <tr><th>Date</th><th>Membre</th><th>Libellé</th><th>Référence</th><th className="montant">Montant</th></tr>
          </thead>
          <tbody>
            {[...lignes].reverse().map((c) => (
              <tr key={c.id}>
                <td>{dateHeure(c.date)}</td><td>{c.membre}</td><td><span className="badge">{c.libelle}</span></td>
                <td>{c.referenceRecu}</td><td className="montant">{fcfa(c.montant)}</td>
              </tr>
            ))}
            {!lignes.length && <tr><td colSpan="5">Aucune cotisation.</td></tr>}
          </tbody>
        </table>
    </div>
  );
}
