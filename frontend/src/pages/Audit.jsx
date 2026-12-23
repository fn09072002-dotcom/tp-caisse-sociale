import { Lock } from 'lucide-react';
import Carte from '../components/ui/Carte.jsx';
import EtatVide from '../components/ui/EtatVide.jsx';
import { dateHeure, fcfa } from '../format.js';
import { PRESENCE } from '../components/ChoixPresence.jsx';

export default function Audit({ audit }) {
  return (
    <Carte titre="Opérations financières" action={<span className="badge or">Lecture seule</span>}>
      {audit.length ? (
        <ol className="frise">
          {[...audit].reverse().map((a) => (
            <li key={a.id}>
              <i><Lock size={14} /></i>
              <div>
                <p><b>{a.auteur}</b> a enregistré une cotisation pour <b>{a.membre}</b></p>
                <small>{dateHeure(a.date)} · Reçu {a.referenceRecu} · {PRESENCE[a.statutPresence]} · forfait {fcfa(a.forfaitPresence)} · total {fcfa(a.totalEncaisse)}</small>
              </div>
              <strong>+ {fcfa(a.montant)}</strong>
            </li>
          ))}
        </ol>
      ) : <EtatVide titre="Journal vide" />}
    </Carte>
  );
}
