import { useCallback, useEffect, useState } from 'react';
import Espace from './layout/Espace.jsx';
import Login from './pages/Login.jsx';
import { appelApi, jeton, quandSessionExpire } from './api.js';

export default function App() {
  const [profil, setProfil] = useState(null);
  const [verification, setVerification] = useState(Boolean(jeton.lire()));

  const fermerSession = useCallback(() => { jeton.oublier(); setProfil(null); }, []);
  useEffect(() => { quandSessionExpire(fermerSession); }, [fermerSession]);

  // Au rechargement de la page, le serveur confirme qui est connectée.
  useEffect(() => {
    if (!jeton.lire()) return;
    appelApi('/auth/me').then(setProfil).catch(fermerSession).finally(() => setVerification(false));
  }, [fermerSession]);

  async function deconnecter() {
    try { await appelApi('/auth/logout', undefined, 'POST'); } catch { /* on ferme quand même */ }
    fermerSession();
  }

  if (verification) return <p className="chargement" role="status">Chargement…</p>;
  if (!profil) return <Login onConnexion={setProfil} />;
  return <Espace key={profil.id} profil={profil} onDeconnexion={deconnecter} />;
}
