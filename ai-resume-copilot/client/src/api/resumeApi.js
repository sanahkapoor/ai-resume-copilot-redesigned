const API_URL = import.meta.env.VITE_API_URL || '';

async function parseResponse(response) {
  const contentType = response.headers.get('content-type') || '';
  const rawText = await response.text();
  let data = null;
  if (contentType.includes('application/json')) {
    try { data = rawText ? JSON.parse(rawText) : {}; } catch { data = null; }
  }
  if (!response.ok) {
    const message = data?.error || data?.message || rawText || 'Request failed';
    throw new Error(message.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
  }
  if (data !== null) return data;
  try { return rawText ? JSON.parse(rawText) : {}; } catch {
    throw new Error('Server returned an unexpected non-JSON response.');
  }
}

export async function analyzeResume({ file, jobDescription, jobType, minScore }) {
  const formData = new FormData();
  formData.append('resume', file);
  formData.append('jobDescription', jobDescription || '');
  formData.append('jobType', jobType || 'hybrid');
  formData.append('minScore', String(minScore ?? 35));
  const response = await fetch(`${API_URL}/api/analyze`, { method: 'POST', body: formData });
  return parseResponse(response);
}

export async function rewriteBullet(bullet, jobContext) {
  const response = await fetch(`${API_URL}/api/rewrite`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bullet, jobContext }),
  });
  const raw = await parseResponse(response);
  return raw.data || raw;
}

export async function matchJobs(skills) {
  const response = await fetch(`${API_URL}/api/jobs/match`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ skills }),
  });
  return parseResponse(response);
}

export async function coachChat(payload) {
  const response = await fetch(`${API_URL}/api/coach/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
}

export async function startInterview(payload) {
  const response = await fetch(`${API_URL}/api/coach/interview/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
}

export async function answerInterview(payload) {
  const response = await fetch(`${API_URL}/api/coach/interview/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
}
