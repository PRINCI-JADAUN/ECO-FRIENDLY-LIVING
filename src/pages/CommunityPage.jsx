import Badge from '../components/Badge.jsx';

export default function CommunityPage({ posts }) {
  return (
    <section style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px' }}>
      <h1 style={{ fontSize: 32, marginBottom: 6 }}>💬 Community Forum</h1>
      <p style={{ color: '#4a7c5e', marginBottom: 28 }}>Connect with eco-conscious members worldwide.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {posts.map((post) => (
          <div key={post.id} style={{ background: '#fff', borderRadius: 14, padding: '20px 24px', border: '1px solid #d0e8d8' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#2d6a4f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{post.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{post.author}</span>
                    <Badge color={post.category === 'Energy' ? 'orange' : 'green'}>{post.category}</Badge>
                  </div>
                  <span style={{ fontSize: 12, color: '#888' }}>{post.time}</span>
                </div>
                <h4 style={{ margin: '0 0 8px', fontSize: 16, color: '#1a2e22' }}>{post.topic}</h4>
                <p style={{ color: '#555', fontSize: 13, lineHeight: 1.6, margin: '0 0 12px' }}>{post.content}</p>
                <div style={{ display: 'flex', gap: 16, fontSize: 13, color: '#888' }}>
                  <span>💬 {post.replies} replies</span>
                  <span>👁 {post.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 28, background: '#fff', borderRadius: 14, padding: '24px', border: '1px solid #d0e8d8' }}>
        <h3 style={{ margin: '0 0 14px', fontSize: 16 }}>Start a New Discussion</h3>
        <input placeholder="What's on your eco-mind?" style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #d0e8d8', fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
          <button style={{ background: '#2d6a4f', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 24px', fontWeight: 700, cursor: 'pointer' }}>Post</button>
        </div>
      </div>
    </section>
  );
}
