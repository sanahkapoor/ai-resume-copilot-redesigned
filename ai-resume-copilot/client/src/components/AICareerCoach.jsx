function renderList(items) {
  if (!Array.isArray(items) || !items.length) return <p className="no-data">No insights yet.</p>;
  return (
    <ul>
      {items.slice(0, 3).map((item, idx) => (
        <li key={`${item}-${idx}`}>{item}</li>
      ))}
    </ul>
  );
}

export default function AICareerCoach({ review, analysis }) {
  if (!review) return null;

  const alignmentNarrative =
    (analysis?.matchPercentage ?? 0) < 40
      ? "Your resume currently reads as only partially aligned for this target role. The core issue is not potential, it is positioning and clarity of impact for role-specific outcomes."
      : "Your resume is directionally aligned with this role, but a stronger narrative around measurable impact will make your profile much more interview-worthy.";

  return (
    <section className="panel ai-career-coach-card fade-up">
      <div className="coach-hero-row">
        <div>
          <p className="coach-eyebrow">AI Career Coach</p>
          <h3>Here is how a recruiter would read your resume</h3>
          <p className="coach-human-summary">{review.summary}</p>
        </div>
        <div className="coach-score">
          <span>{Number(review.score || 0).toFixed(1)}</span>
          <small>Coach score / 10</small>
        </div>
      </div>

      <article className="coach-narrative-card">
        <h4>Role Alignment Story</h4>
        <p>{alignmentNarrative}</p>
      </article>

      <div className="coach-insights-grid">
        <article className="coach-insight-card">
          <h4>Your strongest signals</h4>
          {renderList(review.strengths)}
        </article>

        <article className="coach-insight-card">
          <h4>What is holding you back</h4>
          {renderList(review.weaknesses)}
        </article>

        <article className="coach-insight-card">
          <h4>What to improve first</h4>
          {renderList(review.improvements)}
        </article>
      </div>
    </section>
  );
}
