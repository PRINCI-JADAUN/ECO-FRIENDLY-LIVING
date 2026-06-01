import { useState } from 'react';
import Badge from '../components/Badge.jsx';

export default function LearnPage({ articles, categories, onSelectArticle }) {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? articles : articles.filter((article) => article.category === filter);

  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
      <h1 style={{ fontSize: 32, marginBottom: 6 }}>📚 Learning Hub</h1>
      <p style={{ color: '#4a7c5e', marginBottom: 28 }}>Expert guides and practical tips for sustainable living.</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
        {categories.map((category) => (
          <button key={category} onClick={() => setFilter(category)} style={{ padding: '8px 18px', background: filter === category ? '#2d6a4f' : '#fff', color: filter === category ? '#fff' : '#2d6a4f', border: `1px solid ${filter === category ? '#2d6a4f' : '#b7dfc9'}`, borderRadius: 24, cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
            {category}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {filtered.map((article) => (
          <div key={article.id} onClick={() => onSelectArticle(article)} style={{ background: '#fff', borderRadius: 14, border: '1px solid #d0e8d8', overflow: 'hidden', cursor: 'pointer', transition: 'box-shadow 0.2s' }} onMouseOver={(event) => (event.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)')} onMouseOut={(event) => (event.currentTarget.style.boxShadow = 'none')}>
            <div style={{ background: 'linear-gradient(135deg, #0d3320, #1a5c2a)', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>{article.img}</div>
            <div style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <Badge color={article.category === 'Energy' ? 'orange' : article.category === 'Waste' ? 'green' : article.category === 'Lifestyle' ? 'purple' : article.category === 'Food' ? 'blue' : 'gray'}>{article.category}</Badge>
                {article.featured && <span style={{ fontSize: 11, color: '#e65100', fontWeight: 700 }}>⭐ FEATURED</span>}
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 15, lineHeight: 1.4 }}>{article.title}</h3>
              <p style={{ color: '#555', fontSize: 13, lineHeight: 1.5, margin: '0 0 12px' }}>{article.content.slice(0, 90)}...</p>
              <div style={{ display: 'flex', gap: 10, fontSize: 12, color: '#888' }}>
                <span>👁 {article.reads.toLocaleString()}</span>
                <span>❤️ {article.likes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
