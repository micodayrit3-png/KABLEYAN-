import { useState, useEffect, useRef, useCallback } from 'react';
import Head from 'next/head';

// ─── Icons ───────────────────────────────────────────────────────────────────
const HomeIcon = ({ filled }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const HistoryIcon = ({ filled }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);
const MapPinIcon = ({ filled }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const ProfileIcon = ({ filled }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const BoltIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);
const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const CameraIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);
const TrendUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);
const InfoIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a800" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);
const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);
const CardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
    <line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);
const HelpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>
  </svg>
);
const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f5c518" strokeWidth="2" strokeLinecap="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f5c518" strokeWidth="2" strokeLinecap="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.32 2 2 0 0 1 3.6 1.14h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.73a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.5 16.92z"/>
  </svg>
);
const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);
const QRIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    <line x1="14" y1="14" x2="14" y2="14.01"/><line x1="17" y1="14" x2="17" y2="14.01"/><line x1="20" y1="14" x2="20" y2="14.01"/>
    <line x1="14" y1="17" x2="14" y2="17.01"/><line x1="17" y1="17" x2="20" y2="17"/><line x1="20" y1="20" x2="20" y2="20.01"/>
    <line x1="14" y1="20" x2="17" y2="20"/>
  </svg>
);
const TruckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const PlasticIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M3 3h7v7H3z"/><path d="M14 3h7v7h-7z"/><path d="M14 14h7v7h-7z"/><path d="M3 14h7v7H3z"/>
  </svg>
);
const RecycleIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="1.5 8.5 1.5 3.5 6.5 3.5"/><path d="M1.5 3.5l5 5"/>
    <path d="M22.5 8.5V3.5h-5"/><path d="M22.5 3.5l-5 5"/>
    <path d="M7 16l-2 3h14l-2-3"/>
    <path d="M12 3v13"/>
  </svg>
);
const LeafIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M17 8C8 10 5.9 16.17 3.82 19.34A.5.5 0 0 0 4 20V20a.5.5 0 0 0 .5.5c3.17 0 9.34-2.1 11.34-11C17 8 17 8 17 8z"/>
    <path d="M3 9h7l-7 7"/>
  </svg>
);
const FlameIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
  </svg>
);
const TrophyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="11"/>
    <path d="M7 4H4a1 1 0 0 0-1 1v3a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V5a1 1 0 0 0-1-1h-3"/>
    <rect x="7" y="1" width="10" height="7" rx="1"/>
  </svg>
);
const BottleIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M8 2h8M9 2v2.5a5 5 0 0 0-5 5V19a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9.5a5 5 0 0 0-5-5V2"/>
  </svg>
);
const DollarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a800" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);
const MapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f5c518" strokeWidth="2" strokeLinecap="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
    <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={`var(--gray-400)`} strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const KIOSKS = [
  { id: 1, name: 'Tarlac City Hall', address: 'F. Tanedo St, San Nicolas, Tarlac City', hours: '7:00 AM - 7:00 PM', distance: '1.2 km', capacity: 'High', status: 'Open', lat: 15.4867, lng: 120.5952 },
  { id: 2, name: 'SM City Tarlac', address: 'MacArthur Highway, San Roque, Tarlac City', hours: '10:00 AM - 9:00 PM', distance: '2.8 km', capacity: 'High', status: 'Open', lat: 15.4733, lng: 120.5979 },
  { id: 3, name: 'Barangay San Vicente', address: 'San Vicente, Tarlac City', hours: '6:00 AM - 8:00 PM', distance: '3.5 km', capacity: 'Medium', status: 'Open', lat: 15.4950, lng: 120.5800 },
  { id: 4, name: 'Tarlac State University', address: 'Romulo Boulevard, Tarlac City', hours: '8:00 AM - 6:00 PM', distance: '4.8 km', capacity: 'Medium', status: 'Open', lat: 15.4811, lng: 120.6004 },
  { id: 5, name: 'Barangay Binauganan', address: 'Binauganan, Tarlac City', hours: '7:00 AM - 7:00 PM', distance: '5.2 km', capacity: 'Low', status: 'Maintenance', lat: 15.5050, lng: 120.6100 },
];

const TRANSACTIONS = [
  { id: 1, type: 'Plastic Bottles', location: 'Tarlac City Hall', date: 'Apr 24, 2026', amount: '₱22.50', qty: '15 pcs', status: 'Completed' },
  { id: 2, type: 'Sachets & Other Plastics', location: 'SM City Tarlac', date: 'Apr 22, 2026', amount: '₱41.40', qty: '2.3 kg', status: 'Completed' },
  { id: 3, type: 'Plastic Bottles', location: 'Barangay San Vicente', date: 'Apr 20, 2026', amount: '₱12.00', qty: '8 pcs', status: 'Completed' },
  { id: 4, type: 'Sachets & Other Plastics', location: 'SM City Tarlac', date: 'Apr 18, 2026', amount: '₱32.40', qty: '1.8 kg', status: 'Completed' },
  { id: 5, type: 'Plastic Bottles', location: 'Tarlac City Hall', date: 'Apr 15, 2026', amount: '₱30.00', qty: '20 pcs', status: 'Completed' },
  { id: 6, type: 'Sachets & Other Plastics', location: 'Barangay San Vicente', date: 'Apr 13, 2026', amount: '₱27.00', qty: '1.5 kg', status: 'Pending' },
];

