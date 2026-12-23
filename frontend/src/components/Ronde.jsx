import { useState } from 'react';
import { fcfa, somme } from '../format.js';

const COULEURS = ['#0f3d30', '#c9a24b', '#7f9f8a', '#b8674a', '#4d7c6b', '#d9c58f'];

// « La ronde » : chaque arc est la part d'une épargnante dans la caisse.
export default function Ronde({ parts }) {
  const [active, setActive] = useState(null);
  const lignes = parts.filter((p) => p.montant > 0);
  const total = somme(lignes);
  const choisie = lignes.find((p) => p.nom === active);
  let cumul = 0;

  return (
    <div className="ronde">
      <div className="anneau">
        <svg viewBox="0 0 200 200" role="img" aria-label="Répartition de la caisse">
          <circle cx="100" cy="100" r="78" fill="none" stroke="#ece9df" strokeWidth="22" />
          {lignes.map((p, i) => {
            const part = (p.montant / total) * 100;
            const depart = cumul;
            cumul += part;
            return (
              <circle
                key={p.nom} cx="100" cy="100" r="78" fill="none" pathLength="100"
                stroke={COULEURS[i % COULEURS.length]}
                strokeWidth={active === p.nom ? 30 : 22}
                strokeDasharray={`${Math.max(part - 0.8, 0.1)} 100`}
                strokeDashoffset={-depart}
                transform="rotate(-90 100 100)"
                opacity={active && active !== p.nom ? 0.3 : 1}
                onMouseEnter={() => setActive(p.nom)} onMouseLeave={() => setActive(null)}
              />
            );
          })}
        </svg>
        <div className="centre">
          <small>{choisie ? choisie.nom : 'La caisse'}</small>
          <strong>{(choisie ? choisie.montant : total).toLocaleString('fr-FR')}</strong>
          <small>FCFA</small>
        </div>
      </div>
      <ul>
        {lignes.map((p, i) => (
          <li key={p.nom}>
            <button type="button" onMouseEnter={() => setActive(p.nom)} onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(p.nom)} onBlur={() => setActive(null)} title={fcfa(p.montant)}>
              <i style={{ background: COULEURS[i % COULEURS.length] }} />
              <span>{p.nom}</span>
              <b>{Math.round((p.montant / total) * 100)} %</b>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
