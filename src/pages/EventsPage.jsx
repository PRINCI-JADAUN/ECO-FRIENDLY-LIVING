import ProgressBar from '../components/ProgressBar.jsx';

export default function EventsPage({ events, registeredEvents, onRegister }) {
  return (
    <section style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
      <h1 style={{ fontSize: 32, marginBottom: 6 }}>📅 Eco Events</h1>
      <p style={{ color: '#4a7c5e', marginBottom: 28 }}>Join workshops, volunteer drives, and eco-conferences near you.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
        {events.map((event) => {
          const registered = registeredEvents.includes(event.id);
          const pct = Math.round((event.registered / event.seats) * 100);

          return (
            <div key={event.id} style={{ background: '#fff', borderRadius: 16, border: '1px solid #d0e8d8', overflow: 'hidden' }}>
              <div style={{ background: 'linear-gradient(135deg, #0d3320, #2d6a4f)', padding: '20px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 12, color: '#b7dfc9', fontWeight: 700 }}>{event.type}</div>
                  <h3 style={{ margin: '10px 0 0', fontSize: 17, color: '#fff' }}>{event.title}</h3>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '8px 12px', textAlign: 'center', flexShrink: 0 }}>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 700 }}>{event.date.split('-')[2]}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(event.date.split('-')[1]) - 1]}</div>
                </div>
              </div>
              <div style={{ padding: '18px 22px' }}>
                <p style={{ margin: '0 0 12px', fontSize: 13, color: '#555' }}>📍 {event.location}</p>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#888', marginBottom: 6 }}>
                    <span>{event.registered} registered</span>
                    <span>{event.seats} seats · {pct}% full</span>
                  </div>
                  <ProgressBar value={event.registered} max={event.seats} color={pct > 80 ? '#c62828' : '#2d6a4f'} />
                </div>
                <button onClick={() => onRegister(event.id)} disabled={registered} style={{ width: '100%', padding: '11px', background: registered ? '#d4edda' : '#2d6a4f', color: registered ? '#1a5c2a' : '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: registered ? 'default' : 'pointer', fontSize: 14, transition: 'background 0.2s' }}>
                  {registered ? '✅ Registered!' : 'Register Free'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
