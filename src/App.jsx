import React, { useEffect, useMemo, useRef, useState } from 'react';

const initialPlayers = [
  { id: 1, name: 'Aarav Patil', sport: 'Football', position: 'Forward', age: 18, city: 'Pune, Maharashtra', score: 94, level: 'State', avatar: 'AP', skills: ['Speed', 'Finishing', 'Agility'], bio: 'Attacking player focused on speed, movement and finishing. Looking for academy trials.' },
  { id: 2, name: 'Meera Deshmukh', sport: 'Athletics', position: 'Sprinter', age: 17, city: 'Nashik, Maharashtra', score: 91, level: 'District', avatar: 'MD', skills: ['Acceleration', 'Endurance', 'Discipline'], bio: '100m and 200m sprinter with a strong training routine and a goal to compete nationally.' },
  { id: 3, name: 'Rohan Jadhav', sport: 'Kabaddi', position: 'Raider', age: 19, city: 'Kolhapur, Maharashtra', score: 89, level: 'State', avatar: 'RJ', skills: ['Agility', 'Balance', 'Quick reflexes'], bio: 'Kabaddi raider with competitive experience and strong court awareness.' },
  { id: 4, name: 'Sana Shaikh', sport: 'Badminton', position: 'Singles', age: 16, city: 'Mumbai, Maharashtra', score: 87, level: 'District', avatar: 'SS', skills: ['Footwork', 'Stamina', 'Accuracy'], bio: 'Dedicated badminton player looking for coaching and tournament opportunities.' },
  { id: 5, name: 'Vivaan More', sport: 'Cricket', position: 'All-rounder', age: 18, city: 'Satara, Maharashtra', score: 85, level: 'School', avatar: 'VM', skills: ['Batting', 'Bowling', 'Fielding'], bio: 'All-rounder who enjoys team cricket and structured practice.' },
  { id: 6, name: 'Isha Kulkarni', sport: 'Football', position: 'Midfielder', age: 17, city: 'Pimpri, Maharashtra', score: 83, level: 'District', avatar: 'IK', skills: ['Passing', 'Vision', 'Stamina'], bio: 'Midfielder with a focus on passing accuracy, teamwork and match awareness.' }
];

const scholarships = [
  { title: 'Khelo India Youth Games pathway', type: 'Government opportunity', detail: 'Explore talent identification, competition and development opportunities through the Khelo India ecosystem.', tag: 'National', icon: '🏅' },
  { title: 'State Sports Development Support', type: 'State-level support', detail: 'Check your state sports department for athlete development assistance, coaching and competition support.', tag: 'State', icon: '🏆' },
  { title: 'Academy Talent Scholarship', type: 'Academy scholarship', detail: 'A sample opportunity for high-potential athletes seeking reduced-fee training at partner academies.', tag: 'Training', icon: '🎓' }
];

function readStore(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}

