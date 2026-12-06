import React, { useRef, useEffect, useState } from 'react';

const projects = [
  {
    title: 'ENTERPRISE INTELLIGENCE PLATFORM',
    subtitle: 'Multi-Tenant SaaS with AI Assistant',
    desc: 'A full-stack multi-tenant platform with LSTM demand forecasting, customer segmentation, anomaly detection, and RAG-powered AI assistant.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'TensorFlow', 'Qdrant', 'Docker'],
    highlights: [
      'Handled 20K+ orders, 1K+ products with 100% passing cross-tenant tests',
      'LSTM model achieving WAPE <22% for demand forecasting',
      '95% tool routing accuracy & 80% Recall@5 for RAG assistant',
    ],
    accent: '#00f5ff',
    icon: '🤖',
    github: 'https://github.com/kante-Ramanaidu/Enterprise-Intelligence-Platform',
  },
  {
    title: 'ZEPTO DATA & AI PLATFORM',
    subtitle: 'End-to-End ML & RAG Pipeline',
    desc: 'Web scraping pipeline, ML classification with Random Forest, and RAG-based support assistant deployed with FastAPI and Docker.',
    stack: ['Python', 'scikit-learn', 'LangGraph', 'FastAPI', 'Docker', 'SQLite'],
    highlights: [
      'ML pipeline: 0.7442 F1-score, 0.8287 ROC-AUC with stratified cross-validation',
      'Applied SMOTE to raise recall from 0.6957 to 0.7246',
      'RAG assistant: 9/10 test questions with correct source retrieval',
    ],
    accent: '#bf00ff',
    icon: '🧠',
    github: 'https://github.com/kante-Ramanaidu/zepto-ai-platform',
  },
  {
    title: 'SkillSwap',
    subtitle: 'Peer-to-Peer Skill Sharing Web App',
    desc: 'A full-stack web app where users swap, teach, and learn skills through dynamic matching and interactive study rooms.',
    stack: ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'Socket.io', 'JWT'],
    highlights: [
      'Real-time chat & file sharing via Socket.io',
      'JWT-based auth — improved security by 65%',
      'Communication speed improved by 45%',
    ],
    accent: '#00f5ff',
    icon: '⚡',
    github: 'https://github.com/kante-Ramanaidu/skillswap',
  },
  {
    title: 'ServicePulse',
    subtitle: 'Service Health Monitoring Dashboard',
    desc: 'A full-stack service health monitor that auto-pings registered URLs and classifies status as UP, DEGRADED, or DOWN.',
    stack: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'Docker', 'JWT'],
    highlights: [
      'Auto-pings URLs with response time thresholds',
      'Live status badges: UP / DEGRADED / DOWN',
      'Dockerized for consistent deployment',
    ],
    accent: '#bf00ff',
    icon: '🛡️',
    github: 'https://github.com/your-username/servicepulse',
  },
  {
    title: 'Mood Journal',
    subtitle: 'Mood-Based Journal with Music & Insights',
    desc: 'A full-stack mood tracking app that suggests quotes and music based on user emotions.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'YouTube API'],
    highlights: [
      'Dynamic mood-based song & quote suggestions',
      'Mood history filters (mood, triggers, recent days)',
      'Improved tracking accuracy by 50%',
    ],
    accent: '#00f5ff',
    icon: '🎧',
    github: 'https://github.com/kante-Ramanaidu/mood-journal',
  },
  {
    title: 'Mini Compliance Tracker',
    subtitle: 'Client Task Management System',
    desc: 'A full-stack web app to manage compliance tasks across multiple clients with filtering and status updates.',
    stack: ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'CSS'],
    highlights: [
      'Client-wise task management with CRUD',
      'Task filters by status, category & priority',
      'Search, sorting & summary statistics',
    ],
    accent: '#bf00ff',
    icon: '📊',
    github: 'https://github.com/kante-Ramanaidu/mini-compliance-frontend',
  },
  {
    title: 'To-Do List App',
    subtitle: 'Minimal Productivity & Notes Manager',
    desc: 'A clean and intuitive React app for managing daily tasks and notes.',
    stack: ['React.js', 'CSS'],
    highlights: [
      'Add and delete notes with ease',
      'Simple and intuitive user interface',
      'Responsive and clean design',
    ],
    accent: '#00f5ff',
    icon: '📝',
    github: 'https://github.com/kante-Ramanaidu/keeper',
  },
  {
    title: 'Simon Game',
    subtitle: 'Interactive Memory Challenge Game',
    desc: 'A web-based implementation of the classic Simon memory game with increasing difficulty.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Increasing difficulty with dynamic sequences',
      'Audio-visual feedback for user actions',
      'Game over detection with restart',
    ],
    accent: '#bf00ff',
    icon: '🎮',
    github: 'https://github.com/kante-Ramanaidu/simon',
  },
  {
    title: 'Weather App',
    subtitle: 'Real-Time Weather Forecast Application',
    desc: 'A React-based weather app that fetches live weather data and dynamically updates UI.',
    stack: ['React.js', 'CSS', 'OpenWeatherMap API'],
    highlights: [
      'Real-time weather data fetching',
      'Search functionality for any city',
      'Dynamic UI with weather-based icons',
    ],
    accent: '#00f5ff',
    icon: '🌦️',
    github: 'https://github.com/kante-Ramanaidu/wheather-app',
  },
];

