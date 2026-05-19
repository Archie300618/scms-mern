const fetch = require('node-fetch');

const SYSTEM = `You are an AI assistant for a municipal complaint portal. Given a complaint, respond with STRICT JSON:
{"priority":"Low|Medium|High|Critical","department":"...","summary":"...","response":"..."}.
Examples: water leakage -> Water Department; electricity outage -> Electricity Department (High); garbage -> Sanitation Department.`;

function ruleBasedFallback({ title = '', description = '', category = '' }) {
  const t = (title + ' ' + description + ' ' + category).toLowerCase();
  let department = 'General Services', priority = 'Medium';
  if (/water|leak|pipe/.test(t)) department = 'Water Department';
  else if (/electric|power|outage|voltage/.test(t)) { department = 'Electricity Department'; priority = 'High'; }
  else if (/garbage|trash|sanit|waste/.test(t)) department = 'Sanitation Department';
  else if (/road|pothole|traffic/.test(t)) department = 'Public Works';
  else if (/fire|emergenc|accident/.test(t)) { department = 'Emergency Services'; priority = 'Critical'; }
  return {
    priority,
    department,
    summary: (description || title).slice(0, 160),
    response: `Thank you for reporting this issue. Your complaint has been routed to the ${department} and will be addressed based on ${priority.toLowerCase()} priority.`
  };
}

async function callOpenAI(payload) {
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: JSON.stringify(payload) }
      ]
    })
  });
  if (!r.ok) throw new Error('OpenAI ' + r.status);
  const data = await r.json();
  return JSON.parse(data.choices[0].message.content);
}

async function callGemini(payload) {
  const key = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: SYSTEM + '\n\nComplaint: ' + JSON.stringify(payload) + '\n\nReturn only JSON.' }] }]
    })
  });
  if (!r.ok) throw new Error('Gemini ' + r.status);
  const data = await r.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const m = text.match(/\{[\s\S]*\}/);
  return JSON.parse(m ? m[0] : '{}');
}

exports.analyzeComplaint = async (payload) => {
  try {
    if (process.env.AI_PROVIDER === 'gemini' && process.env.GEMINI_API_KEY) return await callGemini(payload);
    if (process.env.OPENAI_API_KEY) return await callOpenAI(payload);
  } catch (e) { console.warn('AI provider failed, falling back:', e.message); }
  return ruleBasedFallback(payload);
};
