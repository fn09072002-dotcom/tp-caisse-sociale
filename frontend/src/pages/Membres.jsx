import { useState } from 'react';
import Avatar from '../components/ui/Avatar.jsx';
import EtatVide from '../components/ui/EtatVide.jsx';
import Recherche from '../components/Recherche.jsx';
import { dateCourte, fcfa, sansAccents } from '../format.js';
import { ROLES } from '../roles.js';

export default function Membres({ membres }) {
  const [recherche, setRecherche] = useState('');
  const visibles = membres.filter((m) => sansAccents(m.nom).includes(sansAccents(recherche.trim())));

  return (
    <>
      <Recherche valeur={recherche} onChange={setRecherche} libelle="Rechercher une membre" />
      {!visibles.length && <div className="carte"><EtatVide titre="Aucune membre trouvée" /></div>}
      <div className="membres">
        {visibles.map((m) => (
          <article key={m.nom} className="carte">
            <span className="personne"><Avatar nom={m.nom} /><strong>{m.nom}</strong></span>
            <span className="badge">{ROLES[m.role]}</span>
            <dl>
              <div><dt>Solde individuel</dt><dd className="solde">{fcfa(m.solde)}</dd></div>
              <div><dt>Cotisations</dt><dd>{m.nombreCotisations}</dd></div>
              <div><dt>Dernier versement</dt><dd>{m.derniereCotisation ? dateCourte(m.derniereCotisation) : 'Aucun'}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}
