export default function SavedRewriteBullets({ bullets = [] }) {
  if (!Array.isArray(bullets) || bullets.length === 0) return null;

  return (
    <section className="panel saved-rewrites-card fade-up">
      <div className="saved-rewrites-head">
        <div>
          <p className="saved-rewrites-kicker">Saved Rewrite Panel</p>
          <h3>Rewritten Bullets Saved to Your Draft</h3>
        </div>
        <div className="rewrite-suggestions-badge">{bullets.length} saved</div>
      </div>

      <div className="saved-rewrites-grid">
        {bullets.map((bullet, index) => (
          <article key={`${bullet.improved}-${index}`} className="saved-rewrite-card">
            <p className="rewrite-label">Improved</p>
            <p className="rewrite-improved">{bullet.improved}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
