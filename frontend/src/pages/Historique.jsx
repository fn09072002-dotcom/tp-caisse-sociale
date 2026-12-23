import { useState } from 'react';
import Carte from '../components/ui/Carte.jsx';
import Recherche from '../components/Recherche.jsx';
import TableCotisations from '../components/TableCotisations.jsx';
import { fcfa, sansAccents, somme } from '../format.js';

export default function Historique({ cotisations, profil }) {
  const [recherche, setRecherche] = useState('');
  const [membre, setMembre] = useState('');
  const [type, setType] = useState('');
  const noms = [...new Set(cotisations.map((c) => c.membre))];

  // Les filtres portent sur les lignes déjà autorisées par le serveur.
  const lignes = [...cotisations].reverse().filter((c) =>
    (!membre || c.membre === membre)
    && (!type || c.libelle === type)
    && sansAccents(`${c.membre} ${c.referenceRecu}`).includes(sansAccents(recherche.trim())));

  return (
    <>
      <div className="filtres">
        <Recherche valeur={recherche} onChange={setRecherche} libelle="Rechercher un nom ou une référence" />
        {profil.role !== 'MEMBRE' && (
          <select aria-label="Filtrer par membre" value={membre} onChange={(e) => setMembre(e.target.value)}>
            <option value="">Toutes les membres</option>
            {noms.map((n) => <option key={n}>{n}</option>)}
          </select>
        )}
        <select aria-label="Filtrer par type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Tous les types</option>
          <option>Épargne régulière</option>
          <option>Épargne volontaire</option>
        </select>
      </div>
      <Carte titre={`${lignes.length} opération(s) · ${fcfa(somme(lignes))}`}>
        <TableCotisations lignes={lignes} />
      </Carte>
    </>
  );
}