// ─── Status Bar ───────────────────────────────────────────────────────────────
const StatusBar = ({ dark }) => (
  <div className={`status-bar${dark ? ' dark' : ''}`}>
    <span>9:41</span>
    <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
        <rect x="0" y="6" width="3" height="6" rx="0.5" opacity="0.4"/>
        <rect x="4.5" y="4" width="3" height="8" rx="0.5" opacity="0.6"/>
        <rect x="9" y="2" width="3" height="10" rx="0.5" opacity="0.8"/>
        <rect x="13.5" y="0" width="2.5" height="12" rx="0.5"/>
      </svg>
      <svg width="15" height="12" viewBox="0 0 15 12" fill="currentColor">
        <path d="M7.5 2.5C9.8 2.5 11.9 3.4 13.4 4.9L15 3.3C13.1 1.3 10.4 0 7.5 0C4.6 0 1.9 1.3 0 3.3L1.6 4.9C3.1 3.4 5.2 2.5 7.5 2.5Z" opacity="0.4"/>
        <path d="M7.5 5.5C9 5.5 10.4 6.1 11.4 7.1L13 5.5C11.6 4.1 9.7 3.3 7.5 3.3C5.3 3.3 3.4 4.1 2 5.5L3.6 7.1C4.6 6.1 6 5.5 7.5 5.5Z" opacity="0.7"/>
        <path d="M7.5 8.5C8.3 8.5 9.1 8.8 9.7 9.3L7.5 12L5.3 9.3C5.9 8.8 6.7 8.5 7.5 8.5Z"/>
      </svg>
      <svg width="25" height="12" viewBox="0 0 25 12" fill="currentColor">
        <rect x="0" y="1" width="21" height="10" rx="2" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5"/>
        <rect x="21" y="4" width="2" height="4" rx="1" opacity="0.5"/>
        <rect x="1.5" y="2.5" width="17" height="7" rx="1"/>
      </svg>
    </div>
  </div>
);

// ─── Bottom Nav ───────────────────────────────────────────────────────────────
const BottomNav = ({ active, setScreen }) => {
  const items = [
    { id: 'home', label: 'Home', Icon: HomeIcon },
    { id: 'submit', label: 'Submit', Icon: PlusIcon },
    { id: 'history', label: 'History', Icon: HistoryIcon },
    { id: 'kiosks', label: 'Kiosks', Icon: MapPinIcon },
    { id: 'profile', label: 'Profile', Icon: ProfileIcon },
  ];
  return (
    <div className="bottom-nav">
      {items.map(({ id, label, Icon }) => (
        <button key={id} className={`nav-item${active === id ? ' active' : ''}`} onClick={() => setScreen(id)}>
          <div className="nav-icon-wrap">
            <Icon filled={active === id} />
          </div>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
};

// ─── SPLASH SCREEN ────────────────────────────────────────────────────────────
const SplashScreen = () => (
  <div className="screen" style={{ background: 'var(--navy)', alignItems: 'center', justifyContent: 'center' }}>
    <StatusBar />
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="splash-logo">
        <KableyanLogo size={100} />
      </div>
    </div>
  </div>
);

// ─── LOGO SVG ─────────────────────────────────────────────────────────────────
const KableyanLogo = ({ size = 60 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <polygon points="50,5 95,35 95,75 50,95 5,75 5,35" fill="none" stroke="white" strokeWidth="0" />
    {/* House outline */}
    <path d="M50 10 L90 40 L90 90 L10 90 L10 40 Z" fill="none" stroke="white" strokeWidth="4" strokeLinejoin="round"/>
    <path d="M35 90 L35 60 L65 60 L65 90" fill="none" stroke="white" strokeWidth="4" strokeLinejoin="round"/>
    {/* Padlock yellow */}
    <rect x="35" y="42" width="30" height="26" rx="3" fill="#f5c518"/>
    <path d="M42 42 L42 35 Q50 28 58 35 L58 42" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="50" cy="55" r="5" fill="white" opacity="0.9"/>
    <rect x="48" y="55" width="4" height="6" rx="1" fill="white" opacity="0.9"/>
  </svg>
);

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
const LoginScreen = ({ setScreen }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const handleLogin = () => {
    if (!user || !pass) { setErr('Please enter your credentials.'); return; }
    setErr(''); setLoading(true);
    setTimeout(() => { setLoading(false); setScreen('home'); }, 1200);
  };

  return (
    <div className="screen" style={{ background: 'var(--navy)', alignItems: 'center' }}>
      <StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px', width: '100%' }}>
        <div style={{ marginBottom: 16 }}><KableyanLogo size={70} /></div>
        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 28, fontWeight: 900, color: 'white', letterSpacing: 4, marginBottom: 40 }}>KABLEYAN</div>

        {err && <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 10, padding: '10px 14px', color: '#fca5a5', fontSize: 13, marginBottom: 16, width: '100%' }}>{err}</div>}

        <div style={{ width: '100%', marginBottom: 14 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }}><UserIcon /></div>
            <input type="text" placeholder="Username" value={user} onChange={e => setUser(e.target.value)} style={{ paddingLeft: 44 }} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
        </div>
        <div style={{ width: '100%', marginBottom: 8 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }}><LockIcon /></div>
            <input type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} style={{ paddingLeft: 44 }} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
        </div>
        <div style={{ textAlign: 'right', width: '100%', marginBottom: 24 }}>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, cursor: 'pointer' }}>Forgot Password?</span>
        </div>
        <button className="btn-primary" onClick={handleLogin} disabled={loading} style={{ borderRadius: 50 }}>
          {loading ? 'Logging in...' : 'Log in'}
        </button>
        <div style={{ marginTop: 20, color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
          Don't have an account? <span style={{ color: 'var(--yellow)', fontWeight: 700, cursor: 'pointer' }} onClick={() => setScreen('signup')}>Sign Up</span>
        </div>
      </div>
    </div>
  );
};

