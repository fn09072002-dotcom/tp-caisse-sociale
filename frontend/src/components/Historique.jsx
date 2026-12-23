import { dateHeure, fcfa } from '../api.js';

export default function Historique({ titre, lignes }) {
  return (
    <section className="carte">
      <h2>{titre}</h2>
      <div className="table">
        <table>
          <thead>
            <tr><th>Date</th><th>Membre</th><th>Libellé</th><th>Référence</th><th>Montant</th></tr>
          </thead>
          <tbody>
            {[...lignes].reverse().map((c) => (
              <tr key={c.id}>
                <td>{dateHeure(c.date)}</td><td>{c.membre}</td><td>{c.libelle}</td>
                <td>{c.referenceRecu}</td><td>{fcfa(c.montant)}</td>
              </tr>
            ))}
            {!lignes.length && <tr><td colSpan="5">Aucune cotisation.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
