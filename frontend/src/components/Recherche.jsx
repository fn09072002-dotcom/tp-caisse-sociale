import { Search } from 'lucide-react';

export default function Recherche({ valeur, onChange, libelle }) {
  return (
    <div className="recherche">
      <Search size={17} />
      <input type="search" aria-label={libelle} placeholder={libelle} value={valeur} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
