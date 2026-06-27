import { useNavigate } from "react-router-dom";
import CoachChat from "../components/CoachChat";
import { useAppState } from "../context/AppStateContext";

export default function CoachPage() {
  const navigate = useNavigate();
  const { result, jobDescription } = useAppState();

  if (!result) {
    return (
      <section className="page-section">
        <article className="panel empty-page-card">
          <h3>Coach Context Missing</h3>
          <p>Analyze your resume first so the AI coach can give context-aware advice.</p>
          <div className="action-row">
            <button type="button" className="analyze-btn" onClick={() => navigate("/")}>
              Analyze Resume First
            </button>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="page-section">
      <CoachChat
        seedMessage={result.aiResumeReview?.summary}
        context={{
          resumeText: result.resumeTextForAI || result.preview || "",
          jobRole: jobDescription,
          analysisSummary: result.analysis?.summary || "",
          reviewSummary: result.aiResumeReview?.summary || "",
        }}
      />
    </section>
  );
}
