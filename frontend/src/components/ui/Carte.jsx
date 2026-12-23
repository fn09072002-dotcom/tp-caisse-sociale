export default function Carte({ titre, action, children, className = '' }) {
  return (
    <section className={`carte ${className}`}>
      {(titre || action) && <div className="carte-tete"><h2>{titre}</h2>{action}</div>}
      {children}
    </section>
  );
}
