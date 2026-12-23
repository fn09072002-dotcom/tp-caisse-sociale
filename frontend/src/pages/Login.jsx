import { useState } from 'react';
import { CircleAlert, LogIn } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import { appelApi, jeton } from '../api.js';

const DEMO = [
  { identifiant: 'mariama@femmes-espoir.sn', libelle: 'Trésorière' },
  { identifiant: 'aminata@femmes-espoir.sn', libelle: 'Présidente' },
  { identifiant: 'awa@femmes-espoir.sn', libelle: 'Membre' },
];
// Défini dans frontend/.env (ignoré par Git). Démo de cours uniquement.
const MOT_DE_PASSE_DEMO = import.meta.env.VITE_DEMO_PASSWORD ?? '';

export default function Login({ onConnexion }) {
  const [identifiant, setIdentifiant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  async function connecter(e) {
    e.preventDefault();
    setEnvoi(true);
    setErreur('');
    try {
      const { token, utilisateur } = await appelApi('/auth/login', { identifiant, motDePasse });
      jeton.garder(token);
      onConnexion(utilisateur);
    } catch (err) {
      setErreur(err.message);
      setEnvoi(false);
    }
  }

  return (
    <main className="login">
      <section className="login-visuel">
        <Logo />
        <div>
          <h1>Notre épargne, notre force.</h1>
          <p>La caisse sociale du groupement, simple, transparente et protégée.</p>
        </div>
      </section>

      <section className="login-form">
        <h2>Connexion</h2>
        <form onSubmit={connecter}>
          <label>E-mail ou téléphone
            <input autoComplete="username" value={identifiant} onChange={(e) => setIdentifiant(e.target.value)} />
          </label>
          <label>Mot de passe
            <input type="password" autoComplete="current-password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
          </label>
          {erreur && <p className="alerte" role="alert"><CircleAlert size={18} /> {erreur}</p>}
          <button className="btn" disabled={envoi}><LogIn size={17} /> {envoi ? 'Connexion…' : 'Se connecter'}</button>
        </form>

        <div className="demo">
          <p>Mode démo cours</p>
          <div>
            {DEMO.map((d) => (
              <button type="button" key={d.identifiant}
                onClick={() => { setIdentifiant(d.identifiant); setMotDePasse(MOT_DE_PASSE_DEMO); setErreur(''); }}>
                {d.libelle}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
