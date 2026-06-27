import { useState } from "react";

export default function UploadForm({
	file,
	setFile,
	jobDescription,
	setJobDescription,
	jobType,
	setJobType,
	minScore,
	setMinScore,
	loading,
	onSubmit,
}) {
	const [dragActive, setDragActive] = useState(false);

	const handleSelectedFile = (selectedFile) => {
		if (!selectedFile) return;
		setFile(selectedFile);
	};

	return (
		<section className="hero-card fade-up">
			<p className="eyebrow">Interview Readiness Platform</p>
			<h1>AI Resume Analyser</h1>
			<p className="hero-copy">
				Upload your resume, map it against a target role, and get hiring-grade
				signal analysis, keyword intelligence, and AI coaching in one flow.
			</p>

			<div className="input-grid">
				<label className="field-label" htmlFor="resume-file">Resume PDF</label>
				<input
					id="resume-file"
					type="file"
					accept=".pdf"
					onChange={(e) => handleSelectedFile(e.target.files?.[0])}
					className="file-input-hidden"
				/>
				<label
					htmlFor="resume-file"
					className={`upload-dropzone ${dragActive ? "drag-active" : ""}`}
					onDragOver={(e) => {
						e.preventDefault();
						setDragActive(true);
					}}
					onDragLeave={() => setDragActive(false)}
					onDrop={(e) => {
						e.preventDefault();
						setDragActive(false);
						handleSelectedFile(e.dataTransfer?.files?.[0]);
					}}
				>
					<span className="upload-icon" aria-hidden="true">📄</span>
					<div className="upload-content">
						<strong>Upload Resume</strong>
						<span>Click to browse or drag and drop your PDF</span>
						{file ? <small>Selected: {file.name}</small> : <small>No file selected yet</small>}
					</div>
				</label>

				<label className="field-label" htmlFor="job-description">Job Description</label>
				<textarea
					id="job-description"
					value={jobDescription}
					onChange={(e) => setJobDescription(e.target.value)}
					rows={8}
					placeholder="Paste job description here for ATS scoring"
					className="job-textarea"
				/>

				<div className="filter-grid">
					<div>
						<label className="field-label" htmlFor="job-type">Job Type</label>
						<select
							id="job-type"
							value={jobType}
							onChange={(e) => setJobType(e.target.value)}
							className="select-input"
						>
							<option value="hybrid">Hybrid</option>
							<option value="remote">Remote</option>
							<option value="onsite">Onsite</option>
						</select>
					</div>

					<div>
						<label className="field-label" htmlFor="min-score">Minimum Score</label>
						<input
							id="min-score"
							type="number"
							min="0"
							max="100"
							value={minScore}
							onChange={(e) => setMinScore(Number(e.target.value) || 0)}
							className="number-input"
						/>
					</div>
				</div>

				<button onClick={onSubmit} disabled={loading} className="analyze-btn">
					{loading ? "Analyzing..." : "Upload And Analyze"}
				</button>
			</div>
		</section>
	);
}

