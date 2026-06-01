export default function ChallengesPage({ challenges, joinedChallenges, onJoin, points }) {
  return (
    <section style={{ maxWidth: 1000, margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: 32, margin: 0 }}>🏆 Eco Challenges</h1>
        <div style={{ background: '#e8f5e9', borderRadius: 20, padding: '10px 20px', fontSize: 16, fontWeight: 700, color: '#1a5c2a' }}>Your Points: {points} 🏅</div>
      </div>
      <p style={{ color: '#4a7c5e', marginBottom: 28 }}>Complete challenges, earn points, and inspire others.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
        {challenges.map((challenge) => {
          const joined = joinedChallenges.includes(challenge.id);
          return (
            <div key={challenge.id} style={{ background: '#fff', borderRadius: 16, padding: '24px 22px', border: `2px solid ${joined ? '#2d6a4f' : '#d0e8d8'}`, position: 'relative' }}>
              {joined && <div style={{ position: 'absolute', top: 14, right: 14, background: '#2d6a4f', color: '#fff', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>✓ JOINED</div>}
              <div style={{ fontSize: 36, marginBottom: 12 }}>{challenge.icon}</div>
              <h3 style={{ margin: '0 0 8px', fontSize: 17 }}>{challenge.title}</h3>
              <p style={{ color: '#555', fontSize: 13, lineHeight: 1.5, margin: '0 0 14px' }}>{challenge.desc}</p>
              <div style={{ display: 'flex', gap: 10, fontSize: 12, color: '#888', marginBottom: 16, flexWrap: 'wrap' }}>
                <span>⏱ {challenge.duration}</span>
                <span>👥 {challenge.participants.toLocaleString()} participants</span>
                <span>⚡ +{challenge.points} pts</span>
              </div>
              <button onClick={() => onJoin(challenge.id, challenge.points)} disabled={joined} style={{ width: '100%', padding: '11px', background: joined ? '#d4edda' : 'linear-gradient(135deg, #1a5c2a, #2d8a50)', color: joined ? '#1a5c2a' : '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: joined ? 'default' : 'pointer', fontSize: 14 }}>
                {joined ? `✅ Joined (+${challenge.points} pts earned!)` : `Join Challenge · +${challenge.points} pts`}
              </button>
            </div>
          );
        })}
      </div>
      {joinedChallenges.length > 0 && (
        <div style={{ marginTop: 36, background: 'linear-gradient(135deg, #e8f5e9, #f0fdf4)', borderRadius: 16, padding: '28px 32px', border: '1px solid #b7dfc9' }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 20 }}>🌟 Your Progress</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 42, fontWeight: 800, color: '#1a5c2a', fontFamily: 'Space Grotesk, sans-serif' }}>{points} pts</div>
            <div>
              <div style={{ fontSize: 14, color: '#4a7c5e' }}>{joinedChallenges.length} challenge{joinedChallenges.length > 1 ? 's' : ''} joined</div>
              <div style={{ fontSize: 13, color: '#888' }}>{5 - joinedChallenges.length} more to unlock Gold Badge 🥇</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
