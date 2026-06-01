import { useEffect, useState } from 'react';
import { ARTICLES, CATEGORIES, CHALLENGES, EVENTS, FORUM_POSTS, ADMIN_STATS } from './data.js';
import Badge from './components/Badge.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import ArticleModal from './components/ArticleModal.jsx';
import CarbonCalculator from './components/CarbonCalculator.jsx';
import AiEcoTips from './components/AiEcoTips.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import HomePage from './pages/HomePage.jsx';
import LearnPage from './pages/LearnPage.jsx';
import ToolsPage from './pages/ToolsPage.jsx';
import CommunityPage from './pages/CommunityPage.jsx';
import EventsPage from './pages/EventsPage.jsx';
import ChallengesPage from './pages/ChallengesPage.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'learn', label: 'Learn' },
  { id: 'tools', label: 'Tools' },
  { id: 'community', label: 'Community' },
  { id: 'events', label: 'Events' },
  { id: 'challenges', label: 'Challenges' },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [adminMode, setAdminMode] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === '1' || params.get('admin') === 'true';
  });
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [joinedChallenges, setJoinedChallenges] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [userPoints, setUserPoints] = useState(420);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerSub, setFooterSub] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, adminMode]);

  if (adminMode) {
    return <AdminPanel onBack={() => setAdminMode(false)} />;
  }

  const joinChallenge = (id, points) => {
    if (!joinedChallenges.includes(id)) {
      setJoinedChallenges((current) => [...current, id]);
      setUserPoints((value) => value + points);
    }
  };

  const registerEvent = (id) => {
    if (!registeredEvents.includes(id)) {
      setRegisteredEvents((current) => [...current, id]);
    }
  };

  const pageProps = {
    home: {
      articles: ARTICLES,
      onSelectArticle: setSelectedArticle,
      setPage,
    },
    learn: {
      articles: ARTICLES,
      categories: CATEGORIES,
      onSelectArticle: setSelectedArticle,
    },
    tools: {},
    community: { posts: FORUM_POSTS },
    events: { events: EVENTS, registeredEvents, onRegister: registerEvent },
    challenges: { challenges: CHALLENGES, joinedChallenges, onJoin: joinChallenge, points: userPoints },
  };

  return (
    <div style={{ fontFamily: 'Inter, Segoe UI, sans-serif', background: '#f8fbf8', minHeight: '100vh', color: '#1a2e22' }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: '#fff', borderBottom: '1px solid #d0e8d8', display: 'flex', alignItems: 'center', padding: '0 24px', height: 60, gap: 8 }}>
        <div onClick={() => setPage('home')} style={{ fontSize: 20, fontWeight: 800, cursor: 'pointer', color: '#1a5c2a', letterSpacing: -0.5, marginRight: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
          🌿 EcoLiving Hub
        </div>
        <div style={{ display: 'flex', gap: 2, flex: 1, flexWrap: 'wrap' }}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => setPage(item.id)} style={{ padding: '8px 14px', background: page === item.id ? '#e8f5e9' : 'transparent', color: page === item.id ? '#1a5c2a' : '#555', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: page === item.id ? 600 : 400, fontSize: 14 }}>
              {item.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ background: '#e8f5e9', borderRadius: 20, padding: '5px 12px', fontSize: 13, color: '#1a5c2a', fontWeight: 600 }}>
            🏆 {userPoints} pts
          </div>
        </div>
      </nav>

      <main>
        {page === 'home' && <HomePage {...pageProps.home} />}
        {page === 'learn' && <LearnPage {...pageProps.learn} />}
        {page === 'tools' && (
          <ToolsPage />
        )}
        {page === 'community' && <CommunityPage {...pageProps.community} />}
        {page === 'events' && <EventsPage {...pageProps.events} />}
        {page === 'challenges' && <ChallengesPage {...pageProps.challenges} />}
      </main>

      {selectedArticle && <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />}

      <footer style={{ background: '#0d3320', color: '#a0c8b0', padding: '60px 24px 30px', marginTop: 60 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#7fe3a8', marginBottom: 12 }}>🌿 EcoLiving Hub</div>
              <p style={{ fontSize: 14, lineHeight: 1.7, margin: '0 0 16px' }}>Empowering communities to live sustainably, one action at a time.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {['🐦 Twitter', '📘 Facebook', '📸 Instagram'].map((social) => (
                  <span key={social} style={{ fontSize: 12, background: 'rgba(255,255,255,0.08)', borderRadius: 6, padding: '5px 10px', cursor: 'pointer' }}>
                    {social}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ color: '#fff', marginBottom: 14, fontSize: 14 }}>Quick Links</h4>
              {['Learn', 'Carbon Calculator', 'Community Forum', 'Events', 'Challenges', 'Donate'].map((link) => (
                <div key={link} style={{ fontSize: 13, padding: '4px 0', cursor: 'pointer' }}>→ {link}</div>
              ))}
            </div>
            <div>
              <h4 style={{ color: '#fff', marginBottom: 14, fontSize: 14 }}>Topics</h4>
              {['Renewable Energy', 'Waste Reduction', 'Sustainable Food', 'Eco Transport', 'Green Building', 'Water Conservation'].map((topic) => (
                <div key={topic} style={{ fontSize: 13, padding: '4px 0' }}>· {topic}</div>
              ))}
            </div>
            <div>
              <h4 style={{ color: '#fff', marginBottom: 14, fontSize: 14 }}>📬 Newsletter</h4>
              <p style={{ fontSize: 13, marginBottom: 14, lineHeight: 1.6 }}>Weekly eco tips, stories, and actions direct to your inbox.</p>
              {footerSub ? (
                <div style={{ background: '#2d6a4f', borderRadius: 10, padding: '12px 16px', fontSize: 14, color: '#7fe3a8', fontWeight: 600 }}>✅ You're subscribed!</div>
              ) : (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input value={footerEmail} onChange={(event) => setFooterEmail(event.target.value)} placeholder="Your email..." style={{ flex: 1, minWidth: 180, padding: '10px 14px', borderRadius: 9, border: 'none', fontSize: 13, background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }} />
                  <button onClick={() => footerEmail && setFooterSub(true)} style={{ background: '#7fe3a8', color: '#0d3320', border: 'none', borderRadius: 9, padding: '10px 14px', fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>
                    Join
                  </button>
                </div>
              )}
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', fontSize: 12, flexWrap: 'wrap', gap: 10 }}>
            <span>© 2025 EcoLiving Hub · All rights reserved</span>
            <span style={{ color: '#7fe3a8' }}>🌱 Carbon neutral website · Hosted on 100% renewable energy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
