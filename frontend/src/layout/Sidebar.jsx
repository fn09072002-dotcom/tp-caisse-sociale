import Avatar from '../components/ui/Avatar.jsx';
import { PROFILS, ROLES } from '../roles.js';

export default function Sidebar({ pages, page, onNaviguer, profil, onChangerProfil }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#c9a24b" />
          <path d="M20 31C11 26 9 18 11 11c7 1 10 7 9 20Zm0 0c9-5 11-13 9-20-7 1-10 7-9 20Z" fill="#0f3d30" />
        </svg>
        <div><strong>Femmes Espoir</strong><small>Caisse Sociale</small></div>
      </div>

      <nav aria-label="Menu principal">
        {pages.map(({ id, titre, icone: Icone }) => (
          <button key={id} aria-current={page === id ? 'page' : undefined} onClick={() => onNaviguer(id)}>
            <Icone size={18} /> <span>{titre}</span>
          </button>
        ))}
      </nav>

      <div className="profil">
        <Avatar nom={profil.nom} />
        <div><strong>{profil.nom}</strong><small>{ROLES[profil.role]}</small></div>
        <label>
          Profil de démonstration
          <select value={profil.id} onChange={(e) => onChangerProfil(e.target.value)}>
            {PROFILS.map((p) => <option key={p.id} value={p.id}>{p.nom} — {ROLES[p.role]}</option>)}
          </select>
        </label>
      </div>
    </aside>
  );
}
