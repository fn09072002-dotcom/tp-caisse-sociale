import { useCallback, useEffect, useState } from 'react';
import { appelApi, fcfa } from '../api.js';
import FormulaireCotisation from './FormulaireCotisation.jsx';
import Historique from './Historique.jsx';
import JournalAudit from './JournalAudit.jsx';

export default function TableauDeBord({ profil }) {
  const estMembre = profil.role === 'MEMBRE';
  const [donnees, setDonnees] = useState(null);
  const [erreur, setErreur] = useState('');

  const charger = useCallback(async () => {
    try {
      const [resume, cotisations, audit] = await Promise.all([
        appelApi('/resume', profil.id),
        appelApi('/cotisations', profil.id),
        estMembre ? null : appelApi('/audit', profil.id),
      ]);
      setDonnees({ resume, cotisations, audit });
      setErreur('');
    } catch (e) {
      setErreur(e.message);
    }
  }, [profil.id, estMembre]);

  useEffect(() => { charger(); }, [charger]);

  if (!donnees) {
    return <main>{erreur ? <p className="message erreur">{erreur}</p> : <p>Chargement…</p>}</main>;
  }
  const { resume, cotisations, audit } = donnees;

  return (
    <main>
      {erreur && <p className="message erreur">{erreur}</p>}
      <div className="kpis">
        {estMembre && <Kpi titre="Mon solde" valeur={fcfa(resume.soldePersonnel)} />}
        <Kpi titre="Solde global de la caisse" valeur={fcfa(resume.soldeGlobal)} />
        <Kpi titre={estMembre ? 'Mes cotisations' : 'Cotisations'} valeur={resume.nombreCotisations} />
        <Kpi titre="Membres actives" valeur={resume.membresActives} />
      </div>
      {profil.role === 'TRESORIERE' && (
        <FormulaireCotisation profil={profil} onEnregistre={charger} />
      )}
      <Historique titre={estMembre ? 'Mes épargnes' : 'Historique des épargnes'} lignes={cotisations} />
      {audit && <JournalAudit lignes={audit} />}
    </main>
  );
}

function Kpi({ titre, valeur }) {
  return (
    <div className="carte">
      <span>{titre}</span>
      <strong>{valeur}</strong>
    </div>
  );
}
