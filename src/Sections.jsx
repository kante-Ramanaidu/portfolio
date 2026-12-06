import React from 'react';

const experiences = [
  {
    role: 'AI/ML Intern',
    company: 'Chitralai',
    period: 'Jun 2026 – Sep 2026',
    type: 'Hyderabad, Telangana',
    color: '#00f5ff',
    points: [
      'Developed a face search pipeline for event media, enabling users to discover relevant photos across 5,000+ images through face detection and similarity search with Pinecone.',
      'Integrated pretrained InsightFace buffalo_l model for face detection and recognition, generating face embeddings for identity matching across uploaded images.',
      'Deployed the AI inference pipeline on AWS EC2 and integrated the model service with the application backend.',
    ],
  },
  {
    role: 'Website Development Intern',
    company: 'BluecheADS Marketing',
    period: 'May 2025 – Jun 2025',
    type: 'Remote',
    color: '#bf00ff',
    points: [
      'Built the data collection backend for a review and rating platform using Node.js, Express.js, and REST APIs, capturing authenticated user ratings and moderated reviews as structured data.',
      'Improved data quality by cutting invalid submissions by 25% with schema checks, request validation, and centralized API error handling.',
      'Worked with business stakeholders to turn requirements into production features, supporting the onboarding of three new clients.',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" style={{ padding: '6rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <p className="section-label"></p>
        <h2 style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '0.05em', color: '#e0f0ff' }}>EXPERIENCE</h2>
        <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, transparent, #00f5ff, transparent)', margin: '1rem auto' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {experiences.map(ex => (
          <div key={ex.role} style={{
            background: 'rgba(6,12,20,0.9)',
            border: `1px solid ${ex.color}18`,
            borderLeft: `3px solid ${ex.color}`,
            padding: '2rem',
            clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)',
            position: 'relative',
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 30px ${ex.color}15`; e.currentTarget.style.borderColor = ex.color + '44'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = ex.color + '18'; }}
          >
            {/* Corner cut decoration */}
            <div style={{
              position: 'absolute', top: 0, right: 0,
              width: 0, height: 0,
              borderStyle: 'solid', borderWidth: '0 32px 32px 0',
              borderColor: `transparent ${ex.color}30 transparent transparent`,
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontFamily: 'Orbitron', fontWeight: 700, fontSize: '1rem', color: ex.color, letterSpacing: '0.05em', textShadow: `0 0 10px ${ex.color}55` }}>{ex.role}</h3>
                <p style={{ fontFamily: 'Share Tech Mono', color: '#e0f0ff', marginTop: '4px', fontSize: '0.85rem' }}>{ex.company}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{
                  padding: '4px 12px', fontSize: '0.68rem', fontFamily: 'Share Tech Mono',
                  background: `${ex.color}12`, color: ex.color, border: `1px solid ${ex.color}33`,
                  clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
                  display: 'inline-block', letterSpacing: '0.05em',
                }}>{ex.period}</span>
                <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'var(--muted)', marginTop: '4px', letterSpacing: '0.1em' }}>{ex.type.toUpperCase()}</p>
              </div>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {ex.points.map(pt => (
                <li key={pt} style={{ display: 'flex', gap: '10px', fontFamily: 'Rajdhani', fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                  <span style={{ color: ex.color, flexShrink: 0, fontFamily: 'Share Tech Mono' }}>▸</span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────── EDUCATION ───────────────────────────

const edu = [
  { degree: 'B.Tech – Computer Engineering', institution: 'IIIT Bhubaneswar', period: 'Nov 2022 – May 2026', score: 'CGPA: 7.4', icon: '🎓', color: '#00f5ff' },
  { degree: 'Intermediate (MPC)', institution: 'Mr Junior College, Visakhapatnam', period: '2020 – 2022', score: '81.9%', icon: '📘', color: '#bf00ff' },
  { degree: 'Secondary Education (SSC)', institution: 'Z.P High School', period: '2019 – 2020', score: '97%', icon: '🏫', color: '#22c55e' },
];

export function Education() {
  return (
    <section id="education" style={{ padding: '6rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <p className="section-label"></p>
        <h2 style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '0.05em', color: '#e0f0ff' }}>EDUCATION</h2>
        <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, transparent, #bf00ff, transparent)', margin: '1rem auto' }} />
      </div>

      <div style={{ position: 'relative' }}>
        {/* Timeline line */}
        <div style={{
          position: 'absolute', left: '21px', top: '28px', bottom: '28px',
          width: '1px',
          background: 'linear-gradient(to bottom, #00f5ff, #bf00ff, #22c55e)',
          boxShadow: '0 0 8px rgba(0,245,255,0.4)',
          opacity: 0.5,
        }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {edu.map((e) => (
            <div key={e.degree} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              {/* Dot */}
              <div style={{
                width: '42px', height: '42px', flexShrink: 0, zIndex: 1,
                background: `${e.color}12`, border: `2px solid ${e.color}66`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem',
                boxShadow: `0 0 15px ${e.color}33`,
              }}>{e.icon}</div>

              <div style={{
                flex: 1, background: 'rgba(6,12,20,0.9)',
                border: `1px solid ${e.color}18`, borderLeft: `2px solid ${e.color}`,
                padding: '1.25rem 1.5rem',
                clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={el => { el.currentTarget.style.transform = 'translateX(6px)'; el.currentTarget.style.boxShadow = `0 0 20px ${e.color}15`; }}
              onMouseLeave={el => { el.currentTarget.style.transform = 'translateX(0)'; el.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h3 style={{ fontFamily: 'Orbitron', fontWeight: 700, fontSize: '0.85rem', color: e.color, letterSpacing: '0.05em' }}>{e.degree}</h3>
                  <span style={{
                    fontSize: '0.65rem', fontFamily: 'Share Tech Mono', padding: '2px 10px',
                    background: `${e.color}12`, color: e.color, border: `1px solid ${e.color}33`,
                    clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
                  }}>{e.score}</span>
                </div>
                <p style={{ fontFamily: 'Rajdhani', fontSize: '0.9rem', color: '#e0f0ff', marginTop: '4px' }}>{e.institution}</p>
                <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.68rem', color: 'var(--muted)', marginTop: '4px', letterSpacing: '0.08em' }}>{e.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────── ACHIEVEMENTS ───────────────────────────

const achievements = [
  { icon: '💻', text: 'Solved 400+ DSA problems using Java with a consistent practice streak', period: '2023–2026', color: '#22c55e' },
  { icon: '💼', text: 'Completed paid developer-productivity research study on Upwork, solving 6 Python coding tasks in a VS Code environment', period: '2026', color: '#00f5ff' },
  { icon: '🏆', text: 'Participated in GITAM Ideathon with real-world problem solutions', period: 'Aug 2025', color: '#f59e0b' },
  { icon: '🎓', text: 'Completed Full-Stack Development & AI/ML courses with deployed end-to-end projects', period: 'Dec 2024–Sep 2026', color: '#bf00ff' },
  { icon: '🤝', text: 'Enhanced communication and leadership skills via FFE mentorship program', period: 'Jan 2025', color: '#f472b6' },
  { icon: '📣', text: 'Promoted Chitralai at August Fest, boosting platform visibility and user interest', period: 'Aug 2025', color: '#fb923c' },
  { icon: '🏅', text: 'Annual Sports Volunteer at IIIT Bhubaneswar — organized & managed tournaments', period: '2022–2025', color: '#10b981' },
];

export function Achievements() {
  return (
    <section id="achievements" style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <p className="section-label"> ACHIEVEMENT UNLOCKED</p>
        <h2 style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '0.05em', color: '#e0f0ff' }}>ACHIEVEMENTS</h2>
        <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)', margin: '1rem auto' }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
        {achievements.map((a, i) => (
          <div key={a.text} style={{
            background: 'rgba(6,12,20,0.9)',
            border: `1px solid ${a.color}18`,
            borderTop: `2px solid ${a.color}`,
            padding: '1.25rem',
            display: 'flex', gap: '1rem', alignItems: 'flex-start',
            transition: 'all 0.3s',
            clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
            animationDelay: `${i * 0.1}s`,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 10px 30px ${a.color}20`; e.currentTarget.style.borderColor = a.color + '44'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = a.color + '18'; }}
          >
            <span style={{
              fontSize: '1.3rem', width: '42px', height: '42px', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: `${a.color}10`, border: `1px solid ${a.color}33`,
              boxShadow: `0 0 12px ${a.color}22`,
            }}>{a.icon}</span>
            <div>
              <p style={{ fontFamily: 'Rajdhani', fontSize: '0.92rem', color: '#e0f0ff', lineHeight: 1.6 }}>{a.text}</p>
              <span style={{
                display: 'inline-block', marginTop: '8px', fontSize: '0.65rem',
                fontFamily: 'Share Tech Mono', color: a.color, padding: '2px 8px',
                background: `${a.color}12`, border: `1px solid ${a.color}33`,
                clipPath: 'polygon(3px 0%,100% 0%,calc(100% - 3px) 100%,0% 100%)',
                letterSpacing: '0.08em',
              }}>{a.period}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
