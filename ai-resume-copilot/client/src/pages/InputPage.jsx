import { useNavigate } from "react-router-dom";
import UploadForm from "../components/UploadForm";
import { analyzeResume } from "../api/resumeApi";
import { useAppState } from "../context/AppStateContext";

export default function InputPage() {
  const navigate = useNavigate();
  const {
    file,
    setFile,
    jobDescription,
    setJobDescription,
    jobType,
    setJobType,
    minScore,
    setMinScore,
    loading,
    setLoading,
    setResult,
    error,
    setError,
  } = useAppState();

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a resume PDF first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await analyzeResume({
        file,
        jobDescription,
        jobType,
        minScore,
      });

      setResult(data);
      navigate("/results");
    } catch (err) {
      setError(err.message || "Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      {loading && (
        <div className="loading-overlay">
          <div className="loading-card">
            <h3>Analyzing your resume...</h3>
            <p>Building ATS insights, role alignment story, and coach recommendations.</p>
          </div>
        </div>
      )}

      <UploadForm
        file={file}
        setFile={setFile}
        jobDescription={jobDescription}
        setJobDescription={setJobDescription}
        jobType={jobType}
        setJobType={setJobType}
        minScore={minScore}
        setMinScore={setMinScore}
        loading={loading}
        onSubmit={handleAnalyze}
      />

      {error ? <div className="alert error-alert">Error: {error}</div> : null}
    </section>
  );
}
