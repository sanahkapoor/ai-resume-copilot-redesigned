function ScorePill({ score }) {
  const safeScore = Number.isFinite(Number(score)) ? Number(score) : 0;
  const tone = safeScore >= 8 ? "excellent" : safeScore >= 6 ? "good" : "needs-work";

  return (
    <div className={`ai-score-pill ${tone}`}>
      <span>{safeScore.toFixed(1)}</span>
      <small>/10</small>
    </div>
  );
}

function ListSection({ title, items }) {
  if (!Array.isArray(items) || !items.length) return null;

  return (
    <details className="ai-review-section" open>
      <summary>{title}</summary>
      <ul>
        {items.map((item, idx) => (
          <li key={`${title}-${idx}`}>{item}</li>
        ))}
      </ul>
    </details>
  );
}

export default function AIResumeReview({ review }) {
  if (!review) return null;

  return (
    <section className="panel ai-review-card fade-up">
      <div className="ai-review-head">
        <div>
          <h3>AI Resume Review</h3>
          <p className="ai-review-summary">{review.summary || "AI review is available but summary is missing."}</p>
        </div>
        <ScorePill score={review.score} />
      </div>

      <div className="ai-review-grid">
        <ListSection title="Strengths" items={review.strengths} />
        <ListSection title="Weaknesses" items={review.weaknesses} />
        <ListSection title="Improvements" items={review.improvements} />
      </div>

      {Array.isArray(review.rewritten_points) && review.rewritten_points.length > 0 && (
        <details className="ai-review-section" open>
          <summary>Bullet Point Fixes</summary>
          <div className="rewrite-fixes-grid">
            {review.rewritten_points.map((point, idx) => (
              <article key={`rewrite-${idx}`} className="rewrite-fix-card">
                {point.before ? (
                  <>
                    <p className="rewrite-label">Before</p>
                    <p className="rewrite-before">{point.before}</p>
                  </>
                ) : null}

                <p className="rewrite-label">After</p>
                <p className="rewrite-after">{point.after}</p>

                {point.why ? (
                  <>
                    <p className="rewrite-label">Why this works</p>
                    <p className="rewrite-why">{point.why}</p>
                  </>
                ) : null}
              </article>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}
