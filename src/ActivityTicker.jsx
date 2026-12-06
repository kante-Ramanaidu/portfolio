import React from 'react';

const sentences = [
  { id: 'track1', text: 'Currently doing DSA in Java with consistent streak', duration: '16s' },
  { id: 'track2', text: 'Learning AI & ML by IIT PATNA (masai school)', duration: '20s' },
];

const LeetCodeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125 2.328l.001.015a5.354 5.354 0 0 0 1.73 3.184 5.652 5.652 0 0 0 3.594 1.327h.077a5.647 5.647 0 0 0 3.84-1.517l.097-.09.073-.074 2.455-2.455a.31.31 0 0 0-.013-.44l-1.257-1.257a.31.31 0 0 0-.44 0l-2.456 2.456-.073.073a3.648 3.648 0 0 1-2.473.977 3.628 3.628 0 0 1-2.309-.851 3.345 3.345 0 0 1-1.073-1.988 3.33 3.33 0 0 1 .078-1.46 3.255 3.255 0 0 1 .748-1.298l3.855-4.126 5.406-5.788a.31.31 0 0 1 .44 0l2.596 2.596a.31.31 0 0 1 0 .44l-3.61 3.61a.31.31 0 0 0 0 .44l1.257 1.256a.31.31 0 0 0 .44 0l3.61-3.61a2.345 2.345 0 0 0 0-3.316L14.445.437A1.374 1.374 0 0 0 13.483 0z" fill="#FFA116"/>
    <path d="M20.883 12.063a.31.31 0 0 0-.44 0l-1.257 1.257a.31.31 0 0 0 0 .44l1.59 1.59a.31.31 0 0 1 0 .44l-5.883 5.883a.31.31 0 0 1-.44 0l-2.596-2.596a.31.31 0 0 1 0-.44l3.61-3.61a.31.31 0 0 0 0-.44l-1.257-1.257a.31.31 0 0 0-.44 0l-3.61 3.61a2.345 2.345 0 0 0 0 3.316l2.596 2.596a2.345 2.345 0 0 0 3.316 0l5.883-5.883a2.345 2.345 0 0 0 0-3.316l-1.072-1.59z" fill="#FFA116"/>
  </svg>
);

const GFGIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-1.108-.703 4.01 4.01 0 0 1-.79-1.078H11.9a4.01 4.01 0 0 1-.79 1.078 3.79 3.79 0 0 1-1.108.703 4.51 4.51 0 0 1-3.116.016 3.691 3.691 0 0 1-1.104-.695 3.639 3.639 0 0 1-.565-.745A3.674 3.674 0 0 1 4.77 13.1a3.71 3.71 0 0 1 .217-1.416 3.79 3.79 0 0 1 .93-1.42 4.01 4.01 0 0 1 1.396-.897A4.27 4.27 0 0 1 8.84 9.05a4.14 4.14 0 0 1 2.264.67l.896-.547a5.24 5.24 0 0 0-1.42-.852A5.37 5.37 0 0 0 8.84 8a5.47 5.47 0 0 0-2.07.39 5.2 5.2 0 0 0-1.727 1.1 4.96 4.96 0 0 0-1.17 1.742A4.88 4.88 0 0 0 3.5 13.1a4.84 4.84 0 0 0 .397 1.97 4.91 4.91 0 0 0 1.106 1.59 5.14 5.14 0 0 0 1.67 1.055 5.55 5.55 0 0 0 2.09.382 5.51 5.51 0 0 0 2.04-.373 5.09 5.09 0 0 0 1.664-1.045 4.87 4.87 0 0 0 1.025-1.48h1.016a4.87 4.87 0 0 0 1.025 1.48 5.09 5.09 0 0 0 1.664 1.045 5.51 5.51 0 0 0 2.04.373 5.55 5.55 0 0 0 2.09-.382 5.14 5.14 0 0 0 1.67-1.055 4.91 4.91 0 0 0 1.106-1.59A4.84 4.84 0 0 0 23.5 13.1a4.88 4.88 0 0 0-.373-1.868 4.96 4.96 0 0 0-1.17-1.742A5.2 5.2 0 0 0 20.23 8.39 5.47 5.47 0 0 0 18.16 8a5.37 5.37 0 0 0-1.74.271 5.24 5.24 0 0 0-1.42.852l.896.547A4.14 4.14 0 0 1 18.16 9.05a4.27 4.27 0 0 1 1.527.317 4.01 4.01 0 0 1 1.396.897 3.79 3.79 0 0 1 .93 1.42 3.71 3.71 0 0 1 .217 1.416 3.674 3.674 0 0 1-.38 1.215z" fill="#2F8D46"/>
    <path d="M11 13.1H8.3a.5.5 0 0 1 0-1H11a.5.5 0 0 1 0 1zm4.7 0H13a.5.5 0 0 1 0-1h2.7a.5.5 0 0 1 0 1z" fill="#2F8D46"/>
  </svg>
);

