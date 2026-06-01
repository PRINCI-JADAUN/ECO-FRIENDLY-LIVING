export default function ArticleModal({ article, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 18, padding: '36px 40px', maxWidth: 680, width: '100%', maxHeight: '80vh', overflow: 'auto', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 20, background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#888' }}>✕</button>
        <div style={{ fontSize: 40, marginBottom: 12 }}>{article.img}</div>
        <div style={{ marginBottom: 10, fontWeight: 700, color: '#1a5c2a' }}>{article.category}</div>
        <h2 style={{ margin: '0 0 10px', fontSize: 24, lineHeight: 1.3 }}>{article.title}</h2>
        <p style={{ color: '#555', lineHeight: 1.8, marginBottom: 20 }}>{article.content}</p>
        <div style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 14, color: '#888' }}>📅 {article.date}</span>
          <span style={{ fontSize: 14, color: '#888' }}>👁 {article.reads.toLocaleString()} reads</span>
          <span style={{ fontSize: 14, color: '#888' }}>❤️ {article.likes} likes</span>
        </div>
      </div>
    </div>
  );
}
