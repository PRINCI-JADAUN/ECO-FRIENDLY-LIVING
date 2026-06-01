import { useState } from 'react';
import { ARTICLES, EVENTS, USER_TABLE, ADMIN_STATS } from '../data.js';
import Badge from '../components/Badge.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import StatCard from '../components/StatCard.jsx';

const TABS = [
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'articles', label: '📝 Articles' },
  { id: 'users', label: '👥 Users' },
  { id: 'events', label: '📅 Events' },
  { id: 'settings', label: '⚙️ Settings' },
];

const chartData = [
  { label: 'Jan', value: 28000 },
  { label: 'Feb', value: 31000 },
  { label: 'Mar', value: 35000 },
  { label: 'Apr', value: 38500 },
  { label: 'May', value: 43000 },
  { label: 'Jun', value: 48290 },
];

export default function AdminPanel({ onBack }) {
  const [tab, setTab] = useState('dashboard');
  const [articles, setArticles] = useState(ARTICLES);
  const [users, setUsers] = useState(USER_TABLE);
  const [events, setEvents] = useState(EVENTS);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2400);
  };

  const deleteArticle = (id) => {
    setArticles((current) => current.filter((article) => article.id !== id));
    showToast('Article deleted');
  };

  const toggleFeatured = (id) => {
    setArticles((current) => current.map((article) => (article.id === id ? { ...article, featured: !article.featured } : article)));
    showToast('Featured status updated');
  };

  const deleteUser = (id) => {
    setUsers((current) => current.filter((user) => user.id !== id));
    showToast('User removed');
  };

  const toggleStatus = (id) => {
    setUsers((current) => current.map((user) => ({
      ...user,
      status: user.id === id ? (user.status === 'Active' ? 'Inactive' : 'Active') : user.status,
    })));
    showToast('Status updated');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f4f7f4', fontFamily: 'Inter, sans-serif' }}>
      {toast && (
        <div style={{ position: 'fixed', top: 20, right: 20, background: '#2d6a4f', color: '#fff', padding: '12px 20px', borderRadius: 10, zIndex: 9999, fontWeight: 600, boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
          ✓ {toast}
        </div>
      )}
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <aside style={{ width: 240, background: '#1a2e22', color: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid #2d4a38' }}>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5 }}>🌿 EcoLiving</div>
            <div style={{ fontSize: 12, color: '#7ab894', marginTop: 3 }}>Admin Dashboard</div>
          </div>
          <nav style={{ flex: 1, padding: '16px 12px' }}>
            {TABS.map((item) => (
              <button key={item.id} onClick={() => setTab(item.id)} style={{ display: 'block', width: '100%', padding: '11px 14px', marginBottom: 4, background: tab === item.id ? '#2d6a4f' : 'transparent', color: tab === item.id ? '#fff' : '#a0c8b0', border: 'none', borderRadius: 9, textAlign: 'left', cursor: 'pointer', fontSize: 14, fontWeight: tab === item.id ? 600 : 400, transition: 'all 0.2s' }}>
                {item.label}
              </button>
            ))}
          </nav>
          <div style={{ padding: '16px 12px', borderTop: '1px solid #2d4a38' }}>
            <button onClick={onBack} style={{ width: '100%', padding: '11px 14px', background: 'transparent', color: '#a0c8b0', border: '1px solid #2d4a38', borderRadius: 9, cursor: 'pointer', fontSize: 13 }}>← Back to Site</button>
          </div>
        </aside>

        <div style={{ flex: 1, overflow: 'auto' }}>
          <header style={{ background: '#fff', padding: '18px 32px', borderBottom: '1px solid #e0ede6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ margin: 0, fontSize: 20, color: '#1a2e22', fontWeight: 700 }}>{TABS.find((item) => item.id === tab)?.label}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 13, color: '#666' }}>👤 Admin · Alex Chen</span>
              <div style={{ width: 36, height: 36, background: '#2d6a4f', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>A</div>
            </div>
          </header>

          <div style={{ padding: '28px 32px' }}>
            {tab === 'dashboard' && (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 28 }}>
                  <StatCard icon="👥" label="Total Users" value={ADMIN_STATS.users.toLocaleString()} sub="+12.4% this month" color="#2d6a4f" />
                  <StatCard icon="📝" label="Articles" value={ADMIN_STATS.articles} sub="18 drafts pending" color="#1565c0" />
                  <StatCard icon="📅" label="Events" value={ADMIN_STATS.events} sub="5 upcoming this month" color="#6a1b9a" />
                  <StatCard icon="💬" label="Forum Posts" value={ADMIN_STATS.forumPosts.toLocaleString()} sub="340 today" color="#e65100" />
                  <StatCard icon="🌳" label="Trees Planted" value={ADMIN_STATS.treesPlanted.toLocaleString()} sub="Community impact" color="#2d6a4f" />
                  <StatCard icon="🏆" label="Challenges Done" value={ADMIN_STATS.challengesCompleted.toLocaleString()} sub="All time" color="#c62828" />
                </div>
                <div style={{ background: '#fff', borderRadius: 14, padding: '24px 28px', border: '1px solid #e0ede6', marginBottom: 24 }}>
                  <h3 style={{ margin: '0 0 20px', color: '#1a2e22', fontSize: 16 }}>📈 User Growth (Last 6 Months)</h3>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 180 }}>
                    {chartData.map((item) => (
                      <div key={item.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                        <div style={{ fontSize: 11, color: '#2d6a4f', fontWeight: 600 }}>{(item.value / 1000).toFixed(0)}k</div>
                        <div style={{ width: '100%', height: Math.round((item.value / 50000) * 150), background: item.label === 'Jun' ? '#2d6a4f' : '#b7dfc9', borderRadius: '6px 6px 0 0', transition: 'height 0.5s' }} />
                        <div style={{ fontSize: 12, color: '#888' }}>{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div style={{ background: '#fff', borderRadius: 14, padding: '24px 28px', border: '1px solid #e0ede6' }}>
                    <h3 style={{ margin: '0 0 16px', fontSize: 15, color: '#1a2e22' }}>🔥 Top Articles Today</h3>
                    {ARTICLES.slice(0, 4).map((article) => (
                      <div key={article.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f4f1', fontSize: 13 }}>
                        <span style={{ color: '#333', flex: 1 }}>{article.img} {article.title.slice(0, 35)}...</span>
                        <span style={{ color: '#2d6a4f', fontWeight: 600 }}>{article.reads.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: '#fff', borderRadius: 14, padding: '24px 28px', border: '1px solid #e0ede6' }}>
                    <h3 style={{ margin: '0 0 16px', fontSize: 15, color: '#1a2e22' }}>🌍 Impact Metrics</h3>
                    {[
                      { label: 'CO₂ Saved (tonnes)', value: ADMIN_STATS.carbonnSaved, max: 5000, color: '#2d6a4f' },
                      { label: 'Active Today', value: ADMIN_STATS.activeToday, max: 10000, color: '#1565c0' },
                      { label: 'Monthly Growth', value: ADMIN_STATS.monthlyGrowth, max: 30, color: '#e65100' },
                    ].map((metric) => (
                      <div key={metric.label} style={{ marginBottom: 16 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
                          <span style={{ color: '#555' }}>{metric.label}</span>
                          <span style={{ fontWeight: 600, color: metric.color }}>{metric.value}{metric.label === 'Monthly Growth' ? '%' : ''}</span>
                        </div>
                        <ProgressBar value={metric.value} max={metric.max} color={metric.color} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'articles' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ fontSize: 14, color: '#555' }}>{articles.length} articles total</div>
                  <button onClick={() => showToast('Article editor opened')} style={{ background: '#2d6a4f', color: '#fff', border: 'none', borderRadius: 9, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}>+ New Article</button>
                </div>
                <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e0ede6', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#f8faf9' }}>
                        {['Title', 'Category', 'Reads', 'Likes', 'Date', 'Featured', 'Actions'].map((label) => (
                          <th key={label} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, color: '#666', fontWeight: 600, borderBottom: '1px solid #e0ede6' }}>{label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {articles.map((article) => (
                        <tr key={article.id} style={{ borderBottom: '1px solid #f0f4f1' }}>
                          <td style={{ padding: '13px 16px', fontSize: 13, color: '#1a2e22' }}>{article.img} {article.title.slice(0, 40)}...</td>
                          <td style={{ padding: '13px 16px' }}><Badge color={article.category === 'Energy' ? 'orange' : article.category === 'Waste' ? 'green' : 'blue'}>{article.category}</Badge></td>
                          <td style={{ padding: '13px 16px', fontSize: 13, color: '#555' }}>{article.reads.toLocaleString()}</td>
                          <td style={{ padding: '13px 16px', fontSize: 13, color: '#555' }}>{article.likes}</td>
                          <td style={{ padding: '13px 16px', fontSize: 12, color: '#888' }}>{article.date}</td>
                          <td style={{ padding: '13px 16px' }}>
                            <button onClick={() => toggleFeatured(article.id)} style={{ background: article.featured ? '#d4edda' : '#f8f9fa', color: article.featured ? '#1a5c2a' : '#666', border: 'none', borderRadius: 20, padding: '4px 12px', cursor: 'pointer', fontSize: 11, fontWeight: 600 }}>
                              {article.featured ? '⭐ Yes' : 'No'}
                            </button>
                          </td>
                          <td style={{ padding: '13px 16px' }}>
                            <div style={{ display: 'flex', gap: 6 }}>
                              <button onClick={() => showToast(`Editing: ${article.title}`)} style={{ background: '#e3f2fd', color: '#1565c0', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', fontSize: 12 }}>Edit</button>
                              <button onClick={() => deleteArticle(article.id)} style={{ background: '#fce4ec', color: '#c62828', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', fontSize: 12 }}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'users' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ fontSize: 14, color: '#555' }}>{users.length} users shown · {ADMIN_STATS.users.toLocaleString()} total</div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <input placeholder="🔍 Search users..." style={{ padding: '9px 16px', borderRadius: 9, border: '1px solid #d0e8d8', fontSize: 13, outline: 'none' }} />
                    <button onClick={() => showToast('Export CSV started')} style={{ background: '#fff', border: '1px solid #d0e8d8', borderRadius: 9, padding: '9px 16px', cursor: 'pointer', fontSize: 13, color: '#2d6a4f', fontWeight: 600 }}>Export CSV</button>
                  </div>
                </div>
                <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e0ede6', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#f8faf9' }}>
                        {['User', 'Email', 'Joined', 'Points', 'Role', 'Status', 'Actions'].map((label) => (
                          <th key={label} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, color: '#666', fontWeight: 600, borderBottom: '1px solid #e0ede6' }}>{label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} style={{ borderBottom: '1px solid #f0f4f1' }}>
                          <td style={{ padding: '12px 16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2d6a4f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{user.name[0]}</div>
                              <span style={{ fontSize: 13, fontWeight: 500 }}>{user.name}</span>
                            </div>
                          </td>
                          <td style={{ padding: '12px 16px', fontSize: 12, color: '#666' }}>{user.email}</td>
                          <td style={{ padding: '12px 16px', fontSize: 12, color: '#888' }}>{user.joined}</td>
                          <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: '#2d6a4f' }}>{user.points.toLocaleString()} 🏆</td>
                          <td style={{ padding: '12px 16px' }}><Badge color={user.role === 'Admin' ? 'red' : user.role === 'Moderator' ? 'purple' : 'gray'}>{user.role}</Badge></td>
                          <td style={{ padding: '12px 16px' }}>
                            <button onClick={() => toggleStatus(user.id)} style={{ background: user.status === 'Active' ? '#d4edda' : '#f8d7da', color: user.status === 'Active' ? '#1a5c2a' : '#6e1a1a', border: 'none', borderRadius: 20, padding: '4px 12px', cursor: 'pointer', fontSize: 11, fontWeight: 600 }}>{user.status}</button>
                          </td>
                          <td style={{ padding: '12px 16px' }}>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                              <button onClick={() => showToast(`Viewing: ${user.name}`)} style={{ background: '#e8f5e9', color: '#1a5c2a', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', fontSize: 12 }}>View</button>
                              <button onClick={() => deleteUser(user.id)} style={{ background: '#fce4ec', color: '#c62828', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', fontSize: 12 }}>Remove</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'events' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>                    
                  <div style={{ fontSize: 14, color: '#555' }}>{events.length} active events</div>
                  <button onClick={() => showToast('New event form opened')} style={{ background: '#2d6a4f', color: '#fff', border: 'none', borderRadius: 9, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}>+ Add Event</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
                  {events.map((event) => (
                    <div key={event.id} style={{ background: '#fff', borderRadius: 14, padding: '20px 22px', border: '1px solid #e0ede6' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                        <Badge color={event.type === 'Volunteer' ? 'green' : event.type === 'Workshop' ? 'blue' : 'purple'}>{event.type}</Badge>
                        <span style={{ fontSize: 12, color: '#888' }}>{event.date}</span>
                      </div>
                      <h4 style={{ margin: '0 0 6px', fontSize: 15, color: '#1a2e22' }}>{event.title}</h4>
                      <p style={{ margin: '0 0 12px', fontSize: 13, color: '#666' }}>📍 {event.location}</p>
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#888', marginBottom: 5 }}>
                          <span>Registrations</span>
                          <span>{event.registered}/{event.seats}</span>
                        </div>
                        <ProgressBar value={event.registered} max={event.seats} color={event.registered / event.seats > 0.8 ? '#c62828' : '#2d6a4f'} />
                      </div>
                      <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                        <button onClick={() => showToast('Editing event')} style={{ flex: 1, padding: '8px', background: '#e3f2fd', color: '#1565c0', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Edit</button>
                        <button onClick={() => { setEvents((current) => current.filter((item) => item.id !== event.id)); showToast('Event removed'); }} style={{ flex: 1, padding: '8px', background: '#fce4ec', color: '#c62828', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Cancel</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'settings' && (
              <div style={{ maxWidth: 700 }}>
                {[
                  { title: '🌍 Site Settings', fields: [{ label: 'Site Name', value: 'EcoLiving Hub' }, { label: 'Tagline', value: 'Live Green. Think Sustainable.' }, { label: 'Contact Email', value: 'admin@ecoliving.org' }] },
                  { title: '📧 Email & Notifications', fields: [{ label: 'SMTP Host', value: 'smtp.sendgrid.net' }, { label: 'Sender Email', value: 'hello@ecoliving.org' }] },
                  { title: '🔒 Security', fields: [{ label: 'Session Timeout (min)', value: '30' }, { label: 'Max Login Attempts', value: '5' }] },
                ].map((section) => (
                  <div key={section.title} style={{ background: '#fff', borderRadius: 14, padding: '24px 28px', border: '1px solid #e0ede6', marginBottom: 20 }}>
                    <h3 style={{ margin: '0 0 18px', fontSize: 16, color: '#1a2e22' }}>{section.title}</h3>
                    {section.fields.map((field) => (
                      <div key={field.label} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', alignItems: 'center', gap: 16, marginBottom: 14 }}>
                        <label style={{ fontSize: 13, color: '#555', fontWeight: 500 }}>{field.label}</label>
                        <input defaultValue={field.value} style={{ padding: '9px 14px', borderRadius: 8, border: '1px solid #d0e8d8', fontSize: 13, outline: 'none' }} />
                      </div>
                    ))}
                    <button onClick={() => showToast('Settings saved!')} style={{ marginTop: 8, background: '#2d6a4f', color: '#fff', border: 'none', borderRadius: 9, padding: '10px 22px', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>Save Changes</button>
                  </div>
                ))}
                <div style={{ background: '#fff', borderRadius: 14, padding: '24px 28px', border: '1px solid #e0ede6' }}>
                  <h3 style={{ margin: '0 0 16px', fontSize: 16, color: '#1a2e22' }}>🗄️ Database</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, marginBottom: 16 }}>
                    {[['Users', '48,290'], ['Articles', '312'], ['Events', '47'], ['Posts', '18,900'], ['Media', '2,340'], ['Backups', '14']].map(([title, value]) => (
                      <div key={title} style={{ background: '#f8faf9', borderRadius: 10, padding: '12px 16px', textAlign: 'center' }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#2d6a4f' }}>{value}</div>
                        <div style={{ fontSize: 12, color: '#888' }}>{title}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button onClick={() => showToast('Backup started...')} style={{ background: '#e8f5e9', color: '#1a5c2a', border: 'none', borderRadius: 9, padding: '10px 18px', fontWeight: 600, cursor: 'pointer' }}>💾 Backup Now</button>
                    <button onClick={() => showToast('Optimizing database...')} style={{ background: '#fff3e0', color: '#e65100', border: 'none', borderRadius: 9, padding: '10px 18px', fontWeight: 600, cursor: 'pointer' }}>⚡ Optimize</button>
                    <button onClick={() => showToast('Cache cleared!')} style={{ background: '#e3f2fd', color: '#1565c0', border: 'none', borderRadius: 9, padding: '10px 18px', fontWeight: 600, cursor: 'pointer' }}>🧹 Clear Cache</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