// ─── SIGNUP SCREEN ────────────────────────────────────────────────────────────
const SignupScreen = ({ setScreen }) => {
  const [form, setForm] = useState({ name: '', email: '', pass: '', cpass: '', account: '', address: '', kwh: '' });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleCreate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setScreen('home'); }, 1400);
  };

  return (
    <div className="screen" style={{ background: 'var(--navy)' }}>
      <StatusBar />
      <div className="scroll-content" style={{ padding: '20px 24px 40px' }}>
        <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--yellow)', textAlign: 'center', marginBottom: 6 }}>Create Account</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textAlign: 'center', marginBottom: 28 }}>Join the sustainable energy movement</p>

        {[['name','Full Name','Enter your full name','text'],['email','Email','Enter your email','email'],['pass','Password','Create a password','password'],['cpass','Confirm Password','Re-enter your password','password']].map(([key, label, ph, type]) => (
          <div className="input-group" key={key}>
            <label className="input-label">{label}</label>
            <input type={type} placeholder={ph} value={form[key]} onChange={set(key)} />
          </div>
        ))}

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '20px 0 20px' }}/>
        <h3 style={{ color: 'var(--yellow)', fontFamily: 'Outfit, sans-serif', fontSize: 17, fontWeight: 700, marginBottom: 16 }}>Electric Cooperative Details</h3>

        <div className="input-group">
          <label className="input-label">TEI Account Number</label>
          <input type="text" placeholder="e.g., 1234-5678-9012" value={form.account} onChange={set('account')} />
          <div className="input-hint">Tarlac Electric Inc. account number</div>
        </div>
        <div className="input-group">
          <label className="input-label">Address in Tarlac City</label>
          <input type="text" placeholder="Enter your complete address" value={form.address} onChange={set('address')} />
        </div>
        <div className="input-group">
          <label className="input-label">Average Monthly kWh Usage</label>
          <input type="number" placeholder="e.g., 250" value={form.kwh} onChange={set('kwh')} />
          <div className="input-hint">Check your recent electric bill</div>
        </div>

        <div style={{ marginTop: 8 }}>
          <button className="btn-primary" onClick={handleCreate} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </div>
        <div style={{ marginTop: 16, color: 'rgba(255,255,255,0.6)', fontSize: 14, textAlign: 'center' }}>
          Already have an account? <span style={{ color: 'var(--yellow)', fontWeight: 700, cursor: 'pointer' }} onClick={() => setScreen('login')}>Login</span>
        </div>
      </div>
    </div>
  );
};

