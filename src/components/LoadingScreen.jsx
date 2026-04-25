import React, { useState, useEffect } from 'react'

export function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [line, setLine] = useState(0)

  const lines = [
    '> INITIALIZING 3D ENGINE...',
    '> LOADING XR ENVIRONMENT...',
    '> COMPILING SHADERS...',
    '> ESTABLISHING HOLOGRAPHIC GRID...',
    '> PORTFOLIO READY',
  ]

  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => Math.min(p + 2, 100))
      setLine(l => Math.min(l + 0.12, lines.length - 1))
    }, 45)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: '#040812',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Space Mono', monospace",
    }}>
      {/* Logo */}
      <div style={{ fontSize: '42px', fontFamily: "'Orbitron'", fontWeight: 900, color: '#00f5ff', letterSpacing: '6px', marginBottom: '8px', textShadow: '0 0 40px rgba(0,245,255,0.5)' }}>
        A·S
      </div>
      <div style={{ fontSize: '10px', letterSpacing: '6px', color: '#334455', marginBottom: '48px' }}>
        UNITY DEV · AI · XR
      </div>

      {/* Terminal lines */}
      <div style={{ width: '320px', marginBottom: '28px' }}>
        {lines.slice(0, Math.ceil(line) + 1).map((l, i) => (
          <div key={i} style={{
            fontSize: '11px', color: i === Math.floor(line) ? '#00f5ff' : '#334455',
            marginBottom: '4px', letterSpacing: '1px',
            transition: 'color 0.3s',
          }}>
            {l}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ width: '320px', height: '2px', background: '#0a1628', position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: `${progress}%`, background: 'linear-gradient(90deg, #004466, #00f5ff)',
          transition: 'width 0.05s',
          boxShadow: '0 0 10px rgba(0,245,255,0.6)',
        }} />
      </div>
      <div style={{ fontSize: '10px', color: '#334455', marginTop: '8px', letterSpacing: '2px' }}>
        {progress}%
      </div>
    </div>
  )
}

export default LoadingScreen

export function MusicToggle({ musicOn, setMusicOn }) {
  return (
    <button
      onClick={() => setMusicOn(m => !m)}
      title={musicOn ? 'Mute ambient music' : 'Play ambient music'}
      style={{
        position: 'fixed', top: '72px', right: '16px', zIndex: 10,
        background: musicOn ? 'rgba(0,245,255,0.12)' : 'rgba(255,255,255,0.03)',
        border: `1px solid ${musicOn ? '#00f5ff66' : '#334455'}`,
        color: musicOn ? '#00f5ff' : '#445566',
        width: '36px', height: '36px', cursor: 'pointer', fontSize: '14px',
        fontFamily: "'Orbitron'", transition: 'all 0.2s',
        clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
      }}
    >
      {musicOn ? '♪' : '♩'}
    </button>
  )
}
