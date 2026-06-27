import { useState } from 'react';
import { matchJobs } from '../api';

const styles = {
  card: {
    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.94), rgba(15, 23, 42, 0.82))',
    border: '1px solid rgba(148, 163, 184, 0.16)',
    borderRadius: '20px',
    boxShadow: '0 26px 54px rgba(2, 6, 23, 0.42)',
    padding: '1.25rem',
    color: '#e2e8f0',
  },
  title: {
    margin: 0,
    fontSize: '2rem',
    letterSpacing: '-0.03em',
    color: '#f8fafc',
  },
  subtitle: {
    margin: '0.5rem 0 0',
    color: '#cbd5e1',
    lineHeight: 1.55,
    maxWidth: '68ch',
  },
  label: {
    display: 'block',
    marginBottom: '0.45rem',
    fontWeight: 700,
    color: '#e2e8f0',
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '0.82rem 0.9rem',
    borderRadius: '14px',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    background: 'rgba(2, 6, 23, 0.52)',
    color: '#e2e8f0',
    fontFamily: 'inherit',
    fontSize: '0.97rem',
  },
  button: {
    border: 0,
    borderRadius: '12px',
    color: '#f8fafc',
    background: 'linear-gradient(120deg, #0f172a, #1d4ed8 60%, #0f766e)',
    padding: '0.78rem 1.15rem',
    cursor: 'pointer',
    fontWeight: 700,
    letterSpacing: '0.02em',
    boxShadow: '0 14px 28px rgba(29, 78, 216, 0.36)',
  },
  buttonSecondary: {
    border: '1px solid rgba(148, 163, 184, 0.18)',
    borderRadius: '12px',
    color: '#e2e8f0',
    background: 'rgba(15, 23, 42, 0.6)',
    padding: '0.72rem 1.1rem',
    cursor: 'pointer',
    fontWeight: 600,
  },
  section: {
    marginTop: '1rem',
    padding: '0.95rem',
    borderRadius: '18px',
    background: 'rgba(2, 6, 23, 0.34)',
    border: '1px solid rgba(148, 163, 184, 0.14)',
  },
  hint: {
    margin: '0.35rem 0 0',
    color: '#94a3b8',
    fontSize: '0.88rem',
  },
  error: {
    marginTop: '0.9rem',
    padding: '0.8rem 0.9rem',
    borderRadius: '14px',
    background: 'rgba(69, 10, 10, 0.6)',
    border: '1px solid rgba(248, 113, 113, 0.3)',
    color: '#fecaca',
  },
  empty: {
    marginTop: '0.9rem',
    padding: '0.9rem',
    borderRadius: '14px',
    border: '1px dashed rgba(148, 163, 184, 0.2)',
    color: '#cbd5e1',
    background: 'rgba(2, 6, 23, 0.28)',
    textAlign: 'center',
  },
  topBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
    alignItems: 'end',
    justifyContent: 'space-between',
  },
  fieldGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.6fr auto auto',
    gap: '0.75rem',
    alignItems: 'end',
    marginTop: '1rem',
  },
  cardsGrid: {
    marginTop: '1rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '0.8rem',
  },
  jobCard: {
    borderRadius: '18px',
    padding: '0.95rem',
    background: 'rgba(15, 23, 42, 0.72)',
    border: '1px solid rgba(148, 163, 184, 0.14)',
    display: 'grid',
    gap: '0.65rem',
  },
  jobTitle: {
    margin: 0,
    fontSize: '1.05rem',
    color: '#f8fafc',
  },
  meta: {
    margin: 0,
    color: '#cbd5e1',
    fontSize: '0.88rem',
  },
  scoreChip: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.2rem 0.55rem',
    borderRadius: '999px',
    fontWeight: 800,
    color: '#dbeafe',
    background: 'rgba(59, 130, 246, 0.16)',
    border: '1px solid rgba(96, 165, 250, 0.24)',
  },
  link: {
    color: '#93c5fd',
    fontWeight: 700,
    textDecoration: 'none',
  },
  chipWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.45rem',
  },
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '999px',
    padding: '0.24rem 0.55rem',
    border: '1px solid rgba(148, 163, 184, 0.18)',
    background: 'rgba(2, 6, 23, 0.4)',
    color: '#e2e8f0',
    fontSize: '0.78rem',
    fontWeight: 600,
  },
  barTrack: {
    width: '100%',
    height: '8px',
    borderRadius: '999px',
    overflow: 'hidden',
    background: 'rgba(148, 163, 184, 0.15)',
  },
  barFill: (score) => ({
    width: `${score}%`,
    height: '100%',
    borderRadius: 'inherit',
    background: score >= 80 ? 'linear-gradient(90deg, #14b8a6, #22c55e)' : score >= 60 ? 'linear-gradient(90deg, #38bdf8, #3b82f6)' : 'linear-gradient(90deg, #f59e0b, #ef4444)',
  }),
};

