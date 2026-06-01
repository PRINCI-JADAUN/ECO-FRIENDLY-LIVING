import Badge from '../components/Badge.jsx';

export default function HomePage({ articles, onSelectArticle, setPage }) {
  const featured = articles.filter((article) => article.featured);

  return (
    <div>
      <section style={{ position: 'relative', background: 'linear-gradient(160deg, #0d3320 0%, #1a2e2a 45%, #2d8a50 100%)', color: '#fff', padding: '80px 24px 90px', textAlign: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.06) 0%, transparent 40%)' }} />
        <div style={{ position: 'relative', maxWidth: 860, margin: '0 auto' }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>🌍</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 58px)', fontWeight: 900, letterSpacing: -2, margin: '0 0 18px', lineHeight: 1.1, fontFamily: 'Space Grotesk, sans-serif' }}>
            Live Green.<br />
            <span style={{ color: '#7fe3a8' }}>Think Sustainable.</span>
          </h1>
          <p style={{ fontSize: 19, opacity: 0.88, maxWidth: 600, margin: '0 auto 34px', lineHeight: 1.6 }}>
            Your complete platform for eco-friendly living — articles, tools, community, and challenges to make sustainability simple.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setPage('learn')} style={{ background: '#7fe3a8', color: '#0d3320', border: 'none', borderRadius: 30, padding: '14px 32px', fontWeight: 800, fontSize: 16, cursor: 'pointer' }}>Explore Articles</button>
            <button onClick={() => setPage('tools')} style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.4)', borderRadius: 30, padding: '14px 32px', fontWeight: 700, cursor: 'pointer' }}>Try Our Tools</button>
          </div>
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 48, flexWrap: 'wrap' }}>
            {['48K+', '🌳 34K', '1,240t', '89K'].map((value, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk, sans-serif' }}>{value}</div>
                <div style={{ fontSize: 13, opacity: 0.7 }}>{['Community Members', 'Trees Planted', 'CO₂ Saved', 'Challenges Done'][index]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 28, margin: '0 0 8px' }}>🔥 Trending Articles</h2>
            <p style={{ color: '#4a7c5e', margin: 0 }}>Most-read guides this week</p>
          </div>
          <button onClick={() => setPage('learn')} style={{ background: '#2d6a4f', color: '#fff', border: 'none', borderRadius: 24, padding: '12px 20px', cursor: 'pointer', fontSize: 14, fontWeight: 700 }}>View All Articles</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20, marginTop: 24 }}>
          {featured.map((article) => (
            <div key={article.id} onClick={() => onSelectArticle(article)} style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', border: '1px solid #d0e8d8', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={(event) => (event.currentTarget.style.transform = 'translateY(-3px)')} onMouseOut={(event) => (event.currentTarget.style.transform = 'translateY(0)')}>
              <div style={{ background: 'linear-gradient(135deg, #1a5c2a, #2d8a50)', height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>{article.img}</div>
              <div style={{ padding: '18px 20px' }}>
                <div style={{ marginBottom: 8 }}><Badge color={article.category === 'Energy' ? 'orange' : article.category === 'Waste' ? 'green' : 'blue'}>{article.category}</Badge></div>
                <h3 style={{ margin: '0 0 10px', fontSize: 16, lineHeight: 1.4 }}>{article.title}</h3>
                <p style={{ color: '#555', fontSize: 13, lineHeight: 1.6, margin: '0 0 14px' }}>{article.content.slice(0, 100)}...</p>
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: '#888' }}>
                  <span>👁 {article.reads.toLocaleString()}</span>
                  <span>❤️ {article.likes}</span>
                  <span>📅 {article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'linear-gradient(135deg, #e8f5e9, #f0fdf4)', borderRadius: 20, padding: '48px', margin: '0 24px 40px', border: '1px solid #b7dfc9' }}>
        <h2 style={{ textAlign: 'center', fontSize: 28, margin: '0 0 10px' }}>Why Eco-Friendly Living Matters</h2>
        <p style={{ textAlign: 'center', color: '#4a7c5e', marginBottom: 36 }}>The urgency is real — and so is the opportunity.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
          {[
            { icon: '🌡️', title: 'Climate Emergency', desc: 'Global temps have risen 1.2°C since pre-industrial times. Every fraction of a degree matters.' },
            { icon: '🗑️', title: 'Waste Crisis', desc: 'Only 9% of plastic ever produced has been recycled. 8M tonnes enter our oceans annually.' },
            { icon: '🌲', title: 'Deforestation', desc: 'We lose forests the size of a football field every second. Biodiversity depends on trees.' },
            { icon: '💡', title: 'Energy Transition', desc: 'Renewables are now cheaper than coal in most markets. The transition is not just possible — it’s profitable.' },
          ].map((item) => (
            <div key={item.title} style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{item.icon}</div>
              <h4 style={{ margin: '0 0 8px', fontSize: 16 }}>{item.title}</h4>
              <p style={{ color: '#4a7c5e', fontSize: 13, lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
