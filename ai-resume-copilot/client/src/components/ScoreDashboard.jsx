import AIResumeReview from './AIResumeReview.jsx';

export default function ScoreDashboard({ result }) {
  const advanced = result?.advancedScoring;
  const analysis = result?.analysis;
  const aiAnalysis = result?.aiAnalysis;
  const aiResumeReview = result?.aiResumeReview;
  const keywordSuggestions = result?.keywordSuggestions;
  const aiInsights = result?.aiInsights;

  const score = advanced?.atsScore ?? analysis?.atsScore ?? 0;
  const scoreColor = score >= 75 ? '#1D9E75' : score >= 50 ? '#EF9F27' : '#E24B4A';
  const narrative = buildNarrative({ analysis, advanced });

  return (
    <div className="dashboard">
      <div className="score-hero">
        <div className="score-circle" style={{ borderColor: scoreColor }}>
          <span style={{ color: scoreColor }}>{score}</span>
          <small>/100</small>
        </div>
        <div>
          <p>{advanced?.grade?.advice || analysis?.summary || 'No summary available yet.'}</p>
          <p className="score-human-line">{narrative.main}</p>
        </div>
      </div>

      <section className="panel-section narrative-section">
        <h3>What these results mean</h3>
        <p>{narrative.alignment}</p>
        <p>{narrative.keyword}</p>
        <p>{narrative.nextMove}</p>
      </section>

      <AIResumeReview review={aiResumeReview} />

      {aiInsights && (
        <section className="panel-section">
          <h3>AI Insights</h3>
          {aiInsights.summary && <p style={{ color: 'var(--text-soft)', margin: '0 0 0.7rem' }}>{aiInsights.summary}</p>}
          {Array.isArray(aiInsights.priorityActions) && aiInsights.priorityActions.length > 0 && (
            <>
              <h4 style={{ margin: '0 0 0.4rem', color: 'var(--text-strong)' }}>Priority Actions</h4>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--text-soft)' }}>
                {aiInsights.priorityActions.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </>
          )}
        </section>
      )}

      {aiAnalysis?.skillGaps?.length > 0 && (
        <section className="panel-section">
          <h3>Skill gaps</h3>
          <div className="gap-grid">
            {aiAnalysis.skillGaps.map((gap, index) => (
              <div key={`${gap.skill}-${index}`} className={`gap-card ${gap.importance || 'recommended'}`}>
                <div className="gap-header">
                  <strong>{gap.skill}</strong>
                  <span className="badge">{gap.importance || 'recommended'}</span>
                </div>
                <p>{gap.suggestion}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {keywordSuggestions && (
        <section className="panel-section">
          <h3>Keywords to add</h3>
          {keywordSuggestions.critical?.length > 0 && (
            <>
              <p className="label" style={{ margin: '0 0 0.35rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Critical</p>
              <div className="keyword-list">
                {keywordSuggestions.critical.map((k) => <span key={k} className="keyword critical">{k}</span>)}
              </div>
            </>
          )}
          {keywordSuggestions.recommended?.length > 0 && (
            <>
              <p className="label" style={{ margin: '0.6rem 0 0.35rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Recommended</p>
              <div className="keyword-list">
                {keywordSuggestions.recommended.map((k) => <span key={k} className="keyword recommended">{k}</span>)}
              </div>
            </>
          )}
          {keywordSuggestions.niceToHave?.length > 0 && (
            <>
              <p className="label" style={{ margin: '0.6rem 0 0.35rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Nice to Have</p>
              <div className="keyword-list">
                {keywordSuggestions.niceToHave.map((k) => <span key={k} className="keyword recommended" style={{ opacity: 0.7 }}>{k}</span>)}
              </div>
            </>
          )}
          {keywordSuggestions.reasoning && (
            <p className="reasoning">{keywordSuggestions.reasoning}</p>
          )}
        </section>
      )}

      {advanced?.breakdown && (
        <section className="panel-section">
          <h3>Signal breakdown</h3>
          <div className="signal-summary-grid">
            {Object.entries(advanced.breakdown).map(([key, value]) => (
              <div key={key} className="signal-summary-card">
                <div className="signal-summary-header">
                  <strong>{formatSignal(key)}</strong>
                  <span>{value.rawScore ?? value.score ?? 0}%</span>
                </div>
                <div className="signal-track">
                  <div className="signal-fill" style={{ width: `${value.rawScore ?? value.score ?? 0}%` }} />
                </div>
                <p>Weight: {value.weight}% · Points: {value.weightedScore ?? 0}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(analysis?.matchedKeywords?.length > 0 || analysis?.missingKeywords?.length > 0) && (
        <section className="panel-section">
          <h3>Keyword coverage</h3>
          <div className="keywords-grid">
            <div>
              <h4 style={{ margin: '0 0 0.45rem', color: 'var(--text-strong)' }}>Matched</h4>
              <div className="chips-row chips-match">
                {(analysis.matchedKeywords || []).slice(0, 20).map((k) => (
                  <span key={k} className="chip">{k}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ margin: '0 0 0.45rem', color: 'var(--text-strong)' }}>Missing</h4>
              <div className="chips-row chips-missing">
                {(analysis.missingKeywords || []).slice(0, 20).map((k) => (
                  <span key={k} className="chip">{k}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function formatSignal(signal) {
  const labels = {
    keywordDensity: 'Keyword Density',
    cosineSimilarity: 'Cosine Similarity',
    sectionComplete: 'Section Completeness',
    actionVerbStrength: 'Action Verb Strength',
    quantification: 'Quantification',
    seniorityAlignment: 'Seniority Alignment',
  };
  return labels[signal] || signal.replace(/([A-Z])/g, ' $1').trim();
}

function buildNarrative({ analysis, advanced }) {
  const similarity = analysis?.matchPercentage || 0;
  const keywordMatch = analysis?.keywordMatchScore || 0;
  const missingCount = analysis?.missingKeywords?.length || 0;
  const grade = advanced?.grade?.label || 'Developing';

  let alignment = 'Your resume is not yet aligned strongly enough with the target role. The relevance signal is currently weak and may be screened out early.';
  if (similarity >= 70) {
    alignment = 'Your resume is strongly aligned to the role intent, and recruiters will likely see a clear fit in your profile direction.';
  } else if (similarity >= 45) {
    alignment = 'Your resume shows partial alignment to this role, but stronger role-specific examples are needed to make the fit obvious.';
  }

  let keyword = `You are still missing ${missingCount} important role-specific terms, which weakens ATS discoverability and recruiter confidence.`;
  if (keywordMatch >= 70) {
    keyword = 'Your keyword coverage is healthy, which helps ATS systems classify your profile as relevant for this role family.';
  } else if (keywordMatch >= 45) {
    keyword = `Your keyword coverage is moderate. Closing the top ${Math.min(5, missingCount)} missing terms should improve ranking and clarity.`;
  }

  const nextMove = `Current grade is ${grade}. Prioritize measurable impact bullets and direct evidence that maps to the job requirements.`;

  return {
    main: `This resume currently reads as ${grade.toLowerCase()} for the target role. Focus on clearer impact and closer role-language alignment.`,
    alignment,
    keyword,
    nextMove,
  };
}
