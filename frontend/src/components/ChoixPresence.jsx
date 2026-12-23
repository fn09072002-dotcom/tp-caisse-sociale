// Affichage seulement : le forfait qui compte est recalculé par le serveur.
export const FORFAITS = { PRESENT: 100, ABSENT: 300 };
export const PRESENCE = { PRESENT: 'Présente', ABSENT: 'Absente' };

export default function ChoixPresence({ valeur, onChange }) {
  return (
    <fieldset className="presence">
      <legend>Présence à la réunion</legend>
      {Object.entries(PRESENCE).map(([statut, libelle]) => (
        <label key={statut}>
          <input type="radio" name="presence" checked={valeur === statut} onChange={() => onChange(statut)} />
          {libelle} <small>+{FORFAITS[statut]} FCFA</small>
        </label>
      ))}
    </fieldset>
  );
}
