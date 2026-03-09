const starsLayer = document.getElementById('starsLayer');
for (let i = 0; i < 110; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const sz = Math.random() * 2.5 + 0.5;
  Object.assign(s.style, {
    width: sz + 'px', height: sz + 'px',
    top: Math.random() * 100 + '%',
    left: Math.random() * 100 + '%',
    animationDuration: (Math.random() * 3 + 2).toFixed(1) + 's',
    animationDelay: (Math.random() * 4).toFixed(1) + 's'
  });
  starsLayer.appendChild(s);
}

const THEMES = {
  dark: {
    body:       { background: '#0a0b18', color: '#e8e6f0' },
    card:       { background: '#161832', borderColor: 'rgba(255,255,255,0.08)', boxShadow: '0 8px 48px rgba(0,0,0,0.6)' },
    title:      { color: '#e8e6f0' },
    subtitle:   { color: '#7b7a9e' },
    starsLayer: { opacity: '1' },
    sun:        { transform: 'translateY(-160px)', opacity: '0' },
    moon:       { transform: 'translateY(0px)', opacity: '1' },
    horizon:    { background: 'linear-gradient(to top,#1a1040 0%,transparent 100%)', opacity: '1' },
    trackInner: { background: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)' },
    track:      { boxShadow: '0 0 0 2px rgba(201,168,76,0.4),inset 0 2px 6px rgba(0,0,0,0.5)' },
    trackStars: '1', trackClouds: '0',
    thumb:      { transform: 'translateX(0px)', background: 'radial-gradient(circle at 35% 30%,#fffde4,#d9cfa0)', boxShadow: '0 2px 12px rgba(0,0,0,0.5)' },
    thumbIcon:  '🌙',
    badge:      { borderColor: 'rgba(255,255,255,0.08)', color: '#7b7a9e' },
    badgeDot:   '#c9a84c', badgeText: 'Night Mode Active', cardIcon: '🌙',
    lblNight:   { color: '#c9a84c', fontWeight: '600' },
    lblDay:     { color: '#7b7a9e', fontWeight: '400' },
    dcCards:    { background: '#10122a', borderColor: 'rgba(255,255,255,0.07)' },
    dcTitle:    { color: '#7b7a9e' }, dcVal: { color: '#e8e6f0' },
    dcBar:      { background: 'rgba(255,255,255,0.07)' },
    dcFill:     { background: '#c9a84c' },
    divider:    { background: 'rgba(255,255,255,0.08)' },
    note:       { color: '#7b7a9e' }, noteAccent: { color: '#c9a84c' },
    dct1: 'Moonrise', dcv1: '21:04', dcf1w: '72%',
    dcv2: '18°C', dcf2w: '42%', dcv4: 'Low', dcf4w: '18%'
  },
  light: {
    body:       { background: '#f5f0e8', color: '#1a1a2e' },
    card:       { background: '#fffdf7', borderColor: 'rgba(0,0,0,0.08)', boxShadow: '0 8px 48px rgba(0,0,0,0.12)' },
    title:      { color: '#1a1a2e' },
    subtitle:   { color: '#7a6f5e' },
    starsLayer: { opacity: '0' },
    sun:        { transform: 'translateY(0px)', opacity: '1' },
    moon:       { transform: 'translateY(-160px)', opacity: '0' },
    horizon:    { background: 'linear-gradient(to top,#c9e4f5 0%,transparent 100%)', opacity: '1' },
    trackInner: { background: 'linear-gradient(135deg,#87ceeb,#f0e68c,#ffd700)' },
    track:      { boxShadow: '0 0 0 2px rgba(212,134,10,0.4),inset 0 2px 6px rgba(0,0,0,0.1)' },
    trackStars: '0', trackClouds: '1',
    thumb:      { transform: 'translateX(40px)', background: 'radial-gradient(circle at 40% 35%,#ffe57a,#f5a623)', boxShadow: '0 2px 12px rgba(245,166,35,0.6),0 0 20px 4px rgba(245,166,35,0.3)' },
    thumbIcon:  '☀️',
    badge:      { borderColor: 'rgba(0,0,0,0.08)', color: '#7a6f5e' },
    badgeDot:   '#d4860a', badgeText: 'Day Mode Active', cardIcon: '☀️',
    lblNight:   { color: '#7a6f5e', fontWeight: '400' },
    lblDay:     { color: '#d4860a', fontWeight: '600' },
    dcCards:    { background: '#ede8dc', borderColor: 'rgba(0,0,0,0.06)' },
    dcTitle:    { color: '#7a6f5e' }, dcVal: { color: '#1a1a2e' },
    dcBar:      { background: 'rgba(0,0,0,0.07)' },
    dcFill:     { background: '#d4860a' },
    divider:    { background: 'rgba(0,0,0,0.08)' },
    note:       { color: '#7a6f5e' }, noteAccent: { color: '#d4860a' },
    dct1: 'Sunrise', dcv1: '06:18', dcf1w: '55%',
    dcv2: '27°C', dcf2w: '74%', dcv4: 'High', dcf4w: '86%'
  }
};

