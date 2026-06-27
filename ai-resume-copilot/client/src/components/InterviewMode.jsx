import { useState } from 'react';
import { answerInterview, startInterview } from '../api/index.js';

export default function InterviewMode({ resumeText, jobRole }) {
  const [started, setStarted] = useState(false);
  const [coachIntro, setCoachIntro] = useState('');
  const [question, setQuestion] = useState('');
  const [focusArea, setFocusArea] = useState('');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [warning, setWarning] = useState('');

  const handleStart = async () => {
    if (!jobRole.trim()) return;
    setLoading(true);
    setWarning('');
    try {
      const data = await startInterview({ resumeText, jobRole });
      setCoachIntro(data.coachIntro || 'Let us begin your interview simulation.');
      setQuestion(data.question || 'Tell me about yourself.');
      setFocusArea(data.focusArea || 'General');
      if (data.warning) setWarning(data.warning);
      setStarted(true);
      setFeedback(null);
      setHistory([]);
      setAnswer('');
    } catch (err) {
      setCoachIntro(`Could not start interview mode: ${err.message}`);
      setStarted(false);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim() || !question.trim()) return;
    setLoading(true);
    setWarning('');
    try {
      const data = await answerInterview({
        resumeText,
        jobRole,
        currentQuestion: question,
        answer,
        history,
      });

      const nextHistory = [
        ...history,
        { role: 'assistant', content: question },
        { role: 'user', content: answer },
      ].slice(-10);

      setHistory(nextHistory);
      setFeedback(data);
      setQuestion(data.nextQuestion || 'Can you walk me through your strongest project?');
      setAnswer('');
      if (data.warning) setWarning(data.warning);
    } catch (err) {
      setFeedback({
        feedback: `Could not evaluate your answer: ${err.message}`,
        score: 0,
        idealAnswerTip: 'Try again with a structured STAR answer.',
        nextQuestion: question,
        isComplete: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel interview-mode-card fade-up">
      <div className="interview-head">
        <h3>Interactive Interview Mode</h3>
        <p>Practice one question at a time and get immediate coaching feedback.</p>
      </div>

      {warning && <div className="alert warning-alert" style={{ marginTop: '0.6rem' }}>⚠ {warning}</div>}

      {!started ? (
        <div className="interview-start-wrap">
          <button type="button" onClick={handleStart} disabled={loading || !jobRole.trim()}>
            {loading ? 'Preparing...' : 'Start Interview Session'}
          </button>
          {!jobRole.trim() && (
            <p className="no-data">Add a job description first to enable role-specific questions.</p>
          )}
        </div>
      ) : (
        <div className="interview-live">
          <article className="interview-bubble assistant">
            <span>Coach</span>
            <p>{coachIntro}</p>
          </article>

          <article className="interview-bubble assistant question">
            <span>Question · {focusArea || 'Focus'}</span>
            <p>{question}</p>
          </article>

          <textarea
            rows={5}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your interview answer here..."
          />

          <button type="button" onClick={submitAnswer} disabled={loading || !answer.trim()}>
            {loading ? 'Evaluating...' : 'Submit Answer'}
          </button>

          {feedback && (
            <article className="interview-feedback">
              <h4>Coach Feedback</h4>
              <p>{feedback.feedback}</p>
              <div className="interview-feedback-meta">
                <span>Answer score: <strong>{feedback.score}/10</strong></span>
                {feedback.idealAnswerTip && <span>Tip: {feedback.idealAnswerTip}</span>}
              </div>
              {feedback.isComplete && (
                <p style={{ marginTop: '0.6rem', color: '#86efac', fontWeight: 600 }}>
                  ✓ Interview session complete. Great work!
                </p>
              )}
            </article>
          )}
        </div>
      )}
    </section>
  );
}
