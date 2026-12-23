import { CalendarCheck, PiggyBank, Users, Landmark, Plus, Coins } from 'lucide-react';
import Carte from '../components/ui/Carte.jsx';
import Kpi from '../components/ui/Kpi.jsx';
import EtatVide from '../components/ui/EtatVide.jsx';
import CourbeSolde from '../components/CourbeSolde.jsx';
import Ronde from '../components/Ronde.jsx';
import Compteur from '../components/Compteur.jsx';
import Repartition from '../components/Repartition.jsx';
import TableCotisations from '../components/TableCotisations.jsx';
import { dateHeure, fcfa, somme } from '../format.js';

const recentes = (lignes) => [...lignes].reverse().slice(0, 5);

export default function Dashboard({ profil, resume, cotisations, audit, membres, naviguer }) {
  const estMembre = profil.role === 'MEMBRE';
  const maintenant = new Date();
  const duMois = cotisations.filter((c) => {
    const d = new Date(c.date);
    return d.getMonth() === maintenant.getMonth() && d.getFullYear() === maintenant.getFullYear();
  });

  // Une MEMBRE ne reçoit que son solde et le total : le reste du groupe reste anonyme.
  const parts = estMembre
    ? [
        { nom: 'Moi', montant: resume.soldePersonnel },
        { nom: 'Le groupement', montant: resume.soldeGlobal - resume.soldePersonnel },
      ]
    : membres.map((m) => ({ nom: m.nom, montant: m.solde }));
  const part = resume.soldeGlobal ? Math.round((resume.soldePersonnel / resume.soldeGlobal) * 100) : 0;

  return (
    <>
      <section className="hero">
        <div>
          <p>{estMembre ? 'Mon épargne' : 'Solde global de la caisse'}</p>
          <strong><Compteur valeur={estMembre ? resume.soldePersonnel : resume.soldeGlobal} /></strong>
          <small>
            {estMembre
              ? `Vous portez ${part} % de la caisse du groupement.`
              : 'Total des épargnes collectées par le groupement.'}
          </small>
        </div>
        {profil.role === 'TRESORIERE' && (
          <button className="btn or" onClick={() => naviguer('cotisations')}><Plus size={18} /> Nouvelle cotisation</button>
        )}
      </section>

      <div className="kpis">
        {estMembre && <Kpi icone={Landmark} titre="Solde global de la caisse" valeur={fcfa(resume.soldeGlobal)} />}
        <Kpi icone={CalendarCheck} titre={estMembre ? 'Versé ce mois-ci' : 'Collecté ce mois-ci'} valeur={fcfa(somme(duMois))} />
        <Kpi icone={PiggyBank} titre={estMembre ? 'Mes cotisations' : 'Cotisations'} valeur={resume.nombreCotisations} />
        <Kpi icone={Coins} titre={estMembre ? 'Mes forfaits de présence' : 'Cumul des forfaits de présence'}
          valeur={fcfa(estMembre ? resume.forfaitsPersonnels : resume.cumulForfaits)} />
        <Kpi icone={Users} titre="Membres actives" valeur={resume.membresActives} />
      </div>

      <div className="grille">
        <Carte titre={estMembre ? 'Mon épargne cumulée' : 'Évolution de la caisse'}>
          <CourbeSolde cotisations={cotisations} />
        </Carte>
        <Carte titre="La ronde de l’épargne">
          <Ronde parts={parts} />
        </Carte>
      </div>

      <Carte titre="Répartition par type">
        <Repartition cotisations={cotisations} />
      </Carte>

      {!estMembre && (
        <Carte titre="Activité récente">
          {audit.length ? (
            <ul className="activites">
              {recentes(audit).map((a) => (
                <li key={a.id}>
                  <span><b>{a.auteur}</b> a enregistré {fcfa(a.montant)} pour {a.membre}</span>
                  <time>{dateHeure(a.date)}</time>
                </li>
              ))}
            </ul>
          ) : <EtatVide titre="Aucune activité" />}
        </Carte>
      )}

      <Carte
        titre={estMembre ? 'Mes dernières transactions' : 'Dernières transactions'}
        action={<button className="lien" onClick={() => naviguer('historique')}>Tout voir</button>}
      >
        <TableCotisations lignes={recentes(cotisations)} />
      </Carte>
    </>
  );
}
