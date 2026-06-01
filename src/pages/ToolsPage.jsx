import CarbonCalculator from '../components/CarbonCalculator.jsx';
import AiEcoTips from '../components/AiEcoTips.jsx';

export default function ToolsPage() {
  return (
    <section style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px' }}>
      <h1 style={{ fontSize: 32, marginBottom: 6 }}>🔧 Interactive Tools</h1>
      <p style={{ color: '#4a7c5e', marginBottom: 36 }}>Practical calculators and eco guidance for your everyday choices.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <CarbonCalculator />
        <AiEcoTips />
        <div style={{ background: '#fff', borderRadius: 16, padding: '28px 32px', border: '1px solid #d0e8d8' }}>
          <h3 style={{ margin: '0 0 6px' }}>♻️ Recycling Guide</h3>
          <p style={{ color: '#4a7c5e', fontSize: 14, marginBottom: 20 }}>What goes where?</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { bin: '🔵 Blue Bin', items: ['Cardboard', 'Paper', 'Plastic bottles', 'Aluminium cans', 'Glass jars'] },
              { bin: '🟢 Green Bin', items: ['Food scraps', 'Yard waste', 'Coffee grounds', 'Eggshells', 'Tea bags'] },
              { bin: '🔴 Red Bin', items: ['Batteries', 'Electronics', 'Paint cans', 'Fluorescent bulbs', 'Motor oil'] },
              { bin: '⚫ Black Bin', items: ['Nappies', 'Broken glass', 'Ceramics', 'Polystyrene', 'Wax paper'] },
            ].map((block) => (
              <div key={block.bin} style={{ background: '#f8faf9', borderRadius: 12, padding: '16px' }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>{block.bin}</div>
                {block.items.map((item) => (
                  <div key={item} style={{ fontSize: 12, color: '#555', padding: '2px 0' }}>• {item}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