const CARDS = [...projects, ...projects, ...projects];

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  const m = project;
  const isAlt = m.accent === '#bf00ff';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '320px', flexShrink: 0,
        background: hovered ? `rgba(${isAlt ? '191,0,255' : '0,245,255'},0.05)` : 'rgba(6,12,20,0.9)',
        border: `1px solid ${hovered ? m.accent + '55' : m.accent + '18'}`,
        borderTop: `2px solid ${m.accent}`,
        padding: '1.5rem',
        display: 'flex', flexDirection: 'column', gap: '1rem',
        transition: 'all 0.3s',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 48px ${m.accent}22, 0 0 0 1px ${m.accent}22` : 'none',
        clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
        position: 'relative',
      }}
    >
      {/* Scan line on hover */}
      {hovered && (
        <div style={{
          position: 'absolute', left: 0, right: 0, height: '1px',
          background: `linear-gradient(90deg, transparent, ${m.accent}88, transparent)`,
          animation: 'scanMove 1.5s linear infinite',
          pointerEvents: 'none',
        }} />
      )}

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{
          width: '44px', height: '44px',
          background: `${m.accent}10`,
          border: `1px solid ${m.accent}33`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.3rem', flexShrink: 0,
          clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
        }}>{m.icon}</span>
        <div>
          <h3 style={{ fontFamily: 'Orbitron', fontWeight: 700, fontSize: '0.9rem', color: m.accent, margin: 0, letterSpacing: '0.05em', textShadow: hovered ? `0 0 10px ${m.accent}` : 'none' }}>
            {m.title}
          </h3>
          <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'var(--muted)', margin: 0, letterSpacing: '0.05em' }}>{m.subtitle}</p>
        </div>
      </div>

      <p style={{ fontFamily: 'Rajdhani', fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
        {m.desc}
      </p>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {m.highlights.map(h => (
          <li key={h} style={{ display: 'flex', gap: '8px', fontFamily: 'Rajdhani', fontSize: '0.85rem', color: '#e0f0ff', alignItems: 'flex-start' }}>
            <span style={{ color: m.accent, flexShrink: 0, fontFamily: 'Share Tech Mono' }}>▸</span>
            {h}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {m.stack.map(t => (
          <span key={t} style={{
            padding: '2px 8px', fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
            background: `${m.accent}08`, color: m.accent, border: `1px solid ${m.accent}25`,
            clipPath: 'polygon(3px 0%,100% 0%,calc(100% - 3px) 100%,0% 100%)',
          }}>{t}</span>
        ))}
      </div>

      <a href={m.github} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{
        marginTop: 'auto',
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        padding: '7px 16px',
        background: hovered ? `${m.accent}18` : 'transparent',
        border: `1px solid ${m.accent}44`,
        color: m.accent, textDecoration: 'none',
        fontFamily: 'Share Tech Mono', fontSize: '0.72rem', letterSpacing: '0.08em',
        transition: 'background 0.2s',
        alignSelf: 'flex-start',
        clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
        cursor: 'none',
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
        </svg>
        VIEW SOURCE
      </a>
    </div>
  );
}

export default function Projects() {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  const CARD_WIDTH = 320;
  const GAP = 24;
  const STEP = CARD_WIDTH + GAP;
  const SPEED = 0.55;
  const TOTAL_ORIG = projects.length * STEP;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const animate = () => {
      if (!pausedRef.current) {
        posRef.current += SPEED;
        if (posRef.current >= TOTAL_ORIG) posRef.current -= TOTAL_ORIG;
        track.style.transform = `translateX(-${posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [TOTAL_ORIG]);

  return (
    <section id="projects" style={{ padding: '6rem 0', overflow: 'hidden', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: '3.5rem', padding: '0 2rem' }}>
        <p className="section-label"></p>
        <h2 style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '0.05em', color: '#e0f0ff' }}>
          PROJECTS
        </h2>
        <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, transparent, #bf00ff, transparent)', margin: '1rem auto' }} />
        <p style={{ fontFamily: 'Share Tech Mono', color: 'var(--muted)', fontSize: '0.72rem', letterSpacing: '0.1em' }}>
          {paused ? '[ PAUSED ]' : '[ HOVER TO PAUSE // CLICK GITHUB ]'}
        </p>
      </div>

      <div style={{ position: 'relative' }}>
        {/* Fade edges */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '120px', zIndex: 2, background: 'linear-gradient(to right, var(--bg), transparent)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '120px', zIndex: 2, background: 'linear-gradient(to left, var(--bg), transparent)', pointerEvents: 'none' }} />

        <div
          style={{ overflow: 'hidden', padding: '1.5rem 0 2.5rem' }}
          onMouseEnter={() => { pausedRef.current = true; setPaused(true); }}
          onMouseLeave={() => { pausedRef.current = false; setPaused(false); }}
        >
          <div ref={trackRef} style={{ display: 'flex', gap: `${GAP}px`, width: 'max-content', paddingLeft: '2rem', willChange: 'transform' }}>
            {CARDS.map((p, i) => <ProjectCard key={`${p.title}-${i}`} project={p} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
