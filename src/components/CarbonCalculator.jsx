import { useState } from 'react';
import ProgressBar from './ProgressBar.jsx';

const sliders = [
  { key: 'car', label: '🚗 Car miles/year', min: 0, max: 30000, step: 500 },
  { key: 'flights', label: '✈️ Flights/year', min: 0, max: 20, step: 1 },
  { key: 'meat', label: '🥩 Meat meals/week', min: 0, max: 21, step: 1 },
  { key: 'electricity', label: '⚡ kWh/month', min: 0, max: 2000, step: 50 },
  { key: 'shopping', label: '🛍️ Shopping $/month', min: 0, max: 2000, step: 50 },
];

export default function CarbonCalculator() {
  const [values, setValues] = useState({ car: 12000, flights: 2, meat: 4, electricity: 800, shopping: 500 });

  const total = (
    values.car * 0.00021 +
    values.flights * 0.255 +
    values.meat * 0.0027 * 52 +
    values.electricity * 0.00043 * 12 +
    values.shopping * 0.0004 * 12
  ).toFixed(2);

  const avg = 16;
  const pct = Math.min(100, ((total / avg) * 100).toFixed(0));
  const color = total < 8 ? '#2d6a4f' : total < 12 ? '#f9a825' : '#c62828';

  return (
    <div style={{ background: '#f0faf4', borderRadius: 16, padding: '28px 32px', border: '1px solid #b7dfc9' }}>
      <h3 style={{ margin: '0 0 6px', color: '#1a2e22', fontSize: 20 }}>🧮 Carbon Footprint Calculator</h3>
      <p style={{ margin: '0 0 22px', color: '#4a7c5e', fontSize: 14 }}>Adjust sliders to estimate your annual CO₂ footprint</p>
      <div style={{ display: 'grid', gap: 16 }}>
        {sliders.map((slider) => (
          <div key={slider.key}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <label style={{ fontSize: 13, color: '#2d6a4f', fontWeight: 600 }}>{slider.label}</label>
              <span style={{ fontSize: 13, color: '#555', fontFamily: 'monospace' }}>{values[slider.key].toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={values[slider.key]}
              onChange={(event) => setValues((current) => ({ ...current, [slider.key]: Number(event.target.value) }))}
              style={{ width: '100%', accentColor: '#2d6a4f' }}
            />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, background: '#fff', borderRadius: 12, padding: '20px 24px', border: `2px solid ${color}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: 13, color: '#777', marginBottom: 4 }}>Your Annual Footprint</div>
            <div style={{ fontSize: 38, fontWeight: 800, color, fontFamily: 'Space Grotesk, sans-serif' }}>{total} <span style={{ fontSize: 16 }}>tonnes CO₂</span></div>
            <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>Global average: {avg} tonnes · Paris target: 2.5 tonnes</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 40, fontWeight: 800, color }}>{pct}%</div>
            <div style={{ fontSize: 12, color: '#888' }}>of avg person</div>
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <ProgressBar value={Number(total)} max={avg * 1.5} color={color} />
        </div>
        <div style={{ marginTop: 12, fontSize: 12, color: '#4a7c5e' }}>
          {Number(total) < 5
            ? '🌟 Outstanding! You\'re living sustainably.'
            : Number(total) < 10
            ? '✅ Good progress. A few more changes and you\'ll be near the Paris goal.'
            : Number(total) < 14
            ? '⚠️ Room to improve. Focus on transport and diet for the biggest gains.'
            : '🔴 High footprint. Consider major lifestyle changes or offsets.'}
        </div>
      </div>
    </div>
  );
}
