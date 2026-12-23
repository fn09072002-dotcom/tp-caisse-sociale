import { useState } from 'react';
import { UserCheck, UserPlus, UserX } from 'lucide-react';
import Avatar from '../components/ui/Avatar.jsx';
import Carte from '../components/ui/Carte.jsx';
import EtatVide from '../components/ui/EtatVide.jsx';
import Recherche from '../components/Recherche.jsx';
import FormulaireMembre from '../components/FormulaireMembre.jsx';
import { appelApi } from '../api.js';
import { dateCourte, fcfa, sansAccents } from '../format.js';
import { ROLES } from '../roles.js';

export default function Membres({ membres, profil, recharger, notifier }) {
  const [recherche, setRecherche] = useState('');
  const [creation, setCreation] = useState(false);
  const visibles = membres.filter((m) => sansAccents(m.nom).includes(sansAccents(recherche.trim())));

  async function basculer(m) {
    if (m.active && !window.confirm(`Désactiver ${m.nom} ? Son historique est conservé.`)) return;
    try {
      await appelApi(`/membres/${m.id}/statut`, { active: !m.active }, 'PATCH');
      notifier({ type: 'succes', texte: `${m.nom} est ${m.active ? 'désactivée' : 'réactivée'}.` });
      await recharger();
    } catch (e) {
      notifier({ type: 'erreur', texte: e.message });
    }
  }

  return (
    <>
      <div className="filtres">
        <Recherche valeur={recherche} onChange={setRecherche} libelle="Rechercher une membre" />
        <button className="btn" onClick={() => setCreation(!creation)}>
          <UserPlus size={17} /> {creation ? 'Fermer' : 'Nouvelle membre'}
        </button>
      </div>
      {creation && (
        <Carte titre="Nouvelle membre">
          <FormulaireMembre recharger={recharger} notifier={notifier} onCree={() => setCreation(false)} />
        </Carte>
      )}
      {!visibles.length && <div className="carte"><EtatVide titre="Aucune membre trouvée" /></div>}
      <div className="membres">
        {visibles.map((m) => (
          <article key={m.id} className={`carte ${m.active ? '' : 'inactive'}`}>
            <span className="personne"><Avatar nom={m.nom} /><strong>{m.nom}</strong></span>
            <span>
              <span className="badge">{ROLES[m.role]}</span>{' '}
              <span className={`badge ${m.active ? '' : 'rouge'}`}>{m.active ? 'Active' : 'Désactivée'}</span>
            </span>
            <dl>
              <div><dt>Identifiant</dt><dd>{m.identifiant}</dd></div>
              <div><dt>Solde d’épargne</dt><dd className="solde">{fcfa(m.solde)}</dd></div>
              <div><dt>Dernier versement</dt><dd>{m.derniereCotisation ? dateCourte(m.derniereCotisation) : 'Aucun'}</dd></div>
            </dl>
            {m.id !== profil.id && (
              <button className="btn secondaire" onClick={() => basculer(m)}>
                {m.active ? <><UserX size={16} /> Désactiver</> : <><UserCheck size={16} /> Activer</>}
              </button>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
