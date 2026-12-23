import { useState } from 'react';
import EtatVide from './ui/EtatVide.jsx';
import { fcfa, somme } from '../format.js';

const L = 600;
const H = 200;

// Épargne cumulée à la fin de chacun des 6 derniers mois (SVG, sans bibliothèque).
export default function CourbeSolde({ cotisations }) {
  const [survol, setSurvol] = useState(5);
  if (!cotisations.length) return <EtatVide titre="Pas encore de données" />;

  const maintenant = new Date();
  const points = Array.from({ length: 6 }, (_, i) => {
    const fin = new Date(maintenant.getFullYear(), maintenant.getMonth() - 4 + i, 1);
    const nom = new Date(fin.getTime() - 1).toLocaleDateString('fr-FR', { month: 'short' });
    return { nom, total: somme(cotisations.filter((c) => new Date(c.date) < fin)) };
  });
  const max = Math.max(...points.map((p) => p.total), 1) * 1.15;
  const xy = points.map((p, i) => [(i + 0.5) * (L / 6), H - (p.total / max) * H]);
  const trace = xy.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`;
    const [px, py] = xy[i - 1];
    const milieu = (px + x) / 2;
    return `${d} C${milieu},${py} ${milieu},${y} ${x},${y}`;
  }, '');

  return (
    <div className="courbe">
      <p><strong>{fcfa(points[survol].total)}</strong> <span>à fin {points[survol].nom}</span></p>
      <svg viewBox={`0 0 ${L} ${H + 8}`} role="img" aria-label="Évolution de l’épargne cumulée">
        <defs>
          <linearGradient id="degrade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a5c47" stopOpacity=".28" />
            <stop offset="1" stopColor="#1a5c47" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((r) => <line key={r} x1="0" x2={L} y1={H * r} y2={H * r} stroke="#ece9df" />)}
        <path d={`${trace} L${xy[5][0]},${H} L${xy[0][0]},${H} Z`} fill="url(#degrade)" />
        <path className="trace" d={trace} pathLength="1" fill="none" stroke="#1a5c47" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xy[survol][0]} x2={xy[survol][0]} y1={xy[survol][1]} y2={H} stroke="#c9a24b" strokeDasharray="4 4" />
        <circle cx={xy[survol][0]} cy={xy[survol][1]} r="6" fill="#c9a24b" stroke="#fff" strokeWidth="3" />
      </svg>
      <div className="mois">
        {points.map((p, i) => (
          <button type="button" key={i} aria-pressed={i === survol} title={fcfa(p.total)}
            onMouseEnter={() => setSurvol(i)} onFocus={() => setSurvol(i)} onClick={() => setSurvol(i)}>{p.nom}</button>
        ))}
      </div>
    </div>
  );
}
