import React from 'react'

const SECTIONS = [
  { id: 'about',        label: 'ABOUT',        color: '#00f5ff' },
  { id: 'skills',       label: 'SKILLS',        color: '#ff00aa' },
  { id: 'projects',     label: 'PROJECTS',      color: '#ffd700' },
  { id: 'achievements', label: 'ACHIEVEMENTS',  color: '#00ff88' },
  { id: 'contact',      label: 'CONTACT',       color: '#ff6600' },
]

const styles = {
  hud: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 10,
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 28px',
    background: 'linear-gradient(180deg, rgba(4,8,18,0.92) 0%, transparent 100%)',
    borderBottom: '1px solid rgba(0,245,255,0.08)',
    backdropFilter: 'blur(8px)',
    fontFamily: "'Orbitron', monospace",
  },
  logo: {
    fontSize: '13px', fontWeight: 700, letterSpacing: '3px', color: '#00f5ff',
    textShadow: '0 0 20px rgba(0,245,255,0.6)',
  },
  nav: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
  navBtn: (color, active) => ({
    background: active ? `${color}22` : 'transparent',
    border: `1px solid ${active ? color : 'rgba(0,245,255,0.2)'}`,
    color: active ? color : '#88aacc',
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '11px', fontWeight: 600, letterSpacing: '2px',
    padding: '5px 12px', cursor: 'pointer',
    transition: 'all 0.2s',
    clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
  }),
  hint: {
    position: 'fixed', bottom: '18px', left: '50%', transform: 'translateX(-50%)',
    color: 'rgba(0,245,255,0.35)', fontSize: '11px', fontFamily: "'Space Mono', monospace",
    letterSpacing: '2px', pointerEvents: 'none', textAlign: 'center',
    zIndex: 5,
  }
}

export default function HUD({ activeSection, onNav }) {
  return (
    <>
      <div style={styles.hud}>
        <div style={styles.logo}>AS // PORTFOLIO</div>
        <nav style={styles.nav}>
          {SECTIONS.map(s => (
            <button
              key={s.id}
              style={styles.navBtn(s.color, activeSection === s.id)}
              onClick={() => onNav(activeSection === s.id ? null : s.id)}
              onMouseEnter={e => e.target.style.color = s.color}
              onMouseLeave={e => {
                if (activeSection !== s.id) e.target.style.color = '#88aacc'
              }}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </div>
      <div style={styles.hint}>
        DRAG TO ROTATE  ·  SCROLL TO ZOOM  ·  CLICK PADS TO EXPLORE
      </div>
    </>
  )
}
