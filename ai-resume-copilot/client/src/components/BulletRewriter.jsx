import { useState } from 'react';
import { rewriteBullet } from '../api/resumeApi.js';

export default function BulletRewriter({ jobContext }) {
  const [bullet, setBullet] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRewrite = async () => {
    if (!bullet.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await rewriteBullet(bullet, jobContext || '');
      setResult(data);
    } catch (e) {
      setError(e.message || 'Failed to rewrite bullet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel rewrite-card fade-up">
      <h3 style={{ margin: '0 0 0.55rem', color: 'var(--text-strong)' }}>AI Bullet Point Rewriter</h3>
      <p style={{ margin: '0 0 0.7rem', color: 'var(--text-soft)' }}>Paste a weak bullet point and get an ATS-optimized rewrite instantly.</p>

      <div className="bullet-rewriter">
        <textarea
          value={bullet}
          onChange={e => setBullet(e.target.value)}
          placeholder="e.g. Worked on React website for company"
          rows={3}
        />
        <button
          className="analyze-btn rewrite-btn"
          onClick={handleRewrite}
          disabled={loading || !bullet.trim()}
        >
          {loading ? 'Rewriting...' : 'Rewrite with AI'}
        </button>
      </div>

      {error && <p className="alert error-alert" style={{ marginTop: '0.7rem' }}>{error}</p>}

      {result && (
        <div className="rewrite-output">
          <h4>Result</h4>
          {result.mode === 'fallback' && (
            <p className="rewrite-warning">⚠ Fallback mode — configure OPENAI_API_KEY for full AI rewrites.</p>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '0.8rem', alignItems: 'start', marginBottom: '0.7rem' }}>
            <div>
              <p className="rewrite-label">Before</p>
              <p className="rewrite-text" style={{ color: 'var(--text-soft)' }}>{bullet}</p>
            </div>
            <div style={{ color: 'var(--text-dim)', fontSize: '1.4rem', paddingTop: '1.2rem' }}>→</div>
            <div>
              <p className="rewrite-label">After</p>
              <p className="rewrite-text" style={{ color: 'var(--text-strong)', fontWeight: 600 }}>{result.rewritten}</p>
              <button
                className="rewrite-copy-btn"
                onClick={() => navigator.clipboard.writeText(result.rewritten)}
              >
                Copy
              </button>
            </div>
          </div>
          {Array.isArray(result.improvements) && result.improvements.length > 0 && (
            <div className="chips-row chips-skill" style={{ marginBottom: '0.5rem' }}>
              {result.improvements.map((imp, i) => <span key={i} className="chip">{imp}</span>)}
            </div>
          )}
          {Array.isArray(result.keywords_added) && result.keywords_added.length > 0 && (
            <div>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.84rem' }}>Keywords added: </span>
              <div className="chips-row chips-match" style={{ marginTop: '0.3rem', display: 'inline-flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {result.keywords_added.map(k => <span key={k} className="chip">{k}</span>)}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
