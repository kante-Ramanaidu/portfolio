import React, { useState } from 'react';

const EmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="2" fill="#EA4335" opacity="0.8"/>
    <path d="M4 8.5C4 7.67 4.67 7 5.5 7H18.5C19.33 7 20 7.67 20 8.5V15.5C20 16.33 19.33 17 18.5 17H5.5C4.67 17 4 16.33 4 15.5V8.5Z" fill="white" opacity="0.9"/>
    <path d="M4 8.5L12 13L20 8.5" stroke="#EA4335" strokeWidth="1.5"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="2" fill="#22c55e" opacity="0.8"/>
    <path d="M8.5 5H6C5.45 5 5 5.45 5 6C5 14.28 11.72 21 20 21C20.55 21 21 20.55 21 20V17.51C21 16.96 20.55 16.51 20 16.51C18.76 16.51 17.55 16.31 16.43 15.94C16.08 15.82 15.69 15.9 15.41 16.17L13.91 17.67C11.38 16.38 9.62 14.62 8.33 12.09L9.83 10.59C10.1 10.31 10.18 9.92 10.06 9.57C9.69 8.45 9.49 7.24 9.49 6C9.5 5.45 9.05 5 8.5 5Z" fill="white"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="2" fill="#24292F"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 4C7.58 4 4 7.58 4 12C4 15.54 6.29 18.53 9.47 19.59C9.87 19.66 10.02 19.42 10.02 19.21C10.02 19.02 10.01 18.39 10.01 17.72C8 18.09 7.48 17.23 7.32 16.78C7.23 16.55 6.84 15.84 6.5 15.65C6.22 15.5 5.82 15.13 6.49 15.12C7.12 15.11 7.57 15.7 7.72 15.94C8.44 17.15 9.59 16.81 10.05 16.6C10.12 16.08 10.33 15.73 10.56 15.53C8.78 15.33 6.92 14.64 6.92 11.58C6.92 10.71 7.23 9.99 7.74 9.43C7.66 9.23 7.38 8.41 7.82 7.31C7.82 7.31 8.49 7.1 10.02 8.13C10.66 7.95 11.34 7.86 12.02 7.86C12.7 7.86 13.38 7.95 14.02 8.13C15.55 7.09 16.22 7.31 16.22 7.31C16.66 8.41 16.38 9.23 16.3 9.43C16.81 9.99 17.12 10.7 17.12 11.58C17.12 14.65 15.25 15.33 13.47 15.53C13.76 15.78 14.01 16.26 14.01 17.01C14.01 18.08 14 18.94 14 19.21C14 19.42 14.15 19.67 14.55 19.59C17.71 18.53 20 15.53 20 12C20 7.58 16.42 4 12 4Z" fill="white"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="2" fill="#0A66C2"/>
    <path d="M7.5 9.5H5V18H7.5V9.5ZM6.25 8.5C7.08 8.5 7.75 7.83 7.75 7C7.75 6.17 7.08 5.5 6.25 5.5C5.42 5.5 4.75 6.17 4.75 7C4.75 7.83 5.42 8.5 6.25 8.5ZM19 18H16.5V13.75C16.5 12.09 15.84 11.5 14.86 11.5C13.83 11.5 12.87 12.31 12.87 13.8V18H10.37V9.5H12.75V10.62C13.1 9.93 14.03 9.25 15.38 9.25C16.9 9.25 19 10.09 19 13.12V18Z" fill="white"/>
  </svg>
);

