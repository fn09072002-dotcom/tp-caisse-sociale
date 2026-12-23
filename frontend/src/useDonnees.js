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
        appelApi('/resume'),
        appelApi('/cotisations'),
        bureau ? appelApi('/audit') : [],
        bureau ? appelApi('/membres') : [],
      ]);
      setDonnees({ resume, cotisations, audit, membres });
      setErreur('');
    } catch (e) {
      setErreur(e.message);
    }
  }, [profil.role]);

  useEffect(() => { charger(); }, [charger]);

  return { donnees, erreur, charger };
}
