import Carte from '../components/ui/Carte.jsx';
import EtatVide from '../components/ui/EtatVide.jsx';
import { dateHeure, fcfa } from '../format.js';

export default function Audit({ audit }) {
  return (
    <Carte titre="Opérations financières" action={<span className="badge or">Lecture seule</span>}>
      {audit.length ? (
        <div className="table">
          <table>
            <thead>
              <tr><th>Date et heure</th><th>Auteur</th><th>Membre concernée</th><th>Référence</th><th className="montant">Montant</th></tr>
            </thead>
            <tbody>
              {[...audit].reverse().map((a) => (
                <tr key={a.id}>
                  <td>{dateHeure(a.date)}</td><td>{a.auteur}</td><td>{a.membre}</td>
                  <td>{a.referenceRecu}</td><td className="montant">{fcfa(a.montant)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <EtatVide titre="Journal vide" />}
    </Carte>
  );
}
