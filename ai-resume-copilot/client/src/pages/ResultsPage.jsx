import { useNavigate } from 'react-router-dom';
import AICareerCoach from '../components/AICareerCoach.jsx';
import ScoreDashboard from '../components/ScoreDashboard.jsx';
import JobMatcher from '../components/JobMatcher.jsx';
import KeywordGapChart from '../components/KeywordGapChart.jsx';
import ResumeRewriteSuggestions from '../components/ResumeRewriteSuggestions.jsx';
import SavedRewriteBullets from '../components/SavedRewriteBullets.jsx';
import RecruiterVerdict from '../components/RecruiterVerdict.jsx';
import BulletRewriter from '../components/BulletRewriter.jsx';
import { useAppState } from '../context/AppStateContext.jsx';

export default function ResultsPage() {
  const navigate = useNavigate();
  const { result, jobDescription, savedRewriteBullets, setSavedRewriteBullets } = useAppState();

  if (!result) {
    return (
      <section className="page-section">
        <article className="panel empty-page-card">
          <h3>No Analysis Yet</h3>
          <p>Run a resume analysis first to view ATS insights, AI review, and recommendations.</p>
          <div className="action-row">
            <button type="button" className="analyze-btn" onClick={() => navigate('/')}>
              Go To Input
            </button>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="page-section">
      <AICareerCoach review={result.aiResumeReview} analysis={result.analysis} />

      <RecruiterVerdict result={result} />

      <div className="results-actions panel">
        <h3>Next Step</h3>
        <p>Move into conversation mode to get deeper, personalized guidance.</p>
        <div className="action-row">
          <button type="button" className="analyze-btn" onClick={() => navigate('/coach')}>
            Ask AI Career Coach
          </button>
          <button type="button" className="analyze-btn" onClick={() => navigate('/interview')}>
            Start Interview
          </button>
        </div>
      </div>

      <ScoreDashboard result={result} />

      <BulletRewriter jobContext={jobDescription} />

      <ResumeRewriteSuggestions
        suggestions={result.aiResumeRewriteSuggestions || []}
        savedSuggestions={savedRewriteBullets}
        onSaveAll={(items) => setSavedRewriteBullets(items || [])}
      />

      <SavedRewriteBullets bullets={savedRewriteBullets} />

      <KeywordGapChart
        matchedKeywords={result.analysis?.matchedKeywords || []}
        missingKeywords={result.analysis?.missingKeywords || []}
      />

      {result.aiWarning && (
        <div className="alert warning-alert">
          ⚠ {result.aiWarning}
        </div>
      )}

      <JobMatcher jobMatches={result.jobMatches} />
    </section>
  );
}
