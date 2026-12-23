import { Inbox } from 'lucide-react';

export default function EtatVide({ titre, texte }) {
  return (
    <div className="vide">
      <Inbox size={32} />
      <strong>{titre}</strong>
      {texte && <p>{texte}</p>}
    </div>
  );
}
