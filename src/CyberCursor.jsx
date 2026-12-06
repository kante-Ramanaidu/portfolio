import React, { useEffect, useRef } from 'react';

export const CyberCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailsRef = useRef([]);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px';
        dotRef.current.style.top = e.clientY + 'px';
      }
      // Spawn trail
      spawnTrail(e.clientX, e.clientY);
    };

    const spawnTrail = (x, y) => {
      const trail = document.createElement('div');
      trail.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: #00f5ff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9997;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 6px #00f5ff, 0 0 12px #00f5ff55;
        animation: trailFade 0.5s ease forwards;
      `;
      document.body.appendChild(trail);
      setTimeout(() => trail.remove(), 500);
    };

    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    const animateRing = () => {
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.12);
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + 'px';
        ringRef.current.style.top = ringPos.current.y + 'px';
      }
      raf = requestAnimationFrame(animateRing);
    };

    document.addEventListener('mousemove', move);
    raf = requestAnimationFrame(animateRing);

    return () => {
      document.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes trailFade {
          0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
        }
        @keyframes ringPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.4; }
        }
      `}</style>

      {/* Inner dot */}
      <div ref={dotRef} style={{
        position: 'fixed',
        width: '6px',
        height: '6px',
        background: '#00f5ff',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: 'translate(-50%, -50%)',
        boxShadow: '0 0 8px #00f5ff, 0 0 16px #00f5ff',
        transition: 'width 0.2s, height 0.2s',
      }} />

      {/* Outer ring */}
      <div ref={ringRef} style={{
        position: 'fixed',
        width: '32px',
        height: '32px',
        border: '1px solid rgba(0,245,255,0.6)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9998,
        transform: 'translate(-50%, -50%)',
        animation: 'ringPulse 2s ease-in-out infinite',
        boxShadow: '0 0 10px rgba(0,245,255,0.3)',
      }}>
        {/* Corner ticks */}
        {[0, 90, 180, 270].map(deg => (
          <div key={deg} style={{
            position: 'absolute',
            width: '4px',
            height: '1px',
            background: '#00f5ff',
            top: '50%',
            left: '50%',
            transformOrigin: '0 0',
            transform: `rotate(${deg}deg) translateX(14px)`,
          }} />
        ))}
      </div>
    </>
  );
}
export default CyberCursor;