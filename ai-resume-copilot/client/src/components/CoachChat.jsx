import { useMemo, useState } from 'react';
import { coachChat } from '../api/index.js';

export default function CoachChat({ context, seedMessage }) {
  const [messages, setMessages] = useState(() => [
    { role: 'assistant', content: seedMessage || 'I reviewed your resume and I am ready to coach you.' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const history = useMemo(
    () => messages.map((m) => ({ role: m.role, content: m.content })),
    [messages]
  );

  const sendMessage = async (text) => {
    const message = String(text || '').trim();
    if (!message || loading) return;

    setMessages((prev) => [...prev, { role: 'user', content: message }]);
    setInput('');
    setLoading(true);

    try {
      const data = await coachChat({
        message,
        history,
        resumeText: context.resumeText || '',
        jobRole: context.jobRole || '',
        analysisSummary: context.analysisSummary || '',
        reviewSummary: context.reviewSummary || '',
      });

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply || 'I could not generate a response yet.' },
      ]);
      setSuggestions(Array.isArray(data.suggestedFollowUps) ? data.suggestedFollowUps : []);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', content: `I hit an issue: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <section className="panel coach-chat-card fade-up">
      <div className="coach-chat-head">
        <h3>Ask Your AI Career Coach</h3>
        <p>Ask anything about resume positioning, impact bullets, projects, and interview prep.</p>
      </div>

      <div className="coach-chat-stream">
        {messages.map((msg, idx) => (
          <article key={`msg-${idx}`} className={`coach-msg ${msg.role}`}>
            <span className="coach-role">{msg.role === 'assistant' ? 'Coach' : 'You'}</span>
            <p>{msg.content}</p>
          </article>
        ))}
        {loading && (
          <article className="coach-msg assistant">
            <span className="coach-role">Coach</span>
            <p>Thinking through your resume context...</p>
          </article>
        )}
      </div>

      {suggestions.length > 0 && (
        <div className="coach-suggestions">
          {suggestions.map((item, idx) => (
            <button key={`suggest-${idx}`} type="button" onClick={() => sendMessage(item)}>
              {item}
            </button>
          ))}
        </div>
      )}

      <form className="coach-chat-form" onSubmit={handleSubmit}>
        <textarea
          rows={3}
          placeholder="Ask: How can I explain my projects better for this role?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          {loading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </section>
  );
}
