import { useCallback, useEffect, useState } from 'react';
import { appelApi, fcfa } from '../api.js';
import FormulaireCotisation from './FormulaireCotisation.jsx';
import Historique from './Historique.jsx';
import JournalAudit from './JournalAudit.jsx';

const SOUS_TITRES = {
  TRESORIERE: 'Enregistrez les cotisations et suivez la caisse.',
  PRESIDENTE: 'Supervisez la caisse et consultez le journal d’audit.',
  MEMBRE: 'Voici votre épargne personnelle.',
};

export default function TableauDeBord({ profil }) {
  const estMembre = profil.role === 'MEMBRE';
  const [donnees, setDonnees] = useState(null);
  const [erreur, setErreur] = useState('');
  const [onglet, setOnglet] = useState('historique');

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
      <div className="intro">
        <h2>Bonjour, {profil.nom.split(' ')[0]}</h2>
        <p>{SOUS_TITRES[profil.role]}</p>
      </div>
      <div className="kpis">
        {estMembre && <Kpi principal titre="Mon solde" valeur={fcfa(resume.soldePersonnel)} />}
        <Kpi principal={!estMembre} titre="Solde global de la caisse" valeur={fcfa(resume.soldeGlobal)} />
        <Kpi titre={estMembre ? 'Mes cotisations' : 'Cotisations'} valeur={resume.nombreCotisations} />
        <Kpi titre="Membres actives" valeur={resume.membresActives} />
      </div>
      {profil.role === 'TRESORIERE' && (
        <FormulaireCotisation profil={profil} onEnregistre={charger} />
      )}
      <section className="carte">
        {audit ? (
          <div className="onglets">
            <button aria-pressed={onglet === 'historique'} onClick={() => setOnglet('historique')}>
              Historique des épargnes
            </button>
            <button aria-pressed={onglet === 'audit'} onClick={() => setOnglet('audit')}>
              Journal d’audit
            </button>
          </div>
        ) : (
          <h3>Mes épargnes</h3>
        )}
        {audit && onglet === 'audit'
          ? <JournalAudit lignes={audit} />
          : <Historique lignes={cotisations} />}
      </section>
    </main>
  );
}

function Kpi({ titre, valeur, principal }) {
  return (
    <div className={principal ? 'carte kpi principal' : 'carte kpi'}>
      <span>{titre}</span>
      <strong>{valeur}</strong>
    </div>
  );
}
