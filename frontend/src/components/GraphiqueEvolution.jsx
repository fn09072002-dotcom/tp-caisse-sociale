import EtatVide from './ui/EtatVide.jsx';
import { fcfa, somme } from '../format.js';

// Montants des 6 derniers mois, en CSS pur (pas de bibliothèque de graphiques).
export default function GraphiqueEvolution({ cotisations }) {
  if (!cotisations.length) return <EtatVide titre="Pas encore de données" />;

  const maintenant = new Date();
  const mois = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(maintenant.getFullYear(), maintenant.getMonth() - 5 + i, 1);
    const total = somme(cotisations.filter((c) => {
      const date = new Date(c.date);
      return date.getMonth() === d.getMonth() && date.getFullYear() === d.getFullYear();
    }));
    return { cle: d.toISOString(), nom: d.toLocaleDateString('fr-FR', { month: 'short' }), total };
  });
  const max = Math.max(...mois.map((m) => m.total), 1);

  return (
    <ul className="graphique">
      {mois.map((m) => (
        <li key={m.cle} title={`${m.nom} : ${fcfa(m.total)}`}>
          <small>{m.total ? m.total.toLocaleString('fr-FR') : ''}</small>
          <div><span style={{ height: `${(m.total / max) * 100}%` }} /></div>
          <em>{m.nom}</em>
        </li>
      ))}
    </ul>
  );
}
