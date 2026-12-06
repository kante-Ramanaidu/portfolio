import React, { useEffect, useState } from 'react';

const roles = ['Full Stack AI Engineer', 'ML Engineer', 'Data Scientist', 'AI Problem Solver'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const role = roles[roleIdx];
    if (typing) {
      if (displayed.length < role.length) {
        const t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 65);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx(i => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  // Random glitch
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '6rem 2rem 4rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <style>{`
        @keyframes heroGlitch1 {
          0%,100%{clip-path:inset(0 0 100% 0);transform:translate(0)}
          10%{clip-path:inset(5% 0 80% 0);transform:translate(-4px,2px)}
          20%{clip-path:inset(20% 0 60% 0);transform:translate(4px,-2px)}
          30%{clip-path:inset(50% 0 30% 0);transform:translate(-2px,1px)}
          40%{clip-path:inset(75% 0 10% 0);transform:translate(2px,-1px)}
          50%{clip-path:inset(0 0 0 0);transform:translate(0)}
        }
        @keyframes gridPulse {
          0%,100%{opacity:0.04} 50%{opacity:0.08}
        }
        @keyframes fadeUp {
          from{opacity:0;transform:translateY(30px)}
          to{opacity:1;transform:translateY(0)}
        }
        .stat-card {
          text-align:center;
          padding: 1rem 1.5rem;
          border: 1px solid rgba(0,245,255,0.12);
          border-top: 2px solid var(--cyan);
          background: rgba(0,245,255,0.03);
          position: relative;
          clip-path: polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);
          transition: all 0.3s;
        }
        .stat-card:hover {
          border-color: rgba(0,245,255,0.4);
          background: rgba(0,245,255,0.07);
          box-shadow: 0 0 20px rgba(0,245,255,0.1);
        }
      `}</style>

      {/* Grid BG */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(0,245,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.05) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        animation: 'gridPulse 4s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      {/* Corner HUD decorations */}
      {['tl','tr','bl','br'].map(pos => (
        <div key={pos} className={`hud-corner hud-${pos}`} style={{ position: 'absolute' }} />
      ))}

      {/* Glow orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '8%',
        width: '350px', height: '350px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,245,255,0.07) 0%, transparent 70%)',
        animation: 'float 7s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '8%',
        width: '280px', height: '280px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(191,0,255,0.07) 0%, transparent 70%)',
        animation: 'float 9s ease-in-out infinite reverse',
        pointerEvents: 'none',
      }} />

      <div style={{ textAlign: 'center', maxWidth: '860px', position: 'relative', zIndex: 1 }}>
        {/* Status badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          border: '1px solid rgba(34,197,94,0.4)',
          background: 'rgba(34,197,94,0.06)',
          padding: '6px 18px', marginBottom: '2.5rem',
          clipPath: 'polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)',
          animation: 'fadeUp 0.6s 0.1s ease forwards',
          opacity: 0,
        }}>
          <span style={{
            width: '7px', height: '7px', borderRadius: '50%',
            background: '#22c55e', boxShadow: '0 0 8px #22c55e',
            animation: 'blink 2s ease-in-out infinite',
            display: 'inline-block',
          }} />
          <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.7rem', color: '#22c55e', letterSpacing: '0.15em' }}>
             AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        {/* Name with glitch */}
        <div style={{ position: 'relative', marginBottom: '0.5rem', animation: 'fadeUp 0.6s 0.2s ease forwards', opacity: 0 }}>
          <h1 style={{
            fontFamily: 'Orbitron', fontWeight: 900,
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            lineHeight: 1.05, letterSpacing: '-1px',
            color: '#e0f0ff',
          }}>
            KANTE{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00f5ff, #bf00ff)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              filter: glitch ? 'blur(1px)' : 'none',
              transition: 'filter 0.1s',
            }}>RAMANAIDU</span>
          </h1>
          {/* Glitch layer */}
          {glitch && (
            <h1 aria-hidden style={{
              fontFamily: 'Orbitron', fontWeight: 900,
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              lineHeight: 1.05, letterSpacing: '-1px',
              color: '#bf00ff',
              position: 'absolute', inset: 0,
              animation: 'heroGlitch1 0.2s steps(1) forwards',
              opacity: 0.7,
              userSelect: 'none',
            }}>
              KANTE RAMANAIDU
            </h1>
          )}
        </div>

        {/* Typewriter */}
        <div style={{
          fontFamily: 'Share Tech Mono', fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
          color: 'var(--muted)', marginTop: '1rem', height: '2rem',
          animation: 'fadeUp 0.6s 0.35s ease forwards', opacity: 0,
        }}>
          <span style={{ color: '#00f5ff', textShadow: '0 0 8px #00f5ff' }}>$~ </span>
          <span style={{ color: '#bf00ff' }}>{displayed}</span>
          <span style={{ animation: 'blink 1s step-end infinite', color: '#00f5ff' }}>█</span>
        </div>

        {/* Bio */}
        <p style={{
          marginTop: '1.75rem', fontSize: '1rem',
          color: 'var(--muted)', lineHeight: 1.8, maxWidth: '580px', margin: '1.75rem auto 0',
          fontFamily: 'Rajdhani', letterSpacing: '0.03em',
          animation: 'fadeUp 0.6s 0.5s ease forwards', opacity: 0,
          borderLeft: '2px solid rgba(0,245,255,0.3)',
          paddingLeft: '1rem',
        }}>
          AI Engineer with hands-on experience translating business problems into end-to-end data and AI solutions.
          Skilled in ML workflows, RAG systems, and full-stack integration with React, FastAPI, and AWS.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex', gap: '1rem', justifyContent: 'center',
          marginTop: '2.5rem', flexWrap: 'wrap',
          animation: 'fadeUp 0.6s 0.65s ease forwards', opacity: 0,
        }}>
          <a href="https://github.com/kante-Ramanaidu" target="_blank" rel="noreferrer" style={{
            fontFamily: 'Orbitron', fontSize: '0.72rem', fontWeight: 700,
            letterSpacing: '0.12em', padding: '12px 28px',
            background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,0,255,0.15))',
            border: '1px solid rgba(0,245,255,0.5)',
            color: '#00f5ff', textDecoration: 'none',
            clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
            transition: 'all 0.3s',
            boxShadow: '0 0 20px rgba(0,245,255,0.15)',
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(0,245,255,0.4)'; e.currentTarget.style.background = 'rgba(0,245,255,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 20px rgba(0,245,255,0.15)'; e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,0,255,0.15))'; }}
          >
            GITHUB
          </a>
          <a href="https://linkedin.com/in/ramkante" target="_blank" rel="noreferrer" style={{
            fontFamily: 'Orbitron', fontSize: '0.72rem', fontWeight: 700,
            letterSpacing: '0.12em', padding: '12px 28px',
            background: 'transparent', border: '1px solid rgba(191,0,255,0.4)',
            color: '#bf00ff', textDecoration: 'none',
            clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(191,0,255,0.4)'; e.currentTarget.style.background = 'rgba(191,0,255,0.15)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = 'transparent'; }}
          >
             LINKEDIN
          </a>
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} style={{
            fontFamily: 'Orbitron', fontSize: '0.72rem', fontWeight: 700,
            letterSpacing: '0.12em', padding: '12px 28px',
            background: 'transparent', border: '1px solid rgba(34,197,94,0.4)',
            color: '#22c55e', cursor: 'none',
            clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(34,197,94,0.4)'; e.currentTarget.style.background = 'rgba(34,197,94,0.1)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = 'transparent'; }}
          >
             CONTACT
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: '1.5rem', justifyContent: 'center',
          marginTop: '4rem', flexWrap: 'wrap',
          animation: 'fadeUp 0.6s 0.8s ease forwards', opacity: 0,
        }}>
          {[
            { val: '400+', label: 'DSA Problems', color: '#00f5ff' },
            { val: '10+', label: 'Projects DEPLOYED', color: '#bf00ff' },
            { val: '2', label: 'Internships', color: '#22c55e' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: '1.9rem', color: s.color, textShadow: `0 0 10px ${s.color}` }}>
                {s.val}
              </div>
              <div style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.15em', marginTop: '4px' }}>
                {s.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
