export default function Badge({ children, color = 'green' }) {
  const colors = {
    green: '#1a5c2a',
    blue: '#0c3d6e',
    orange: '#7a3b00',
    purple: '#3d1a6e',
    red: '#6e1a1a',
    gray: '#3d3d3d',
  };
  const backgrounds = {
    green: '#d4edda',
    blue: '#cce5ff',
    orange: '#fff3cd',
    purple: '#e8d5f5',
    red: '#f8d7da',
    gray: '#e9ecef',
  };

  return (
    <span style={{
      background: backgrounds[color],
      color: colors[color],
      padding: '4px 12px',
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: 0.4,
      textTransform: 'uppercase',
      fontFamily: 'Space Mono, monospace',
    }}>
      {children}
    </span>
  );
}
