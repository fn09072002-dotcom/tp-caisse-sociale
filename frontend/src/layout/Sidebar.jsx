import { LogOut } from 'lucide-react';
import Avatar from '../components/ui/Avatar.jsx';
import Logo from '../components/Logo.jsx';
import { ROLES } from '../roles.js';

export default function Sidebar({ pages, page, onNaviguer, profil, onDeconnexion }) {
  return (
    <aside className="sidebar">
      <Logo />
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
        <button className="deconnexion" onClick={onDeconnexion}><LogOut size={16} /> Se déconnecter</button>
      </div>
    </aside>
  );
}
