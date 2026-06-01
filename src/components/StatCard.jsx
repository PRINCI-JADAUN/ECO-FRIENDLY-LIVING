export default function StatCard({ icon, label, value, sub, color = '#2d6a4f' }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e0ede6',
      borderRadius: 12,
      padding: '20px 22px',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      borderLeft: `4px solid ${color}`,
    }}>
      <div style={{ fontSize: 22 }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color: '#1a2e22', fontFamily: 'Space Grotesk, sans-serif' }}>{value}</div>
      <div style={{ fontSize: 13, color: '#4a7c5e', fontWeight: 600 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: '#888' }}>{sub}</div>}
    </div>
  );
}
