export default function ProgressBar({ value, max, color = '#2d6a4f' }) {
  const width = `${Math.min(100, (value / max) * 100)}%`;
  return (
    <div style={{ background: '#e8f5e9', borderRadius: 99, height: 8, overflow: 'hidden' }}>
      <div style={{ width, height: '100%', background: color, borderRadius: 99, transition: 'width 0.5s ease' }} />
    </div>
  );
}
