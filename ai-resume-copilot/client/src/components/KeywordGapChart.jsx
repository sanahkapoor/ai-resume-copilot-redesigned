export default function KeywordGapChart({ matchedKeywords = [], missingKeywords = [] }) {
	const total = matchedKeywords.length + missingKeywords.length;
	const matchedPct = total ? Math.round((matchedKeywords.length / total) * 100) : 0;
	const missingPct = 100 - matchedPct;

	return (
		<article className="panel-section">
			<h3>Keyword Coverage</h3>
			<div className="coverage-bar" aria-label="keyword coverage">
				<span className="coverage-fill matched" style={{ width: `${matchedPct}%` }} />
				<span className="coverage-fill missing" style={{ width: `${missingPct}%` }} />
			</div>
			<div className="coverage-legend">
				<span><strong>{matchedKeywords.length}</strong> matched</span>
				<span><strong>{missingKeywords.length}</strong> missing</span>
			</div>
		</article>
	);
}

