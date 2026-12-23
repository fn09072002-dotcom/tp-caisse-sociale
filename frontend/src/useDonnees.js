import { useCallback, useEffect, useState } from 'react';
import { appelApi } from './api.js';

// Charge uniquement ce que le rôle a le droit de demander.
export function useDonnees(profil) {
  const [donnees, setDonnees] = useState(null);
  const [erreur, setErreur] = useState('');

  const charger = useCallback(async () => {
    const bureau = profil.role !== 'MEMBRE';
    try {
      const [resume, cotisations, audit, membres] = await Promise.all([
        appelApi('/resume', profil.id),
        appelApi('/cotisations', profil.id),
        bureau ? appelApi('/audit', profil.id) : [],
        bureau ? appelApi('/membres', profil.id) : [],
      ]);
      setDonnees({ resume, cotisations, audit, membres });
      setErreur('');
    } catch (e) {
      setErreur(e.message);
    }
  }, [profil.id, profil.role]);

  useEffect(() => { charger(); }, [charger]);

  return { donnees, erreur, charger };
}
