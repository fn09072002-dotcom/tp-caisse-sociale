export default function Squelette() {
  return (
    <div className="page" role="status" aria-label="Chargement">
      <div className="kpis">{[1, 2, 3, 4].map((i) => <div key={i} className="squelette" />)}</div>
      <div className="squelette grand" />
    </div>
  );
}
