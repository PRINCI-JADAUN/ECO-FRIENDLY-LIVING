import { useState } from 'react';

const SAMPLE_ANSWERS = {
  plastic: 'Use reusable bags, avoid single-use packaging, choose glass or metal containers, and compost food scraps instead of using plastic bags.',
  climate: 'Start with energy-efficient lighting, reduce car travel, eat more plant-based meals, and support renewable energy programs in your community.',
  compost: 'Use a small indoor bin, layer brown and green materials, keep it moist, and turn it weekly. Bokashi works well in apartments.',
  challenge: 'Commit to one habit for 30 days: trash-free lunches, walking instead of driving, or swapping paper towels for cloth.',
};

export default function AiEcoTips() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const quickQuestions = [
    'How can I reduce my plastic waste at home?',
    'What\'s the most impactful change I can make for the climate?',
    'How do I start composting in a small apartment?',
    'Give me a 30-day eco challenge plan',
  ];

  const respond = async (text) => {
    if (!text.trim()) return;
    setLoading(true);
    setAnswer('');
    setHistory((current) => [...current, { role: 'user', content: text }] );
    await new Promise((resolve) => setTimeout(resolve, 300));
    const normalized = text.toLowerCase();
    let reply = SAMPLE_ANSWERS.plastic;
    if (normalized.includes('plastic')) reply = SAMPLE_ANSWERS.plastic;
    else if (normalized.includes('climate')) reply = SAMPLE_ANSWERS.climate;
    else if (normalized.includes('compost')) reply = SAMPLE_ANSWERS.compost;
    else if (normalized.includes('challenge')) reply = SAMPLE_ANSWERS.challenge;
    else reply = 'Focus on one meaningful change this week, then build on it. Small wins create lasting habits.';
    setAnswer(reply);
    setHistory((current) => [...current, { role: 'assistant', content: reply }]);
    setLoading(false);
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f0fdf4 100%)', borderRadius: 16, padding: '28px 32px', border: '1px solid #b7dfc9' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <span style={{ fontSize: 28 }}>🤖</span>
        <div>
          <h3 style={{ margin: 0, color: '#1a2e22', fontSize: 20 }}>EcoGuide AI</h3>
          <p style={{ margin: 0, color: '#4a7c5e', fontSize: 13 }}>Quick eco advice based on common habits</p>
        </div>
      </div>

      {history.length > 0 && (
        <div style={{ maxHeight: 300, overflowY: 'auto', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {history.map((item, index) => (
            <div key={index} style={{
              alignSelf: item.role === 'user' ? 'flex-end' : 'flex-start',
              background: item.role === 'user' ? '#2d6a4f' : '#fff',
              color: item.role === 'user' ? '#fff' : '#1a2e22',
              padding: '10px 16px',
              borderRadius: 14,
              maxWidth: '85%',
              fontSize: 14,
              lineHeight: 1.6,
              border: item.role === 'assistant' ? '1px solid #d0e8d8' : 'none',
              whiteSpace: 'pre-wrap',
            }}>
              {item.content}
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', background: '#fff', padding: '10px 16px', borderRadius: 14, border: '1px solid #d0e8d8', color: '#4a7c5e', fontSize: 14 }}>
              🌿 Thinking...
            </div>
          )}
        </div>
      )}

      {history.length === 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '16px 0' }}>
          {quickQuestions.map((question) => (
            <button key={question} onClick={() => respond(question)} style={{ background: '#fff', border: '1px solid #b7dfc9', borderRadius: 20, padding: '7px 14px', fontSize: 12, color: '#2d6a4f', cursor: 'pointer', fontWeight: 500 }}>
              {question}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && respond(question)}
          placeholder="Ask about composting, solar, diet, transport..."
          style={{ flex: 1, minWidth: 220, padding: '10px 16px', borderRadius: 30, border: '1px solid #b7dfc9', fontSize: 14, background: '#fff', outline: 'none', color: '#1a2e22' }}
        />
        <button onClick={() => respond(question)} disabled={loading || !question.trim()} style={{ padding: '10px 22px', background: loading ? '#aaa' : '#2d6a4f', color: '#fff', border: 'none', borderRadius: 30, fontWeight: 700, cursor: loading ? 'default' : 'pointer', fontSize: 14 }}>
          {loading ? '...' : 'Ask'}
        </button>
      </div>
    </div>
  );
}
