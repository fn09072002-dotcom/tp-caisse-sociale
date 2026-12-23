import EtatVide from './ui/EtatVide.jsx';
import { fcfa, somme } from '../format.js';

export default function Repartition({ cotisations }) {
  const total = somme(cotisations);
  if (!total) return <EtatVide titre="Pas encore de données" />;

  return (
    <ul className="repartition">
      {['Épargne régulière', 'Épargne volontaire'].map((type) => {
        const montant = somme(cotisations.filter((c) => c.libelle === type));
        const part = Math.round((montant / total) * 100);
        return (
          <li key={type}>
            <div><span>{type}</span><strong>{part} %</strong></div>
            <progress max="100" value={part} />
            <small>{fcfa(montant)}</small>
          </li>
        );
      })}
    </ul>
  );
}
