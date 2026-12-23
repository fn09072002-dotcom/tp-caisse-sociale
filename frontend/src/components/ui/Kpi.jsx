export default function Kpi({ titre, valeur, detail, icone: Icone, principal }) {
  return (
    <div className={`carte kpi ${principal ? 'principal' : ''}`}>
      <div className="kpi-tete"><span>{titre}</span><i><Icone size={18} /></i></div>
      <strong>{valeur}</strong>
      {detail && <small>{detail}</small>}
    </div>
  );
}