export const Contact = () => {
  const [copied, setCopied] = useState('');

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const contactItems = [
    { label: 'Email', value: 'ramkante84@gmail.com', icon: <EmailIcon />, copyVal: 'ramkante84@gmail.com', color: '#00f5ff' },
    { label: 'Phone', value: '+91 7396619889', icon: <PhoneIcon />, copyVal: '+917396619889', color: '#22c55e' },
    { label: 'GitHub', value: 'github.com/kante-Ramanaidu', icon: <GitHubIcon />, link: 'https://github.com/kante-Ramanaidu', color: '#bf00ff' },
    { label: 'LinkedIn', value: 'linkedin.com/in/ramkante', icon: <LinkedInIcon />, link: 'https://linkedin.com/in/ramkante', color: '#00f5ff' },
  ];

  return (
    <section id="contact" style={{ padding: '6rem 2rem', maxWidth: '700px', margin: '0 auto' }}>
      <style>{`
        @keyframes borderGlow {
          0%,100%{box-shadow:0 0 10px rgba(0,245,255,0.2),inset 0 0 10px rgba(0,245,255,0.05)}
          50%{box-shadow:0 0 25px rgba(0,245,255,0.35),inset 0 0 15px rgba(0,245,255,0.08)}
        }
        .contact-card {
          background: rgba(6,12,20,0.9);
          border: 1px solid rgba(0,245,255,0.1);
          padding: 1.1rem 1.3rem;
          display: flex; align-items: center; gap: 1rem;
          cursor: none;
          transition: all 0.3s;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
          position: relative;
        }
        .contact-card:hover {
          transform: translateY(-3px);
        }
      `}</style>

      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <p className="section-label"></p>
        <h2 style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '0.05em', color: '#e0f0ff' }}>CONTACT</h2>
        <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, transparent, #00f5ff, transparent)', margin: '1rem auto' }} />
        <p style={{ fontFamily: 'Rajdhani', color: 'var(--muted)', marginTop: '1rem', lineHeight: 1.7 }}>
          Open to new opportunities, collaborations, or just a good tech conversation. Initiating contact...
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {contactItems.map(item => (
          <div key={item.label}
            className="contact-card"
            style={{ borderLeftColor: item.color + '44', borderLeftWidth: '2px' }}
            onClick={() => {
              if (item.link) window.open(item.link, '_blank');
              else if (item.copyVal) copy(item.copyVal, item.label);
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = item.color + '55';
              e.currentTarget.style.boxShadow = `0 8px 28px ${item.color}20`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(0,245,255,0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span style={{
              width: '40px', height: '40px', flexShrink: 0,
              background: `${item.color}10`, border: `1px solid ${item.color}33`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 12px ${item.color}20`,
            }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: item.color, letterSpacing: '0.12em', marginBottom: '3px' }}>
                {item.label.toUpperCase()}
              </p>
              <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.8rem', color: copied === item.label ? '#22c55e' : '#e0f0ff' }}>
                {copied === item.label ? '// COPIED TO CLIPBOARD' : item.value}
              </p>
            </div>
            {item.copyVal && (
              <span style={{ fontSize: '0.6rem', fontFamily: 'Share Tech Mono', color: 'var(--muted)', letterSpacing: '0.08em' }}>
                [COPY]
              </span>
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{
        marginTop: '2.5rem', textAlign: 'center',
        background: 'rgba(6,12,20,0.9)',
        border: '1px solid rgba(0,245,255,0.15)',
        padding: '2rem',
        clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))',
        animation: 'borderGlow 3s ease-in-out infinite',
      }}>
        <p style={{ fontFamily: 'Orbitron', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', marginBottom: '0.5rem', color: '#00f5ff', textShadow: '0 0 10px #00f5ff55' }}>
          LET'S BUILD SOMETHING INSANE TOGETHER
        </p>
        <p style={{ fontFamily: 'Rajdhani', color: 'var(--muted)', fontSize: '0.95rem' }}>
          Available for full-time roles, internships, and freelance projects.
        </p>
        <a href="mailto:ramkante84@gmail.com" style={{
          display: 'inline-block', marginTop: '1.5rem',
          fontFamily: 'Orbitron', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
          padding: '12px 32px',
          background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,0,255,0.15))',
          border: '1px solid rgba(0,245,255,0.5)',
          color: '#00f5ff', textDecoration: 'none',
          clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
          transition: 'all 0.3s',
          boxShadow: '0 0 20px rgba(0,245,255,0.2)',
        }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 40px rgba(0,245,255,0.5)'; e.currentTarget.style.background = 'rgba(0,245,255,0.2)'; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 20px rgba(0,245,255,0.2)'; e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,0,255,0.15))'; }}
        >
          SEND TRANSMISSION
        </a>
      </div>
    </section>
  );
}

export const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid rgba(0,245,255,0.1)',
      padding: '2rem',
      textAlign: 'center',
      background: 'rgba(2,4,8,0.8)',
      position: 'relative',
    }}>
      <div style={{ width: '100%', height: '1px', background: 'linear-gradient(90deg, transparent, #00f5ff, #bf00ff, transparent)', marginBottom: '1.5rem', boxShadow: '0 0 10px rgba(0,245,255,0.5)' }} />
      <p style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: '1.1rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
        <span style={{ color: '#00f5ff', textShadow: '0 0 10px #00f5ff' }}>KANTE</span>
        <span style={{ color: 'rgba(0,245,255,0.4)', margin: '0 8px' }}>::</span>
        <span style={{ color: '#bf00ff', textShadow: '0 0 10px #bf00ff' }}>RAMANAIDU</span>
      </p>
      <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.12em' }}>
        FULL_STACK_DEVELOPER.exe
      </p>
      <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.62rem', color: 'rgba(0,245,255,0.25)', marginTop: '1rem', letterSpacing: '0.1em' }}>
        {'>'} BUILT WITH REACT.JS // {new Date().getFullYear()} // ALL SYSTEMS OPERATIONAL
      </p>
    </footer>
  );
}
