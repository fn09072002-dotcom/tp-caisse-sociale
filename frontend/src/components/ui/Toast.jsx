import { useEffect } from 'react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';

export default function Toast({ toast, onFermer }) {
  useEffect(() => {
    if (toast?.type !== 'succes') return; // une erreur reste affichée jusqu'à fermeture
    const minuteur = setTimeout(onFermer, 5000);
    return () => clearTimeout(minuteur);
  }, [toast, onFermer]);

  if (!toast) return null;
  const Icone = toast.type === 'succes' ? CircleCheck : CircleAlert;
  return (
    <div className={`toast ${toast.type}`} role={toast.type === 'succes' ? 'status' : 'alert'}>
      <Icone size={20} />
      <span>{toast.texte}</span>
      <button onClick={onFermer} aria-label="Fermer"><X size={16} /></button>
    </div>
  );
}
