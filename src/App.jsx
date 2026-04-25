import React, { useState, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Environment, AdaptiveDpr } from '@react-three/drei'
import Scene from './components/Scene'
import HUD from './components/HUD'
import SectionPanel from './components/SectionPanel'
import ChatBot from './components/ChatBot'
import LoadingScreen from './components/LoadingScreen'
import MusicToggle from './components/MusicToggle'

export default function App() {
  const [activeSection, setActiveSection] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [musicOn, setMusicOn] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    const t = setTimeout(() => setLoaded(true), 2800)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#040812' }}>
      {!loaded && <LoadingScreen />}

      <Canvas
        camera={{ position: [0, 4, 14], fov: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, isMobile ? 1.5 : 2]}
        shadows
      >
        <AdaptiveDpr pixelated />
        <Scene onSelect={setActiveSection} activeSection={activeSection} isMobile={isMobile} />
        <OrbitControls
          enablePan={false}
          minDistance={6}
          maxDistance={22}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={0.3}
          enableDamping
          dampingFactor={0.07}
          rotateSpeed={0.5}
        />
        <Stars radius={120} depth={60} count={isMobile ? 1500 : 4000} factor={4} fade speed={0.4} />
      </Canvas>

      <HUD activeSection={activeSection} onNav={setActiveSection} />
      {activeSection && (
        <SectionPanel section={activeSection} onClose={() => setActiveSection(null)} />
      )}
      <ChatBot />
      <MusicToggle musicOn={musicOn} setMusicOn={setMusicOn} />
    </div>
  )
}
