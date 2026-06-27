import { useState } from "react";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="rewrite-copy-btn" onClick={handleCopy}>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function ResumeRewriteSuggestions({ suggestions = [], onSaveAll, savedSuggestions = [] }) {
  const hasSuggestions = Array.isArray(suggestions) && suggestions.length > 0;

  const handleCopyAll = async () => {
    if (!hasSuggestions) return;

    const mergedText = suggestions.map((item) => item.improved).join("\n");

    try {
      await navigator.clipboard.writeText(mergedText);
    } catch {
      return;
    }
  };

  return (
    <section className="panel rewrite-suggestions-card fade-up">
      <div className="rewrite-suggestions-head">
        <div>
          <p className="rewrite-suggestions-kicker">AI Rewrite Engine</p>
          <h3>Resume Rewrite Suggestions</h3>
          <p className="rewrite-suggestions-summary">
            These are the weakest bullets your resume can upgrade first. The improved versions are written to sound like real industry resumes.
          </p>
        </div>
        <div className="rewrite-suggestions-actions">
          <div className="rewrite-suggestions-badge">{hasSuggestions ? `${suggestions.length} rewrites` : "No rewrites yet"}</div>
          {hasSuggestions && (
            <div className="rewrite-suggestions-inline-actions">
              <button type="button" className="rewrite-copy-btn" onClick={handleCopyAll}>
                Copy All
              </button>
              {onSaveAll ? (
                <button type="button" className="rewrite-copy-btn" onClick={() => onSaveAll(suggestions)}>
                  Save All
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {hasSuggestions ? (
        <div className="rewrite-suggestions-grid">
          {suggestions.map((item, index) => (
            <article key={`${item.original}-${index}`} className="rewrite-suggestion-card">
              <div className="rewrite-suggestion-row">
                <span className="rewrite-suggestion-label">Original</span>
                <CopyButton text={item.original} />
              </div>
              <p className="rewrite-original">{item.original}</p>

              <div className="rewrite-suggestion-row">
                <span className="rewrite-suggestion-label highlight">Improved</span>
                <CopyButton text={item.improved} />
              </div>
              <p className="rewrite-improved">{item.improved}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rewrite-empty-state">
          <p>
            Resume rewrite suggestions will appear here after analysis. If OpenAI is unavailable,
            a local rewrite mode will still generate useful upgrades from your resume text.
          </p>
          {savedSuggestions.length > 0 ? (
            <p className="rewrite-empty-note">You already saved {savedSuggestions.length} rewritten bullets below.</p>
          ) : null}
        </div>
      )}
    </section>
  );
}
