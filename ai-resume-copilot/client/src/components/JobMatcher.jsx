export default function JobMatcher({ jobMatches }) {
  if (!jobMatches) return null;

  function tierClass(tier) {
    const t = String(tier || '').toLowerCase();
    if (t.includes('strong')) return 'job-tier-strong';
    if (t.includes('good')) return 'job-tier-good';
    if (t.includes('partial')) return 'job-tier-partial';
    return 'job-tier-stretch';
  }

  const results = jobMatches.results || [];

  return (
    <article className="panel">
      <h3>Job Match Recommendations</h3>
      <p className="ai-summary">
        {jobMatches.summary?.totalReturned || results.length || 0} matching roles found. Top match score:{' '}
        <strong>{jobMatches.summary?.topMatchScore ?? 0}</strong>.
      </p>

      {jobMatches.topMissingSkills?.length > 0 && (
        <>
          <h4>Top Missing Skills</h4>
          <div className="chips-row chips-missing">
            {jobMatches.topMissingSkills.map((item) => (
              <span key={item.skill} className="chip">
                {item.skill}{item.demandCount ? ` · ${item.demandCount}` : ''}
              </span>
            ))}
          </div>
        </>
      )}

      <div className="job-cards">
        {results.slice(0, 3).map((job, idx) => (
          <article key={job.id || idx} className="job-card">
            <div className="job-card-top">
              <div>
                <h4>{job.title}</h4>
                <p>{job.company}{job.location ? ` · ${job.location}` : ''}</p>
              </div>
              <span className={`job-tier ${tierClass(job.tier)}`}>{job.tier || 'Match'}</span>
            </div>

            <div className="job-meta-row">
              {job.type && <span>{job.type}</span>}
              {job.remote !== undefined && <span>{job.remote ? 'Remote' : 'Onsite'}</span>}
              {job.salary && <span>{job.salary}</span>}
              {job.matchScore && <span>Match {job.matchScore}%</span>}
              {job.score && !job.matchScore && <span>Match {job.score}%</span>}
            </div>

            {job.description && <p className="job-description">{job.description}</p>}

            {job.highlights?.length > 0 && (
              <div className="chips-row chips-skill">
                {job.highlights.map((item, i) => (
                  <span key={i} className="chip">{item}</span>
                ))}
              </div>
            )}

            {job.gaps?.length > 0 && (
              <div className="chips-row chips-missing" style={{ marginTop: '0.55rem' }}>
                {job.gaps.slice(0, 4).map((gap, i) => (
                  <span key={i} className="chip">{gap.skill || gap}</span>
                ))}
              </div>
            )}

            <a href={job.applyUrl || job.link || '#'} target="_blank" rel="noreferrer" className="job-link">
              Open Role ↗
            </a>
          </article>
        ))}
      </div>
    </article>
  );
}