// ─── HOME SCREEN ──────────────────────────────────────────────────────────────
const HomeScreen = ({ setScreen }) => (
  <div className="screen screen-light">
    <StatusBar dark />
    <div className="scroll-content" style={{ paddingBottom: 8 }}>
      {/* Credit Card */}
      <div className="credit-card" style={{ margin: '16px 20px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Current Credits</span>
          <div style={{ color: 'var(--yellow)' }}><BoltIcon /></div>
        </div>
        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 38, fontWeight: 800, color: 'white', marginBottom: 8 }}>₱432.00</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#4ade80', fontSize: 13, fontWeight: 600 }}>
          <TrendUpIcon /> +₱72.00 this month
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 20px 16px' }}>
        {[
          { icon: '⚡', label: 'kWh Offset', value: '24.0', sub: 'This month' },
          { icon: '🧴', label: 'Plastic (kg)', value: '12.5', sub: 'This month' },
        ].map(({ icon, label, value, sub }) => (
          <div key={label} className="card">
            <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
            <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 4 }}>{label}</div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--text-primary)' }}>{value}</div>
            <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Next Bill Impact */}
      <div style={{ padding: '0 20px 16px' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>Next Bill Impact</span>
            <span className="chip chip-yellow">Estimated</span>
          </div>
          {[
            { label: 'Original kWh', value: '280 kWh', highlight: false },
            { label: 'Original Bill', value: '₱3,360.00', highlight: false },
            { label: 'KABLEYAN Credits', value: '-₱432.00', highlight: true },
          ].map(({ label, value, highlight }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 14, color: highlight ? 'var(--yellow-dark)' : 'var(--gray-600)', fontWeight: highlight ? 600 : 400 }}>{label}</span>
              <span style={{ fontSize: 14, color: highlight ? 'var(--yellow-dark)' : 'var(--text-primary)', fontWeight: highlight ? 600 : 400 }}>{value}</span>
            </div>
          ))}
          <div className="divider" />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 15, fontWeight: 700 }}>Estimated Bill</span>
            <span style={{ fontSize: 16, fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>₱2,928.00</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: '0 20px 16px' }}>
        <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Outfit, sans-serif', marginBottom: 12 }}>Quick Actions</div>
        <button className="btn-primary" style={{ marginBottom: 10, justifyContent: 'space-between' }} onClick={() => setScreen('submit')}>
          <span>Submit Plastic Waste</span><ArrowRight />
        </button>
        <button className="btn-secondary" style={{ justifyContent: 'space-between' }} onClick={() => setScreen('kiosks')}>
          <span>Find Nearest Kiosk</span><ArrowRight />
        </button>
      </div>

      {/* Your Impact */}
      <div style={{ padding: '0 20px 16px' }}>
        <div className="impact-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 28 }}>🌍</span>
            <span style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>Your Impact</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.6 }}>
            By converting plastic waste to energy, you've helped reduce <strong style={{ color: 'var(--navy)' }}>38kg CO₂</strong> emissions this quarter.
          </p>
          <div style={{ marginTop: 10, background: 'white', borderRadius: 10, padding: '8px 12px', fontSize: 13, color: 'var(--gray-600)' }}>
            That's equivalent to recycling <span style={{ color: 'var(--yellow-dark)', fontWeight: 700 }}>750 plastic bottles</span>!
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─── SUBMIT SCREEN ────────────────────────────────────────────────────────────
const SubmitScreen = ({ setScreen }) => {
  const [plasticType, setPlasticType] = useState(null);
  const [qty, setQty] = useState(0);
  const [method, setMethod] = useState(null);
  const [showScanner, setShowScanner] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [schedDate, setSchedDate] = useState('');
  const [schedTime, setSchedTime] = useState('');
  const [schedConfirmed, setSchedConfirmed] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const ratePerUnit = plasticType === 'bottles' ? 1.5 : 18;
  const credit = plasticType ? (qty * ratePerUnit).toFixed(2) : 0;
  const kwh = plasticType ? (qty * ratePerUnit / 12).toFixed(2) : 0;

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      // Camera not available in preview — show simulation
    }
  };
  const stopCamera = () => {
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
  };

  const openScanner = () => { setShowScanner(true); setScanDone(false); startCamera(); };
  const closeScanner = () => { setShowScanner(false); stopCamera(); };
  const simulateScan = () => { setScanDone(true); setTimeout(closeScanner, 2000); };

  return (
    <div className="screen screen-light">
      <StatusBar dark />
      <div style={{ padding: '12px 20px 8px', flexShrink: 0 }}>
        <h2 className="page-title">Submit Plastic Waste</h2>
        <p className="page-subtitle">Convert your plastic waste into energy credits</p>
      </div>

      <div className="scroll-content" style={{ padding: '8px 20px 20px' }}>
        {/* Plastic Type */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }}>Select Plastic Type</div>
          {[
            { id: 'bottles', icon: <BottleIcon />, name: 'Plastic Bottles', desc: 'PET bottles (water, soda, juice)', rate: '₱1.50/piece', unit: 'pcs' },
            { id: 'sachets', icon: <PlasticIcon />, name: 'Sachets & Other Plastics', desc: 'Sachets, plastic bags, wrappers, containers', rate: '₱18.00/kg', unit: 'kg' },
          ].map(({ id, icon, name, desc, rate, unit }) => (
            <div key={id} onClick={() => { setPlasticType(id); setQty(0); }} style={{
              background: 'var(--white)', borderRadius: 14, padding: '14px 16px', marginBottom: 10,
              border: plasticType === id ? '2px solid var(--yellow)' : '2px solid transparent',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)', transition: 'all 0.2s',
              background: plasticType === id ? 'var(--yellow-light)' : 'white',
            }}>
              <div style={{ width: 44, height: 44, background: plasticType === id ? 'var(--yellow)' : 'var(--gray-100)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--navy)', flexShrink: 0, transition: 'all 0.2s' }}>
                {icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{name}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-600)', marginTop: 2 }}>{desc}</div>
              </div>
              <div style={{ color: plasticType === id ? 'var(--yellow-dark)' : 'var(--text-secondary)', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{rate}</div>
            </div>
          ))}
        </div>

        {/* Quantity */}
        {plasticType && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }}>
              {plasticType === 'bottles' ? 'Number of Bottles' : 'Weight (kg)'}
            </div>
            <div style={{ position: 'relative' }}>
              <input type="number" className="light-input" value={qty} min="0" onChange={e => setQty(Math.max(0, Number(e.target.value)))} style={{ fontSize: 18, fontWeight: 700 }} />
              <span style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)', fontWeight: 600 }}>{plasticType === 'bottles' ? 'pcs' : 'kg'}</span>
            </div>
            {qty > 0 && (
              <div style={{ marginTop: 12, background: 'var(--yellow-light)', borderRadius: 12, padding: '14px 16px', border: '1px solid #fde68a' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: 'var(--gray-600)' }}>Estimated Credit</span>
                  <DollarIcon />
                </div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--navy)' }}>₱{credit}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-600)', marginTop: 4 }}>Approx. {kwh} kWh energy offset</div>
              </div>
            )}
          </div>
        )}

        {/* Submission Method */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }}>Choose Submission Method</div>
          <div onClick={() => { setMethod('kiosk'); openScanner(); }} style={{
            background: method === 'kiosk' ? 'var(--yellow)' : (qty > 0 ? 'var(--navy)' : 'var(--gray-200)'),
            borderRadius: 14, padding: '16px', marginBottom: 10, cursor: qty > 0 ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.2s', opacity: qty > 0 ? 1 : 0.5,
          }}>
            <QRIcon />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: method === 'kiosk' ? 'var(--navy)' : (qty > 0 ? 'white' : 'var(--gray-600)') }}>Drop at Kiosk</div>
              <div style={{ fontSize: 12, color: method === 'kiosk' ? 'var(--navy-mid)' : (qty > 0 ? 'rgba(255,255,255,0.7)' : 'var(--gray-400)') }}>Scan QR code at kiosk deposit</div>
            </div>
            <ChevronRight />
          </div>
          <div onClick={() => { if (qty > 0) { setMethod('pickup'); setShowSchedule(true); } }} style={{
            background: qty > 0 ? 'var(--navy)' : 'var(--gray-200)', borderRadius: 14, padding: '16px',
            cursor: qty > 0 ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: 14,
            transition: 'all 0.2s', opacity: qty > 0 ? 1 : 0.5,
          }}>
            <TruckIcon />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: qty > 0 ? 'white' : 'var(--gray-600)' }}>Schedule Pickup</div>
              <div style={{ fontSize: 12, color: qty > 0 ? 'rgba(255,255,255,0.7)' : 'var(--gray-400)' }}>Request home collection</div>
            </div>
            <ChevronRight />
          </div>
        </div>

        {/* Tips */}
        <div style={{ background: 'var(--yellow-light)', borderRadius: 14, padding: '14px 16px', border: '1px solid #fde68a' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <InfoIcon />
            <span style={{ fontWeight: 700, fontSize: 14 }}>Submission Tips:</span>
          </div>
          {['Clean and dry all plastic materials', 'Remove caps and labels from bottles', 'Flatten bottles to save space', 'Minimum submission: 5 bottles or 0.5 kg'].map(t => (
            <div key={t} style={{ fontSize: 13, color: 'var(--gray-600)', marginBottom: 4 }}>• {t}</div>
          ))}
        </div>
      </div>

      {/* Scanner Modal */}
      {showScanner && (
        <div className="modal-overlay" onClick={closeScanner}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 18, fontWeight: 700, textAlign: 'center', marginBottom: 6 }}>Scan Kiosk QR Code</h3>
            <p style={{ fontSize: 13, color: 'var(--gray-600)', textAlign: 'center', marginBottom: 20 }}>Point your camera at the kiosk QR code</p>

            <div style={{ position: 'relative', width: 240, height: 240, margin: '0 auto 20px', borderRadius: 12, overflow: 'hidden', background: '#111' }}>
              <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {!scanDone && <>
                <div className="scanner-corner tl" /><div className="scanner-corner tr" />
                <div className="scanner-corner bl" /><div className="scanner-corner br" />
                <div className="scan-line" />
              </>}
              {scanDone && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(34,197,94,0.85)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontSize: 48 }}>✓</div>
                  <div style={{ color: 'white', fontWeight: 700, marginTop: 8 }}>Scanned!</div>
                </div>
              )}
            </div>

            {credit > 0 && <div style={{ background: 'var(--yellow-light)', borderRadius: 10, padding: '10px 14px', textAlign: 'center', marginBottom: 14, fontSize: 14, fontWeight: 600 }}>Credit: ₱{credit}</div>}

            <button className="btn-primary" style={{ marginBottom: 10 }} onClick={simulateScan}>
              {scanDone ? '✓ Scanned Successfully!' : 'Simulate Scan'}
            </button>
            <button className="btn-outline" style={{ border: 'none', color: 'var(--gray-600)', padding: '12px' }} onClick={closeScanner}>Cancel</button>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showSchedule && (
        <div className="modal-overlay" onClick={() => setShowSchedule(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 18, fontWeight: 700, textAlign: 'center', marginBottom: 6 }}>Schedule Pickup</h3>
            <p style={{ fontSize: 13, color: 'var(--gray-600)', textAlign: 'center', marginBottom: 20 }}>We'll come to your registered address</p>
            {!schedConfirmed ? <>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Preferred Date</label>
              <input type="date" className="light-input" value={schedDate} onChange={e => setSchedDate(e.target.value)} style={{ marginBottom: 14 }} />
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Preferred Time</label>
              <select className="light-input" value={schedTime} onChange={e => setSchedTime(e.target.value)} style={{ marginBottom: 20, width: '100%', padding: '14px 16px', borderRadius: 12, border: '1.5px solid var(--border)', fontSize: 15, fontFamily: 'DM Sans, sans-serif', outline: 'none' }}>
                <option value="">Select time slot</option>
                <option>8:00 AM - 10:00 AM</option>
                <option>10:00 AM - 12:00 PM</option>
                <option>1:00 PM - 3:00 PM</option>
                <option>3:00 PM - 5:00 PM</option>
              </select>
              <button className="btn-primary" disabled={!schedDate || !schedTime} onClick={() => setSchedConfirmed(true)}>Confirm Schedule</button>
              <button className="btn-outline" style={{ border: 'none', color: 'var(--gray-600)', padding: '12px', marginTop: 8 }} onClick={() => setShowSchedule(false)}>Cancel</button>
            </> : (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Pickup Scheduled!</div>
                <div style={{ fontSize: 13, color: 'var(--gray-600)', marginBottom: 8 }}>{schedDate} · {schedTime}</div>
                <div style={{ background: 'var(--yellow-light)', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: 13, fontWeight: 600 }}>Estimated Credit: ₱{credit}</div>
                <button className="btn-primary" onClick={() => { setShowSchedule(false); setSchedConfirmed(false); }}>Done</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── HISTORY SCREEN ───────────────────────────────────────────────────────────
const HistoryScreen = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const filters = ['All', 'Bottles', 'Other Plastics', 'Pending'];

  const filtered = TRANSACTIONS.filter(t => {
    if (filter === 'All') return true;
    if (filter === 'Pending') return t.status === 'Pending';
    if (filter === 'Bottles') return t.type === 'Plastic Bottles';
    return t.type === 'Sachets & Other Plastics';
  });

  return (
    <div className="screen screen-light">
      <StatusBar dark />
      <div className="page-header">
        <h2 className="page-title">Transaction History</h2>
        <p className="page-subtitle">Track your plastic waste submissions and credits</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '12px 20px 0' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 4 }}>Total Bottles</div>
          <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 28, fontWeight: 800 }}>43</div>
          <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>pieces</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 4 }}>Total Credits</div>
          <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--yellow-dark)' }}>₱165.30</div>
          <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>lifetime</div>
        </div>
      </div>

      <div className="filter-tabs" style={{ marginTop: 12 }}>
        {filters.map(f => <button key={f} className={`filter-tab${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
      </div>

      <div className="scroll-content" style={{ padding: '12px 20px' }}>
        {filtered.map(tx => (
          <div key={tx.id} className="tx-item" onClick={() => setSelected(tx)} style={{ cursor: 'pointer' }}>
            <div className="tx-row" style={{ marginBottom: 8 }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{tx.type}</span>
                <span className={`chip ${tx.status === 'Completed' ? 'chip-green' : 'chip-yellow'}`} style={{ marginLeft: 8 }}>{tx.status}</span>
              </div>
              <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--navy)', fontSize: 16 }}>{tx.amount}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--gray-400)', fontSize: 12, marginBottom: 6 }}>
              <LocationIcon />{tx.location}
              <span style={{ marginLeft: 8, fontWeight: 600 }}>{tx.qty}</span>
            </div>
            <div className="tx-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--gray-400)', fontSize: 12 }}>
                <CalendarIcon />{tx.date}
              </div>
              <span style={{ color: 'var(--yellow-dark)', fontSize: 13, fontWeight: 600 }}>View Details</span>
            </div>
          </div>
        ))}

        {/* Breakdown */}
        <div className="impact-box" style={{ marginTop: 8 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14, fontFamily: 'Outfit, sans-serif' }}>April 2026 Breakdown</div>
          {[
            { color: '#f5c518', label: 'Plastic Bottles', qty: '43 pcs', amount: '₱64.50' },
            { color: '#1e293b', label: 'Sachets & Other Plastics', qty: '4.1 kg', amount: '₱73.80' },
          ].map(({ color, label, qty, amount }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 13 }}>{label}</span>
              <span style={{ fontSize: 12, color: 'var(--gray-600)' }}>{qty}</span>
              <span style={{ fontWeight: 700, fontSize: 13, minWidth: 60, textAlign: 'right' }}>{amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 18, marginBottom: 16 }}>Transaction Details</h3>
            {[
              ['Type', selected.type],
              ['Status', selected.status],
              ['Location', selected.location],
              ['Date', selected.date],
              ['Quantity', selected.qty],
              ['Credit Earned', selected.amount],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                <span style={{ color: 'var(--gray-600)' }}>{k}</span>
                <span style={{ fontWeight: 600 }}>{v}</span>
              </div>
            ))}
            <button className="btn-primary" style={{ marginTop: 10 }} onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── KIOSKS SCREEN ────────────────────────────────────────────────────────────
const KiosksScreen = () => {
  const [filter, setFilter] = useState('All Kiosks');
  const [search, setSearch] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [selected, setSelected] = useState(null);
  const filters = ['All Kiosks', 'Open Now', 'Nearest'];

  const filtered = KIOSKS.filter(k => {
    const matchSearch = k.name.toLowerCase().includes(search.toLowerCase()) || k.address.toLowerCase().includes(search.toLowerCase());
    if (filter === 'Open Now') return matchSearch && k.status === 'Open';
    if (filter === 'Nearest') return matchSearch;
    return matchSearch;
  }).sort((a, b) => filter === 'Nearest' ? parseFloat(a.distance) - parseFloat(b.distance) : 0);

  const capacityColor = (cap) => cap === 'High' ? 'chip-green' : cap === 'Medium' ? 'chip-yellow' : 'chip-orange';
  const statusColor = (s) => s === 'Open' ? 'chip-green' : s === 'Maintenance' ? 'chip-orange' : 'chip-gray';

  return (
    <div className="screen screen-light">
      <StatusBar dark />
      <div className="page-header">
        <h2 className="page-title">KABLEYAN Kiosks</h2>
        <p className="page-subtitle">Find collection points in Tarlac City</p>
      </div>

      <div style={{ padding: '8px 20px 0', flexShrink: 0 }}>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}><SearchIcon /></div>
          <input type="search" className="light-input" placeholder="Search by location or barangay..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 44 }} />
        </div>
        <button className="btn-primary" style={{ marginBottom: 12 }} onClick={() => setShowMap(v => !v)}>
          <span>🗺</span> {showMap ? 'Hide Map' : 'Show Map'}
        </button>
      </div>

      {/* Inline Map */}
      {showMap && (
        <div style={{ padding: '0 20px 12px', flexShrink: 0 }}>
          <div style={{ borderRadius: 16, overflow: 'hidden', height: 200, background: 'var(--gray-100)', position: 'relative', border: '1px solid var(--border)' }}>
            {/* SVG Map of Tarlac City */}
            <svg width="100%" height="100%" viewBox="0 0 350 200" style={{ background: '#e8f4e8' }}>
              {/* Roads */}
              <line x1="0" y1="100" x2="350" y2="100" stroke="#c8d5c8" strokeWidth="6"/>
              <line x1="175" y1="0" x2="175" y2="200" stroke="#c8d5c8" strokeWidth="4"/>
              <line x1="50" y1="50" x2="300" y2="160" stroke="#c8d5c8" strokeWidth="3"/>
              <line x1="50" y1="150" x2="300" y2="50" stroke="#c8d5c8" strokeWidth="3"/>
              {/* Water */}
              <ellipse cx="60" cy="170" rx="40" ry="20" fill="#b8d4e8" opacity="0.6"/>
              {/* Kiosk pins */}
              {[
                { kiosk: KIOSKS[0], x: 120, y: 100 },
                { kiosk: KIOSKS[1], x: 130, y: 115 },
                { kiosk: KIOSKS[2], x: 95, y: 80 },
                { kiosk: KIOSKS[3], x: 145, y: 108 },
                { kiosk: KIOSKS[4], x: 185, y: 75 },
              ].map(({ kiosk, x, y }) => (
                <g key={kiosk.id} onClick={() => setSelected(kiosk)} style={{ cursor: 'pointer' }}>
                  <circle cx={x} cy={y} r="14" fill={kiosk.status === 'Maintenance' ? '#f97316' : '#f5c518'} stroke="white" strokeWidth="2.5" opacity="0.95"/>
                  <text x={x} y={y+4} textAnchor="middle" fontSize="12" fill="#0a1628" fontWeight="bold">📍</text>
                  <rect x={x-30} y={y+16} width="60" height="16" rx="4" fill="rgba(0,0,0,0.65)"/>
                  <text x={x} y={y+27} textAnchor="middle" fontSize="8" fill="white" fontWeight="600">{kiosk.name.split(' ').slice(0,2).join(' ')}</text>
                </g>
              ))}
              <text x="175" y="195" textAnchor="middle" fontSize="9" fill="#6b7280">Tarlac City, Philippines</text>
            </svg>
          </div>
        </div>
      )}

      <div className="filter-tabs" style={{ flexShrink: 0 }}>
        {filters.map(f => <button key={f} className={`filter-tab${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
      </div>

      <div className="scroll-content" style={{ padding: '8px 20px' }}>
        {filtered.map(k => (
          <div key={k.id} className="kiosk-card" onClick={() => setSelected(k)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: 16 }}>{k.name}</span>
                <span className={`chip ${statusColor(k.status)}`} style={{ marginLeft: 8 }}>{k.status}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, color: 'var(--yellow-dark)', fontSize: 14 }}>{k.distance}</div>
                <span className={`chip ${capacityColor(k.capacity)}`}>{k.capacity}</span>
              </div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--gray-600)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
              <LocationIcon />{k.address}
            </div>
            <div style={{ fontSize: 12, color: 'var(--gray-600)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}>
              <ClockIcon />{k.hours}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="chip chip-gray">Plastic Waste</span>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ color: 'var(--yellow-dark)', cursor: 'pointer' }}><MapIcon /></div>
                <div style={{ color: 'var(--yellow-dark)', cursor: 'pointer' }}><PhoneIcon /></div>
              </div>
            </div>
          </div>
        ))}

        <div style={{ background: 'var(--yellow-light)', borderRadius: 14, padding: '14px 16px', border: '1px solid #fde68a', marginTop: 4 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
            <InfoIcon />
            <span style={{ fontWeight: 700, fontSize: 14 }}>New Kiosk Opening Soon!</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.5 }}>A new KABLEYAN collection point will open at Central Luzon State University on May 15, 2026.</p>
        </div>
      </div>

      {/* Kiosk Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{selected.name}</h3>
            <span className={`chip ${selected.status === 'Open' ? 'chip-green' : 'chip-orange'}`} style={{ marginBottom: 16, display: 'inline-block' }}>{selected.status}</span>
            {[['📍 Address', selected.address], ['🕐 Hours', selected.hours], ['📏 Distance', selected.distance], ['📊 Capacity', selected.capacity]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                <span style={{ color: 'var(--gray-600)' }}>{k}</span>
                <span style={{ fontWeight: 600, maxWidth: '60%', textAlign: 'right' }}>{v}</span>
              </div>
            ))}
            <button className="btn-primary" style={{ marginTop: 10 }} onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── PROFILE SCREEN ───────────────────────────────────────────────────────────
const ProfileScreen = ({ setScreen }) => {
  const [showSignOut, setShowSignOut] = useState(false);

  const achievements = [
    { icon: '🥇', name: 'First Submit', bg: '#fef9c3', unlocked: true },
    { icon: '♻️', name: 'Eco Warrior', bg: '#dcfce7', unlocked: true },
    { icon: '⚡', name: 'Power Saver', bg: '#dbeafe', unlocked: true },
    { icon: '🌱', name: 'Green Hero', bg: '#f3e8ff', unlocked: true },
    { icon: '🔥', name: 'Streak 30', bg: '#ffedd5', unlocked: true },
    { icon: '🏆', name: 'Locked', bg: '#f3f4f6', unlocked: false },
  ];

  const settings = [
    { icon: <BellIcon />, label: 'Notifications' },
    { icon: <CardIcon />, label: 'Payment Methods' },
    { icon: <HelpIcon />, label: 'Help & Support' },
    { icon: <SettingsIcon />, label: 'Preferences' },
  ];

  return (
    <div className="screen screen-light">
      <StatusBar dark />
      <div className="page-header">
        <h2 className="page-title">Profile</h2>
        <p className="page-subtitle">Manage your account and preferences</p>
      </div>

      <div className="scroll-content" style={{ padding: '8px 20px 20px' }}>
        {/* Profile Card */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--navy)', flexShrink: 0 }}>JD</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 17 }}>Juan Dela Cruz</div>
              <div style={{ fontSize: 13, color: 'var(--gray-600)' }}>juan.delacruz@email.com</div>
            </div>
            <div style={{ cursor: 'pointer' }}><EditIcon /></div>
          </div>
          <div className="divider" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', textAlign: 'center', gap: 8 }}>
            {[['43', 'Submissions'], ['₱1.2k', 'Total Credits', true], ['89', 'Days Active']].map(([val, label, gold]) => (
              <div key={label}>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 20, fontWeight: 800, color: gold ? 'var(--yellow-dark)' : 'var(--text-primary)' }}>{val}</div>
                <div style={{ fontSize: 11, color: 'var(--gray-600)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Electric Cooperative */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Electric Cooperative</span>
            <span style={{ color: 'var(--yellow-dark)', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Change</span>
          </div>
          <div style={{ background: 'var(--yellow-light)', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 40, height: 40, background: 'var(--yellow)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--navy)', flexShrink: 0 }}>⚡</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>TEI: Tarlac Electric Inc.</div>
              <div style={{ fontSize: 12, color: 'var(--gray-600)' }}>Account: 1234-5678-9012</div>
              <div style={{ fontSize: 12, color: 'var(--gray-600)' }}>Avg. Monthly: 280 kWh</div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 14 }}>Achievements</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {achievements.map(({ icon, name, bg, unlocked }) => (
              <div key={name} className="achievement" style={{ background: bg, opacity: unlocked ? 1 : 0.5, filter: unlocked ? 'none' : 'grayscale(1)' }}>
                <span style={{ fontSize: 26 }}>{icon}</span>
                <span style={{ fontSize: 11, fontWeight: 600 }}>{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="card" style={{ marginBottom: 16 }}>
          {settings.map(({ icon, label }) => (
            <div key={label} className="settings-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-primary)' }}>
                {icon}<span style={{ fontSize: 15, fontWeight: 500 }}>{label}</span>
              </div>
              <ChevronRight />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ textAlign: 'center', background: 'var(--yellow-light)', borderRadius: 14, padding: '20px', marginBottom: 16, border: '1px solid #fde68a' }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>KABLEYAN v1.2.0</div>
          <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 12 }}>Connecting every Bale to sustainable Kuryente</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, fontSize: 13, color: 'var(--gray-600)' }}>
            {['Terms', 'Privacy', 'About'].map(l => <span key={l} style={{ cursor: 'pointer', textDecoration: 'underline' }}>{l}</span>)}
          </div>
        </div>

        <button className="btn-outline" onClick={() => setShowSignOut(true)}>Sign Out</button>
      </div>

      {showSignOut && (
        <div className="modal-overlay" onClick={() => setShowSignOut(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 18, textAlign: 'center', marginBottom: 8 }}>Sign Out?</h3>
            <p style={{ fontSize: 14, color: 'var(--gray-600)', textAlign: 'center', marginBottom: 20 }}>Are you sure you want to sign out of your KABLEYAN account?</p>
            <button className="btn-outline" style={{ marginBottom: 10 }} onClick={() => { setShowSignOut(false); setScreen('login'); }}>Sign Out</button>
            <button className="btn-secondary" onClick={() => setShowSignOut(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('splash');
  const mainScreens = ['home', 'submit', 'history', 'kiosks', 'profile'];

  useEffect(() => {
    if (screen === 'splash') {
      const t = setTimeout(() => setScreen('login'), 2200);
      return () => clearTimeout(t);
    }
  }, [screen]);

  const renderScreen = () => {
    switch (screen) {
      case 'splash': return <SplashScreen />;
      case 'login': return <LoginScreen setScreen={setScreen} />;
      case 'signup': return <SignupScreen setScreen={setScreen} />;
      case 'home': return <HomeScreen setScreen={setScreen} />;
      case 'submit': return <SubmitScreen setScreen={setScreen} />;
      case 'history': return <HistoryScreen />;
      case 'kiosks': return <KiosksScreen />;
      case 'profile': return <ProfileScreen setScreen={setScreen} />;
      default: return <LoginScreen setScreen={setScreen} />;
    }
  };

  const showNav = mainScreens.includes(screen);

  return (
    <>
      <Head>
        <title>KABLEYAN – Sustainable Energy App</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      </Head>
      <div className="phone-shell">
        {showNav ? (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {renderScreen()}
            </div>
            <BottomNav active={screen} setScreen={setScreen} />
          </div>
        ) : (
          renderScreen()
        )}
      </div>
    </>
  );
}
