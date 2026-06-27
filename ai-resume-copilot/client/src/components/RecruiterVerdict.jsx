import { useMemo, useState } from "react";

function buildVerdict(result) {
  const atsScore = Number(result?.advancedScoring?.atsScore ?? result?.analysis?.atsScore ?? 0);
  const coachScore = Number(result?.aiResumeReview?.score ?? 0) * 10;
  const keywordCoverage = Number(result?.analysis?.keywordMatchScore ?? 0);
  const missingCount = Array.isArray(result?.analysis?.missingKeywords) ? result.analysis.missingKeywords.length : 0;

  const composite = Math.round((atsScore * 0.6) + (coachScore * 0.25) + (keywordCoverage * 0.15));

  if (composite >= 72) {
    return {
      label: "Shortlistable with improvements",
      tone: "positive",
      note:
        "A recruiter would likely keep this in the running. Tighten a few bullets, reduce keyword gaps, and this becomes interview-ready.",
      detail: `Strong enough to get a second look. You still have ${missingCount} keyword gap${missingCount === 1 ? "" : "s"}, but the profile already has real signal.`,
    };
  }

  return {
    label: "Needs improvement before applying",
    tone: "warning",
    note:
      "The profile needs clearer role fit and stronger proof of impact before it is ready for most recruiter screens.",
    detail: `Right now the resume is reading as a maybe. Close the top ${Math.max(3, Math.min(7, missingCount || 4))} gaps and rewrite low-impact bullets before applying.`,
  };
}

export default function RecruiterVerdict({ result }) {
  const verdict = useMemo(() => buildVerdict(result), [result]);
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="panel recruiter-verdict-card fade-up">
      <div className="recruiter-verdict-head">
        <div>
          <p className="recruiter-verdict-kicker">Recruiter Verdict</p>
          <h3>Quick human-style hiring read</h3>
        </div>
        <button
          type="button"
          className="verdict-button"
          onClick={() => setRevealed((prev) => !prev)}
          aria-pressed={revealed}
        >
          {revealed ? "Hide Verdict" : "Get Verdict"}
        </button>
      </div>

      <div className={`verdict-pill ${verdict.tone}`}>
        {verdict.label}
      </div>

      {revealed ? (
        <div className="recruiter-verdict-body">
          <p className="recruiter-verdict-note">{verdict.note}</p>
          <p className="recruiter-verdict-detail">{verdict.detail}</p>
        </div>
      ) : (
        <p className="recruiter-verdict-hint">Tap the button to see the quick recruiter take.</p>
      )}
    </section>
  );
}
