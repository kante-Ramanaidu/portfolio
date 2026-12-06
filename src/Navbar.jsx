import React, { useState, useEffect } from 'react';

const links = ['Home', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Contact'];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleNav = (link) => {
    setMenuOpen(false);
    setActive(link);
    document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        .nav-link {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          background: none;
          border: none;
          color: rgba(160,200,230,0.55);
          cursor: none;
          padding: 6px 4px;
          position: relative;
          transition: color 0.2s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1px;
          background: var(--cyan);
          transform: scaleX(0);
          transition: transform 0.2s;
          box-shadow: 0 0 6px var(--cyan);
        }
        .nav-link:hover, .nav-link.active {
          color: var(--cyan);
          text-shadow: 0 0 8px var(--cyan);
        }
        .nav-link:hover::after, .nav-link.active::after { transform: scaleX(1); }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>

      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: '60px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2rem',
        background: scrolled ? 'rgba(2,4,8,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,245,255,0.1)' : 'none',
        transition: 'all 0.3s',
      }}>
        {/* Logo */}
        <div style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: '1.1rem', letterSpacing: '0.1em' }}>
          <span style={{ color: '#00f5ff', textShadow: '0 0 10px #00f5ff, 0 0 20px #00f5ff55' }}>K</span>
          <span style={{ color: '#bf00ff', textShadow: '0 0 10px #bf00ff' }}>R</span>
          <span style={{ color: 'rgba(0,245,255,0.4)', fontSize: '0.6rem' }}>.EXE</span>
        </div>

        {/* Desktop nav */}
        <ul className="desktop-nav" style={{ display: 'flex', gap: '1.75rem', listStyle: 'none' }}>
          {links.map(l => (
            <li key={l}>
              <button className={`nav-link ${active === l ? 'active' : ''}`} onClick={() => handleNav(l)}>
                <span style={{ color: 'rgba(0,245,255,0.4)', fontSize: '0.6rem' }}>{'>'} </span>
                {l.toUpperCase()}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(m => !m)} style={{
          display: 'none', background: 'none', border: 'none',
          cursor: 'none', flexDirection: 'column', gap: '5px', padding: '4px',
        }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', width: '22px', height: '2px',
              background: '#00f5ff', borderRadius: '1px',
              boxShadow: '0 0 6px #00f5ff',
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: '60px', left: 0, right: 0, zIndex: 999,
          background: 'rgba(2,4,8,0.97)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0,245,255,0.15)',
          padding: '1rem 2rem 2rem',
        }}>
          {links.map(l => (
            <button key={l} onClick={() => handleNav(l)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: 'none', border: 'none',
              borderBottom: '1px solid rgba(0,245,255,0.08)',
              color: active === l ? '#00f5ff' : 'rgba(160,200,230,0.7)',
              fontFamily: 'Orbitron', fontSize: '0.9rem',
              padding: '0.9rem 0', cursor: 'none',
              letterSpacing: '0.1em',
              textShadow: active === l ? '0 0 8px #00f5ff' : 'none',
            }}>{l.toUpperCase()}</button>
          ))}
        </div>
      )}
    </>
  );
}
export default Navbar;