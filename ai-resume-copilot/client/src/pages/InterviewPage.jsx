import { useNavigate } from "react-router-dom";
import InterviewMode from "../components/InterviewMode";
import { useAppState } from "../context/AppStateContext";

export default function InterviewPage() {
  const navigate = useNavigate();
  const { result, jobDescription } = useAppState();

  if (!result) {
    return (
      <section className="page-section">
        <article className="panel empty-page-card">
          <h3>Interview Mode Not Ready</h3>
          <p>Start with resume analysis so interview questions are personalized to your profile.</p>
          <div className="action-row">
            <button type="button" className="analyze-btn" onClick={() => navigate("/")}>
              Go To Input
            </button>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="page-section">
      <InterviewMode
        resumeText={result.resumeTextForAI || result.preview || ""}
        jobRole={jobDescription}
      />
    </section>
  );
}