function App() {
  const [page, setPage] = useState('Overview');
  const [role, setRole] = useState(() => readStore('ts-role', 'Player'));
  const [profile, setProfile] = useState(() => readStore('ts-profile', {
    name: 'Dnyaneshwari Galande', sport: 'Kabaddi', position: 'All-rounder', age: '20',
    city: 'Pune, Maharashtra', level: 'College', bio: 'Passionate athlete working to improve performance and find the right opportunities.'
  }));
  const [players, setPlayers] = useState(() => readStore('ts-players', initialPlayers));
  const [saved, setSaved] = useState(() => readStore('ts-saved', [1, 3]));
  const [query, setQuery] = useState('');
  const [sportFilter, setSportFilter] = useState('All sports');
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [notice, setNotice] = useState('');
  const [video, setVideo] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [messages, setMessages] = useState([
    { from: 'Coach Rahul', text: 'Hello! I reviewed your profile. Are you available for a trial this weekend?', time: '10:42 AM' },
    { from: 'You', text: 'Thank you! Yes, I would be interested.', time: '10:45 AM' }
  ]);
  const [messageText, setMessageText] = useState('');
  const [editMode, setEditMode] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => { localStorage.setItem('ts-role', JSON.stringify(role)); }, [role]);
  useEffect(() => { localStorage.setItem('ts-profile', JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem('ts-players', JSON.stringify(players)); }, [players]);
  useEffect(() => { localStorage.setItem('ts-saved', JSON.stringify(saved)); }, [saved]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const filteredPlayers = useMemo(() => players.filter(p => {
    const matchesText = `${p.name} ${p.sport} ${p.position} ${p.city}`.toLowerCase().includes(query.toLowerCase());
    return matchesText && (sportFilter === 'All sports' || p.sport === sportFilter);
  }), [players, query, sportFilter]);

  const go = (name) => { setPage(name); setSelectedPlayer(null); };
  const toggleSaved = (id) => setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const uploadFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) { setNotice('Please select a video file.'); return; }
    setVideo({ name: file.name, url: URL.createObjectURL(file) });
    setAnalysis(null);
  };
  const runAnalysis = () => {
    if (!video) { setNotice('Upload a practice video first.'); return; }
    setAnalysis({ score: 86, speed: 88, balance: 82, consistency: 87, note: 'Good movement control detected in this demo report. Keep practising footwork and balance.' });
    setNotice('Demo analysis report generated.');
  };
  const saveProfile = (event) => {
    event.preventDefault(); setEditMode(false); setNotice('Profile updated successfully.');
  };
  const sendMessage = (event) => {
    event.preventDefault();
    if (!messageText.trim()) return;
    setMessages(old => [...old, { from: 'You', text: messageText.trim(), time: 'Now' }]);
    setMessageText('');
  };

  const navGroups = [
    { label: 'WORKSPACE', items: [{ name: 'Overview', icon: '▦' }, { name: 'Discover talent', icon: '⌕' }, { name: 'Video analysis', icon: '▶' }, { name: 'Scholarships', icon: '♧' }] },
    { label: 'MY ACCOUNT', items: [{ name: 'Messages', icon: '✉' }, { name: 'My profile', icon: '◉' }] }
  ];

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">T</div><div><b>TalentScout<span>AI</span></b><small>SPORTS DISCOVERY</small></div></div>
      <div className="role-switch"><span>WORKSPACE</span><select value={role} onChange={e => { setRole(e.target.value); setNotice(`Switched to ${e.target.value} view.`); }}><option>Player</option><option>Coach</option></select></div>
      {navGroups.map(group => <div className="nav-group" key={group.label}><p>{group.label}</p>{group.items.map(item => <button key={item.name} className={`nav-item ${page === item.name ? 'active' : ''}`} onClick={() => go(item.name)}><span className="nav-icon">{item.icon}</span>{item.name}{item.name === 'Messages' && <i className="nav-dot" />}</button>)}</div>)}
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><b>Need a hand?</b><p>Our team is here to help you get discovered.</p><button onClick={() => setNotice('Support centre: support@talentscout.ai')}>Visit help centre ↗</button></div><div className="user-mini"><div className="avatar">DG</div><div><b>{profile.name}</b><small>{role} account</small></div><button title="My profile" onClick={() => go('My profile')}>···</button></div></div>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div><div className="top-actions"><div className="status-pill"><i /> Platform demo</div><button className="icon-button" onClick={() => setNotice('You are all caught up!')} aria-label="Notifications">♧<em /></button><div className="top-avatar">DG</div></div></header>
      <div className="content">
        {page === 'Overview' && <Overview role={role} profile={profile} players={players} saved={saved} go={go} setSelectedPlayer={setSelectedPlayer} />}
        {page === 'Discover talent' && <Discover players={filteredPlayers} query={query} setQuery={setQuery} sportFilter={sportFilter} setSportFilter={setSportFilter} saved={saved} toggleSaved={toggleSaved} setSelectedPlayer={setSelectedPlayer} role={role} />}
        {page === 'Video analysis' && <section><PageHeading eyebrow="AI PERFORMANCE LAB" title="Video analysis" subtitle="Turn your practice footage into actionable performance insights." /><div className="analysis-grid"><div className="panel upload-panel"><div className="panel-heading"><div><h3>Upload practice video</h3><p>Choose a short skill-drill or match clip.</p></div><span className="soft-badge">MP4 · MOV</span></div><div className="dropzone" onClick={() => fileRef.current?.click()}><input ref={fileRef} type="file" accept="video/*" onChange={uploadFile} hidden/><div className="upload-icon">↑</div><b>{video ? video.name : 'Drop your video here'}</b><p>{video ? 'Video selected. You can generate a demo report.' : 'or click to browse from your device'}</p><button className="button button-outline">Choose video</button></div>{video && <video className="video-preview" src={video.url} controls /> }<div className="upload-foot"><span>🔒 Your video stays in this browser demo.</span><button className="button button-primary" onClick={runAnalysis}>✦ Analyse video</button></div></div><div className="panel how-panel"><h3>How it works</h3>{[['01','Upload','Add a video of your practice drill.'],['02','AI assessment','Pose-estimation can examine body movement.'],['03','Get insights','Review scores and areas to improve.']].map(x=><div className="how-step" key={x[0]}><span>{x[0]}</span><div><b>{x[1]}</b><p>{x[2]}</p></div></div>)}<div className="notice-box">ⓘ <span>This prototype uses a sample report. Real pose estimation requires a trained/integrated AI model and backend.</span></div></div></div>{analysis && <div className="panel report-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR DEMO REPORT</span><h3>Performance snapshot</h3></div><div className="score-circle">{analysis.score}<small>/100</small></div></div><div className="metric-list">{[['Speed',analysis.speed],['Balance',analysis.balance],['Consistency',analysis.consistency]].map(([label,val])=><div className="metric" key={label}><div><span>{label}</span><b>{val}%</b></div><div className="progress"><i style={{width:`${val}%`}} /></div></div>)}</div><p className="report-note">✦ {analysis.note}</p></div>}</section>}
        {page === 'Scholarships' && <section><PageHeading eyebrow="FUND YOUR POTENTIAL" title="Scholarships & opportunities" subtitle="Explore support pathways that can help you continue your sporting journey."/><div className="scholarship-banner"><div><span className="eyebrow light">YOUR NEXT OPPORTUNITY STARTS HERE</span><h2>Talent deserves<br/>the right support.</h2><p>Find development programmes, training support and financial assistance.</p></div><div className="banner-art">🏆</div></div><div className="section-title"><div><h3>Opportunities to explore</h3><p>Review eligibility and official programme details before applying.</p></div><span className="soft-badge">3 opportunities</span></div><div className="scholarship-grid">{scholarships.map((s,i)=><div className="panel scholarship-card" key={s.title}><div className="scholar-icon">{s.icon}</div><span className="soft-badge">{s.tag}</span><h3>{s.title}</h3><small>{s.type}</small><p>{s.detail}</p><button className="text-button" onClick={() => setNotice('Opportunity saved to your shortlist.')}>Save opportunity ↗</button></div>)}</div></section>}
        {page === 'Messages' && <section><PageHeading eyebrow="STAY CONNECTED" title="Messages" subtitle="Connect with coaches, academies and sports professionals."/><div className="panel chat-panel"><div className="chat-head"><div className="avatar coach-avatar">CR</div><div><b>Coach Rahul</b><small><i className="online-dot"/> Active recently</small></div><span className="soft-badge">Academy coach</span></div><div className="chat-body">{messages.map((m,i)=><div key={i} className={`message-row ${m.from === 'You' ? 'mine' : ''}`}><div className="message-bubble"><small>{m.from} · {m.time}</small><p>{m.text}</p></div></div>)}</div><form className="chat-compose" onSubmit={sendMessage}><input value={messageText} onChange={e=>setMessageText(e.target.value)} placeholder="Write a message..." /><button className="button button-primary">Send ↑</button></form></div></section>}
        {page === 'My profile' && <section><PageHeading eyebrow="YOUR ATHLETE IDENTITY" title="My profile" subtitle="Keep your sports profile updated so the right people can discover you."/><div className="profile-layout"><div className="panel profile-summary"><div className="profile-cover"/><div className="profile-big-avatar">DG</div><h2>{profile.name}</h2><p>{profile.sport} · {profile.position}</p><span className="soft-badge">✓ Player profile</span><div className="profile-stats"><div><b>{saved.length}</b><small>Saved players</small></div><div><b>86</b><small>Demo score</small></div><div><b>78%</b><small>Profile complete</small></div></div></div><div className="panel edit-panel"><div className="panel-heading"><div><h3>Personal & sports details</h3><p>These details appear on your player profile.</p></div><button className="button button-outline" onClick={()=>setEditMode(!editMode)}>{editMode?'Cancel':'Edit profile'}</button></div><form onSubmit={saveProfile} className="profile-form">{[['name','Full name'],['sport','Sport'],['position','Playing position'],['age','Age'],['city','City / State'],['level','Competition level']].map(([key,label])=><label key={key}>{label}<input value={profile[key] || ''} disabled={!editMode} onChange={e=>setProfile({...profile,[key]:e.target.value})}/></label>)}<label className="full-field">About you<textarea disabled={!editMode} value={profile.bio} onChange={e=>setProfile({...profile,bio:e.target.value})}/></label>{editMode && <button className="button button-primary full-field">Save changes</button>}</form></div></div></section>}
        {selectedPlayer && <div className="modal-backdrop" onClick={()=>setSelectedPlayer(null)}><div className="player-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedPlayer(null)}>×</button><div className="player-modal-top"><div className="player-avatar large">{selectedPlayer.avatar}</div><div><span className="eyebrow">PLAYER PROFILE</span><h2>{selectedPlayer.name}</h2><p>{selectedPlayer.sport} · {selectedPlayer.position}</p></div><div className="modal-score">{selectedPlayer.score}<small>AI score</small></div></div><p className="modal-bio">{selectedPlayer.bio}</p><div className="detail-grid"><div><small>AGE</small><b>{selectedPlayer.age} years</b></div><div><small>LOCATION</small><b>{selectedPlayer.city}</b></div><div><small>LEVEL</small><b>{selectedPlayer.level}</b></div></div><h4>Key strengths</h4><div className="skill-tags">{selectedPlayer.skills.map(s=><span key={s}>{s}</span>)}</div><button className="button button-primary modal-action" onClick={()=>{setSelectedPlayer(null);go('Messages');}}>✉ Message player / coach</button></div></div>}
      </div>
    </main>
    {notice && <div className="toast">✓ {notice}</div>}
  </div>;
}

function PageHeading({eyebrow,title,subtitle}) { return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p></div>; }

function Overview({role,profile,players,saved,go,setSelectedPlayer}) {
  const top = [...players].sort((a,b)=>b.score-a.score).slice(0,3);
  return <section><div className="welcome-row"><div><span className="eyebrow">THURSDAY, YOUR JOURNEY CONTINUES</span><h1>Good day, {profile.name.split(' ')[0]} <span>✦</span></h1><p>{role==='Player'?'Your next opportunity could be one practice away.':'Discover promising athletes and build your next winning team.'}</p></div><button className="button button-primary" onClick={()=>go(role==='Player'?'Video analysis':'Discover talent')}>{role==='Player'?'↑ Upload performance video':'⌕ Explore players'}</button></div>
    <div className="hero-card"><div className="hero-copy"><span className="eyebrow light">YOUR TALENT. YOUR OPPORTUNITY.</span><h2>Every champion<br/>starts somewhere.</h2><p>Make your skills visible. Let data open doors to coaches, academies and opportunities.</p><button className="button button-white" onClick={()=>go('My profile')}>Complete your profile <span>→</span></button></div><div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-ball">⚽</div><div className="floating-score"><span>✦ AI TALENT SCORE</span><b>86<small>/100</small></b><i>↑ Great potential</i></div><div className="floating-tag">✦ Talent is everywhere</div></div></div>
    <div className="stats-grid"><Stat icon="◉" label="Profile views" value="1,248" change="+12.8% this month"/><Stat icon="✦" label="Talent score" value="86 / 100" change="Strong potential"/><Stat icon="♧" label="Opportunities" value="08" change="3 new matches"/><Stat icon="♡" label="Shortlisted" value={String(saved.length).padStart(2,'0')} change="Your saved talent"/></div>
    <div className="dashboard-columns"><div className="panel"><div className="panel-heading"><div><h3>{role==='Player'?'Recommended athletes':'Top emerging talent'}</h3><p>Profiles gaining attention on TalentScout AI</p></div><button className="text-button" onClick={()=>go('Discover talent')}>View all →</button></div><div className="talent-list">{top.map(p=><button className="talent-row" key={p.id} onClick={()=>setSelectedPlayer(p)}><div className="player-avatar">{p.avatar}</div><div className="talent-info"><b>{p.name}</b><small>{p.sport} · {p.position} · {p.city.split(',')[0]}</small></div><div className="mini-score"><b>{p.score}</b><small>AI score</small></div><span className="row-arrow">↗</span></button>)}</div></div><div className="panel progress-panel"><div className="panel-heading"><div><h3>Profile strength</h3><p>Stand out to scouts and coaches</p></div><span className="progress-percent">78%</span></div><div className="progress large-progress"><i style={{width:'78%'}}/></div><div className="check-row"><span className="check done">✓</span><div><b>Basic details</b><small>Your personal information is added</small></div></div><div className="check-row"><span className="check done">✓</span><div><b>Sports information</b><small>Your sport and position are set</small></div></div><div className="check-row"><span className="check pending">＋</span><div><b>Add performance video</b><small>Show your skills in action</small></div></div><button className="button button-outline full-button" onClick={()=>go('My profile')}>Improve my profile →</button></div></div>
    </section>;
}
function Stat({icon,label,value,change}) { return <div className="panel stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><small>{label}</small></div><b className="stat-value">{value}</b><span className="stat-change">{change}</span></div>; }

function Discover({players,query,setQuery,sportFilter,setSportFilter,saved,toggleSaved,setSelectedPlayer,role}) {
  const sports = ['All sports','Football','Kabaddi','Athletics','Badminton','Cricket'];
  return <section><PageHeading eyebrow="THE TALENT NETWORK" title={role==='Coach'?'Discover athletes':'Discover talent'} subtitle="Explore athletes, compare performance profiles and connect with the next generation of sports talent."/><div className="discover-toolbar"><div className="search-box"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, sport or location..."/></div><select value={sportFilter} onChange={e=>setSportFilter(e.target.value)}>{sports.map(s=><option key={s}>{s}</option>)}</select><span className="results-count">{players.length} athletes found</span></div><div className="player-grid">{players.map(p=><article className="panel player-card" key={p.id}><div className="player-card-top"><div className="player-avatar">{p.avatar}</div><button className={`save-button ${saved.includes(p.id)?'saved':''}`} onClick={()=>toggleSaved(p.id)} title="Save player">{saved.includes(p.id)?'♥':'♡'}</button></div><h3>{p.name}</h3><p className="player-meta">{p.sport} · {p.position}</p><div className="player-location">⌖ {p.city} <span>· {p.age} yrs</span></div><div className="card-divider"/><div className="card-bottom"><div><small>AI TALENT SCORE</small><b className="card-score">{p.score}<span>/100</span></b></div><button className="button button-outline" onClick={()=>setSelectedPlayer(p)}>View profile ↗</button></div></article>)}</div>{players.length===0 && <div className="empty-state">No athletes match your search. Try another name or sport.</div>}</section>;
}

export default App;