import { useEffect, useRef } from 'react';

// <dialog> natif : focus piégé et touche Échap gérés par le navigateur.
export default function Confirmation({ titre, lignes, envoi, onConfirmer, onAnnuler }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);

  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); if (!envoi) onAnnuler(); }}>
      <h2>{titre}</h2>
      <p>Une cotisation validée ne peut plus être modifiée.</p>
      <dl>
        {lignes.map(([nom, valeur]) => <div key={nom}><dt>{nom}</dt><dd>{valeur}</dd></div>)}
      </dl>
      <div className="actions">
        <button className="btn secondaire" onClick={onAnnuler} disabled={envoi}>Annuler</button>
        <button className="btn" onClick={onConfirmer} disabled={envoi}>{envoi ? 'Envoi…' : 'Confirmer'}</button>
      </div>
    </dialog>
  );
}
