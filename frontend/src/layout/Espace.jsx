import { useCallback, useState } from 'react';
import { CircleAlert, RotateCw } from 'lucide-react';
import Sidebar from './Sidebar.jsx';
import Toast from '../components/ui/Toast.jsx';
import Squelette from '../components/ui/Squelette.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import Cotisations from '../pages/Cotisations.jsx';
import Membres from '../pages/Membres.jsx';
import Historique from '../pages/Historique.jsx';
import Audit from '../pages/Audit.jsx';
import Parametres from '../pages/Parametres.jsx';
import { useDonnees } from '../useDonnees.js';
import { PAGES, ROLES } from '../roles.js';

const VUES = {
  dashboard: Dashboard, cotisations: Cotisations, membres: Membres,
  historique: Historique, audit: Audit, parametres: Parametres,
};

export default function Espace({ profil, onChangerProfil }) {
  const [page, setPage] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const { donnees, erreur, charger } = useDonnees(profil);
  const fermerToast = useCallback(() => setToast(null), []);
  const pages = PAGES.filter((p) => p.roles.includes(profil.role));
  const Vue = VUES[page];

  return (
    <div className="app">
      <Sidebar pages={pages} page={page} onNaviguer={(p) => { setPage(p); setToast(null); }} profil={profil} onChangerProfil={onChangerProfil} />
      <main>
        <header className="entete">
          <div>
            <h1>{pages.find((p) => p.id === page).titre}</h1>
            <p>Bonjour {profil.nom.split(' ')[0]}, voici la caisse du groupement.</p>
          </div>
          <span className="badge or">{ROLES[profil.role]}</span>
        </header>

        {erreur && (
          <div className="alerte" role="alert">
            <CircleAlert size={18} /> {erreur}
            <button className="btn secondaire" onClick={charger}><RotateCw size={15} /> Réessayer</button>
          </div>
        )}

        {donnees ? (
          <div className="page" key={page}>
            <Vue {...donnees} profil={profil} naviguer={setPage} recharger={charger} notifier={setToast} />
          </div>
        ) : !erreur && <Squelette />}
      </main>
      <Toast toast={toast} onFermer={fermerToast} />
    </div>
  );
}
