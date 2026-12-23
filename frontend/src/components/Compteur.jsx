import { useEffect, useState } from 'react';
import { fcfa } from '../format.js';

// Le montant « monte » jusqu'à sa valeur à l'affichage.
export default function Compteur({ valeur }) {
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [affiche, setAffiche] = useState(reduit ? valeur : 0);

  useEffect(() => {
    if (reduit) { setAffiche(valeur); return; }
    let image;
    const debut = performance.now();
    const avancer = (t) => {
      const p = Math.min((t - debut) / 900, 1);
      setAffiche(Math.round(valeur * (1 - (1 - p) ** 3)));
      if (p < 1) image = requestAnimationFrame(avancer);
    };
    image = requestAnimationFrame(avancer);
    return () => cancelAnimationFrame(image);
  }, [valeur, reduit]);

  return <span aria-label={fcfa(valeur)}>{fcfa(Math.max(affiche, 0))}</span>;
}