function parseSkills(text) {
  return text
    .split(/[\n,]/)
    .map((skill) => skill.trim())
    .filter(Boolean)
    .filter((skill, index, arr) => arr.findIndex((item) => item.toLowerCase() === skill.toLowerCase()) === index);
}

export default function Jobs({ autoSkills = [] }) {
  const [skillsInput, setSkillsInput] = useState(autoSkills.join(', '));
  const [minimumScore, setMinimumScore] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFindJobs = async () => {
    const skills = parseSkills(skillsInput);

    if (!skills.length) {
      setError('Please enter at least one skill or load skills from your resume.');
      setJobs([]);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await matchJobs(skills);
      const filteredJobs = (data.jobs || [])
        .map((job) => ({ ...job, score: Number(job.score) || 0 }))
        .filter((job) => job.score >= minimumScore)
        .sort((a, b) => b.score - a.score);

      setJobs(filteredJobs);
    } catch (err) {
      setError(err.message || 'Failed to fetch jobs.');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const applyAutoSkills = () => {
    setSkillsInput(autoSkills.join(', '));
    setError('');
  };

  const hasAutoSkills = autoSkills.length > 0;

  return (
    <section style={styles.card}>
      <div style={styles.topBar}>
        <div>
          <h2 style={styles.title}>Best Fit Jobs</h2>
          <p style={styles.subtitle}>
            Enter your skills manually or use auto-loaded skills from a resume analysis to find the most relevant roles.
          </p>
        </div>
        {hasAutoSkills && (
          <button type="button" onClick={applyAutoSkills} style={styles.buttonSecondary}>
            Use Auto-Loaded Skills
          </button>
        )}
      </div>

      <div style={styles.fieldGrid}>
        <div>
          <label htmlFor="job-skills" style={styles.label}>Skills</label>
          <textarea
            id="job-skills"
            rows={4}
            value={skillsInput}
            onChange={(e) => setSkillsInput(e.target.value)}
            placeholder="e.g. React, Node.js, SQL, Figma"
            style={styles.input}
          />
          <p style={styles.hint}>Tip: separate skills with commas or new lines.</p>
        </div>

        <div>
          <label htmlFor="min-score" style={styles.label}>Minimum Score</label>
          <input
            id="min-score"
            type="number"
            min="0"
            max="100"
            value={minimumScore}
            onChange={(e) => setMinimumScore(Number(e.target.value) || 0)}
            style={styles.input}
          />
          <p style={styles.hint}>Filter out roles below this score.</p>
        </div>

        <button type="button" onClick={handleFindJobs} disabled={loading} style={styles.button}>
          {loading ? 'Finding...' : 'Find Matching Jobs'}
        </button>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {loading && <div style={styles.empty}>Finding matching jobs...</div>}

      {!loading && !error && jobs.length === 0 && (
        <div style={styles.empty}>No jobs found.</div>
      )}

      {!loading && jobs.length > 0 && (
        <div style={styles.cardsGrid}>
          {jobs.map((job) => (
            <article key={`${job.title}-${job.company}`} style={styles.jobCard}>
              <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', gap: '0.5rem' }}>
                <div>
                  <h3 style={styles.jobTitle}>{job.title}</h3>
                  <p style={styles.meta}>{job.company}</p>
                </div>
                <span style={styles.scoreChip}>{job.score}%</span>
              </div>

              <p style={styles.meta}>{job.location}</p>

              <div style={styles.barTrack} aria-label={`Match score ${job.score}%`}>
                <div style={styles.barFill(job.score)} />
              </div>

              <div>
                <span style={{ ...styles.meta, display: 'block', marginBottom: '0.4rem' }}>Match Score</span>
                <strong style={{ color: '#f8fafc' }}>{job.score}%</strong>
              </div>

              <a href={job.link} target="_blank" rel="noreferrer" style={styles.link}>
                Apply Link
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