const TickerTrack = ({ text, duration, color }) => {
  const items = Array(8).fill(text);
  return (
    <div style={{
      overflow: 'hidden',
      borderTop: `1px solid ${color}22`,
      borderBottom: `1px solid ${color}22`,
      padding: '10px 0',
      background: `linear-gradient(90deg, transparent, ${color}04, transparent)`,
      position: 'relative',
    }}>
      {/* Scan glow line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: `linear-gradient(90deg, transparent, ${color}66, transparent)`,
        boxShadow: `0 0 8px ${color}`,
      }} />
      <div style={{
        display: 'flex', width: 'max-content',
        animation: `snakeScroll ${duration} linear infinite`,
      }}>
        {items.map((t, i) => (
          <span key={i} style={{
            whiteSpace: 'nowrap', fontFamily: 'Share Tech Mono',
            fontSize: '0.82rem', letterSpacing: '0.08em',
            padding: '0 2.5rem',
            display: 'flex', alignItems: 'center', gap: '0.8rem',
            color: '#e0f0ff',
          }}>
            <span style={{ color, textShadow: `0 0 8px ${color}` }}>{'>'}</span>
            {t}
            <span style={{
              display: 'inline-block', width: '4px', height: '4px',
              background: color, boxShadow: `0 0 6px ${color}`,
              flexShrink: 0,
            }} />
          </span>
        ))}
      </div>
    </div>
  );
};

 function ActivityTicker() {
  return (
    <section style={{ padding: '4rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
      <style>{`
        @keyframes snakeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .profile-btn-cyber {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 20px; cursor: none;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.72rem; letter-spacing: 0.1em;
          border: 1px solid rgba(0,245,255,0.3);
          background: transparent; color: #00f5ff;
          clip-path: polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);
          transition: all 0.3s; text-decoration: none;
        }
        .profile-btn-cyber:hover {
          background: rgba(0,245,255,0.1);
          border-color: rgba(0,245,255,0.6);
          box-shadow: 0 0 20px rgba(0,245,255,0.25);
          text-shadow: 0 0 8px #00f5ff;
        }
      `}</style>

      {/* Ticker 1 */}
      <div style={{ marginBottom: '2rem' }}>
        <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: '#00f5ff', letterSpacing: '0.2em', marginBottom: '0.5rem', textShadow: '0 0 8px #00f5ff' }}>
           CURRENTLY EXECUTING
        </p>
        <TickerTrack text={sentences[0].text} duration={sentences[0].duration} color="#00f5ff" />
        <div style={{ display: 'flex', gap: '12px', marginTop: '1rem', justifyContent: 'center' }}>
          <a className="profile-btn-cyber" href="https://leetcode.com/u/ram_kante-0/" target="_blank" rel="noreferrer">
            <LeetCodeIcon /> LEETCODE
          </a>
          <a className="profile-btn-cyber" href="https://www.geeksforgeeks.org/user/ramkanouyn/" target="_blank" rel="noreferrer"
            style={{ borderColor: 'rgba(191,0,255,0.3)', color: '#bf00ff' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(191,0,255,0.1)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(191,0,255,0.25)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <GFGIcon /> GEEKSFORGEEKS
          </a>
        </div>
      </div>
    </section>
  );
}
export default ActivityTicker;