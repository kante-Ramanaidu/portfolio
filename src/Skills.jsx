import React, { useEffect, useRef, useState } from 'react';

const LEVEL_META = {
  pro:          { label: 'PRO',          color: '#00f5ff', bg: 'rgba(0,245,255,0.08)',   glow: 'rgba(0,245,255,0.5)'   },
  awesome:      { label: 'AWESOME',      color: '#bf00ff', bg: 'rgba(191,0,255,0.08)',   glow: 'rgba(191,0,255,0.5)'   },
  intermediate: { label: 'INTERMEDIATE', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', glow: 'rgba(245,158,11,0.4)'  },
  basic:        { label: 'BASIC',        color: '#94a3b8', bg: 'rgba(148,163,184,0.06)', glow: 'rgba(148,163,184,0.3)' },
};

const skills = [
  // Programming Languages
  { name: 'Python',      category: 'Languages',          level: 'awesome',      pct: 88 },
  { name: 'Java',        category: 'Languages',          level: 'awesome',      pct: 85 },
  { name: 'JavaScript',  category: 'Languages',          level: 'awesome',      pct: 82 },
  { name: 'SQL',         category: 'Languages',          level: 'awesome',      pct: 90 },
  { name: 'HTML/CSS',    category: 'Languages',          level: 'pro',          pct: 93 },
  
  // ML & Data Science
  { name: 'scikit-learn',      category: 'ML & Data Science',  level: 'awesome',      pct: 85 },
  { name: 'NumPy',             category: 'ML & Data Science',  level: 'awesome',      pct: 82 },
  { name: 'Pandas',            category: 'ML & Data Science',  level: 'awesome',      pct: 85 },
  { name: 'XGBoost',           category: 'ML & Data Science',  level: 'awesome',      pct: 78 },
  { name: 'Feature Engineering', category: 'ML & Data Science', level: 'awesome',    pct: 80 },
  { name: 'EDA',               category: 'ML & Data Science',  level: 'awesome',      pct: 83 },
  
  // Deep Learning & GenAI
  { name: 'PyTorch',           category: 'Deep Learning & GenAI', level: 'awesome',      pct: 80 },
  { name: 'TensorFlow',        category: 'Deep Learning & GenAI', level: 'awesome',      pct: 78 },
  { name: 'Keras',             category: 'Deep Learning & GenAI', level: 'awesome',      pct: 75 },
  { name: 'LSTM',              category: 'Deep Learning & GenAI', level: 'intermediate', pct: 70 },
  { name: 'Hugging Face',      category: 'Deep Learning & GenAI', level: 'intermediate', pct: 68 },
  { name: 'Computer Vision',   category: 'Deep Learning & GenAI', level: 'intermediate', pct: 65 },
  
  // RAG & Agentic AI
  { name: 'RAG Systems',       category: 'RAG & Agentic AI',   level: 'awesome',      pct: 82 },
  { name: 'LangGraph',         category: 'RAG & Agentic AI',   level: 'awesome',      pct: 75 },
  { name: 'Vector Databases',  category: 'RAG & Agentic AI',   level: 'intermediate', pct: 72 },
  { name: 'Embeddings',        category: 'RAG & Agentic AI',   level: 'awesome',      pct: 78 },
  { name: 'Semantic Search',   category: 'RAG & Agentic AI',   level: 'awesome',      pct: 80 },
  
  // Backend & APIs
  { name: 'FastAPI',     category: 'Backend & APIs',     level: 'awesome',      pct: 85 },
  { name: 'Node.js',     category: 'Backend & APIs',     level: 'awesome',      pct: 80 },
  { name: 'Express.js',  category: 'Backend & APIs',     level: 'awesome',      pct: 78 },
  { name: 'REST APIs',   category: 'Backend & APIs',     level: 'awesome',      pct: 82 },
  { name: 'React.js',    category: 'Backend & APIs',     level: 'awesome',      pct: 85 },
  
  // Cloud & MLOps
  { name: 'AWS EC2',     category: 'Cloud & MLOps',      level: 'awesome',      pct: 75 },
  { name: 'AWS S3',      category: 'Cloud & MLOps',      level: 'awesome',      pct: 72 },
  { name: 'MLflow',      category: 'Cloud & MLOps',      level: 'intermediate', pct: 68 },
  { name: 'Docker',      category: 'Cloud & MLOps',      level: 'intermediate', pct: 70 },
  { name: 'CI/CD',       category: 'Cloud & MLOps',      level: 'intermediate', pct: 60 },
  
  // Databases & Tools
  { name: 'PostgreSQL',  category: 'Databases & Tools',  level: 'awesome',      pct: 85 },
  { name: 'SQLite',      category: 'Databases & Tools',  level: 'awesome',      pct: 78 },
  { name: 'Qdrant',      category: 'Databases & Tools',  level: 'intermediate', pct: 65 },
  { name: 'Git/GitHub',  category: 'Databases & Tools',  level: 'pro',          pct: 90 },
  { name: 'Pinecone',    category: 'Databases & Tools',  level: 'intermediate', pct: 62 },
];

const categories = ['All', ...Array.from(new Set(skills.map(s => s.category)))];

function SkillBar({ skill, visible }) {
  const m = LEVEL_META[skill.level];
  return (
    <div style={{
      background: 'rgba(6,12,20,0.8)',
      border: `1px solid ${visible ? m.color + '25' : 'rgba(0,245,255,0.06)'}`,
      borderLeft: `2px solid ${m.color}`,
      padding: '1rem 1.25rem',
      transition: 'all 0.3s',
      position: 'relative',
      clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow = `0 8px 28px ${m.glow}33, inset 0 0 20px ${m.color}05`;
      e.currentTarget.style.borderColor = m.color + '60';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.borderColor = m.color + '25';
    }}
    >
      {/* Corner accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 0, height: 0,
        borderStyle: 'solid',
        borderWidth: '0 16px 16px 0',
        borderColor: `transparent ${m.color}40 transparent transparent`,
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.9rem', color: '#e0f0ff', letterSpacing: '0.05em' }}>
          {skill.name}
        </span>
        <span style={{
          fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em',
          padding: '2px 8px',
          background: m.bg, color: m.color,
          border: `1px solid ${m.color}44`,
          clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
        }}>{m.label}</span>
      </div>

      {/* Bar track */}
      <div style={{
        height: '4px', borderRadius: '0',
        background: 'rgba(255,255,255,0.04)', overflow: 'hidden',
        position: 'relative',
      }}>
        <div style={{
          height: '100%',
          width: visible ? `${skill.pct}%` : '0%',
          background: `linear-gradient(90deg, ${m.color}88, ${m.color})`,
          boxShadow: visible ? `0 0 8px ${m.glow}, 0 0 16px ${m.color}44` : 'none',
          transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s',
          position: 'relative',
        }}>
          {/* Scan effect on bar */}
          <div style={{
            position: 'absolute', right: 0, top: 0, bottom: 0,
            width: '20px',
            background: `linear-gradient(90deg, transparent, ${m.color})`,
          }} />
        </div>
      </div>

      <div style={{ marginTop: '6px', fontFamily: 'Share Tech Mono', fontSize: '0.68rem', color: 'var(--muted)', textAlign: 'right' }}>
        {visible ? `${skill.pct}%` : '---'}
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('All');
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const filtered = active === 'All' ? skills : skills.filter(s => s.category === active);

  return (
    <section id="skills" ref={ref} style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
      {/* Section heading */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p className="section-label"></p>
        <h2 style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '0.05em', color: '#e0f0ff' }}>
          TECHNICAL SKILLS
        </h2>
        <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, transparent, #00f5ff, transparent)', margin: '1rem auto' }} />
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {Object.entries(LEVEL_META).map(([key, m]) => (
          <div key={key} style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '4px 14px',
            background: m.bg, border: `1px solid ${m.color}33`,
            clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
            fontSize: '0.68rem', color: m.color, fontFamily: 'Share Tech Mono', letterSpacing: '0.08em',
          }}>
            <span style={{ width: '6px', height: '6px', background: m.color, boxShadow: `0 0 6px ${m.glow}` }} />
            {m.label}
          </div>
        ))}
      </div>

      {/* Category filters */}
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setActive(cat)} style={{
            padding: '5px 16px', cursor: 'none',
            fontFamily: 'Share Tech Mono', fontSize: '0.72rem', letterSpacing: '0.08em',
            border: active === cat ? '1px solid #00f5ff' : '1px solid rgba(0,245,255,0.15)',
            background: active === cat ? 'rgba(0,245,255,0.1)' : 'transparent',
            color: active === cat ? '#00f5ff' : 'var(--muted)',
            transition: 'all 0.2s',
            clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
            boxShadow: active === cat ? '0 0 15px rgba(0,245,255,0.2)' : 'none',
            textShadow: active === cat ? '0 0 8px #00f5ff' : 'none',
          }}>{cat.toUpperCase()}</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' }}>
        {filtered.map(s => <SkillBar key={s.name} skill={s} visible={visible} />)}
      </div>
    </section>
  );
}