function applyTheme(name) {
  const t = THEMES[name];
  Object.assign(document.body.style, t.body);
  Object.assign(document.getElementById('card').style, t.card);
  Object.assign(document.getElementById('title').style, t.title);
  Object.assign(document.getElementById('subtitle').style, t.subtitle);
  Object.assign(document.getElementById('starsLayer').style, t.starsLayer);
  Object.assign(document.getElementById('sunEl').style, t.sun);
  Object.assign(document.getElementById('moonEl').style, t.moon);
  Object.assign(document.getElementById('horizon').style, t.horizon);
  Object.assign(document.getElementById('trackInner').style, t.trackInner);
  Object.assign(document.getElementById('track').style, t.track);
  ['ts1','ts2','ts3','ts4'].forEach(id => document.getElementById(id).style.opacity = t.trackStars);
  ['tc1','tc2'].forEach(id => document.getElementById(id).style.opacity = t.trackClouds);
  Object.assign(document.getElementById('thumb').style, t.thumb);
  document.getElementById('thumbIcon').textContent = t.thumbIcon;
  Object.assign(document.getElementById('badge').style, t.badge);
  document.getElementById('badgeDot').style.background = t.badgeDot;
  document.getElementById('badgeText').textContent = t.badgeText;
  document.getElementById('cardIcon').textContent = t.cardIcon;
  Object.assign(document.getElementById('lblNight').style, t.lblNight);
  Object.assign(document.getElementById('lblDay').style, t.lblDay);
  document.querySelectorAll('.demo-card').forEach(el => Object.assign(el.style, t.dcCards));
  document.querySelectorAll('.dc-title').forEach(el => Object.assign(el.style, t.dcTitle));
  document.querySelectorAll('.dc-val').forEach(el => Object.assign(el.style, t.dcVal));
  document.querySelectorAll('.dc-bar').forEach(el => Object.assign(el.style, t.dcBar));
  document.querySelectorAll('.dc-fill').forEach(el => Object.assign(el.style, t.dcFill));
  document.getElementById('dct1').textContent = t.dct1;
  document.getElementById('dcv1').textContent = t.dcv1;
  document.getElementById('dcf1').style.width = t.dcf1w;
  document.getElementById('dcv2').textContent = t.dcv2;
  document.getElementById('dcf2').style.width = t.dcf2w;
  document.getElementById('dcv4').textContent = t.dcv4;
  document.getElementById('dcf4').style.width = t.dcf4w;
  Object.assign(document.getElementById('divider').style, t.divider);
  Object.assign(document.getElementById('note').style, t.note);
  Object.assign(document.getElementById('noteAccent').style, t.noteAccent);
  try { localStorage.setItem('skyTheme', name); } catch(e) {}
}

let current = 'dark';
try { current = localStorage.getItem('skyTheme') || 'dark'; } catch(e) {}
applyTheme(current);

document.getElementById('toggleBtn').addEventListener('click', function() {
  current = current === 'dark' ? 'light' : 'dark';
  applyTheme(current);
});