import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import HoloPad from './HoloPad'
import { FloatingParticles, GridFloor, AtmosphericLights } from './GridFloor'

const SECTIONS = [
  { id: 'about',        label: 'ABOUT ME',    icon: '◈', position: [-5.5, 1.8, -2],   color: '#00f5ff' },
  { id: 'skills',       label: 'SKILLS',       icon: '⬡', position: [5.5,  1.8, -2],   color: '#ff00aa' },
  { id: 'projects',     label: 'PROJECTS',     icon: '◉', position: [-5.5, 1.8,  3.5], color: '#ffd700' },
  { id: 'achievements', label: 'ACHIEVEMENTS', icon: '★', position: [5.5,  1.8,  3.5], color: '#00ff88' },
  { id: 'contact',      label: 'CONTACT',      icon: '⊕', position: [0,    1.8,  6.5], color: '#ff6600' },
]

export default function Scene({ onSelect, activeSection, isMobile }) {
  return (
    <>
      <AtmosphericLights />
      <GridFloor />
      <FloatingParticles count={isMobile ? 40 : 100} />
      <CentralOrb />
      <OrbitRings />

      <Text
        position={[0, 5.4, 0]}
        fontSize={isMobile ? 0.42 : 0.62}
        color="#00f5ff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.012}
        outlineColor="#002244"
        letterSpacing={0.05}
      >
        ATUL SURYAVANSHI
      </Text>
      <Text
        position={[0, 4.72, 0]}
        fontSize={0.19}
        color="#6699bb"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
      >
        UNITY DEV  ·  AI ENGINEER  ·  XR SPECIALIST
      </Text>

      {SECTIONS.map((s) => (
        <HoloPad
          key={s.id}
          {...s}
          isActive={activeSection === s.id}
          onSelect={onSelect}
        />
      ))}
    </>
  )
}

function CentralOrb() {
  const meshRef = useRef()
  const ring1 = useRef()
  const ring2 = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.35
      meshRef.current.rotation.x = Math.sin(t * 0.25) * 0.1
    }
    if (ring1.current) ring1.current.rotation.z = t * 0.6
    if (ring2.current) ring2.current.rotation.x = t * 0.4
  })

  return (
    <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={[0, 3.6, 0]}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.05, 2]} />
          <MeshDistortMaterial
            color="#001833"
            emissive="#0044aa"
            emissiveIntensity={0.7}
            distort={0.22}
            speed={1.8}
            roughness={0.05}
            metalness={0.95}
            transparent
            opacity={0.88}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshBasicMaterial color="#00f5ff" transparent opacity={0.12} />
        </mesh>
        <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.022, 8, 80]} />
          <meshBasicMaterial color="#00f5ff" transparent opacity={0.55} />
        </mesh>
        <mesh ref={ring2} rotation={[Math.PI / 2.8, 0.4, 0]}>
          <torusGeometry args={[1.75, 0.016, 8, 80]} />
          <meshBasicMaterial color="#ff00aa" transparent opacity={0.35} />
        </mesh>
      </group>
    </Float>
  )
}

function OrbitRings() {
  const r1 = useRef(), r2 = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (r1.current) r1.current.rotation.y = t * 0.08
    if (r2.current) r2.current.rotation.y = -t * 0.055
  })
  return (
    <>
      <mesh ref={r1} position={[0, 1, 0]} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[8.5, 0.018, 8, 120]} />
        <meshBasicMaterial color="#0088ff" transparent opacity={0.1} />
      </mesh>
      <mesh ref={r2} position={[0, 1, 0]} rotation={[Math.PI / 2.8, 0.4, 0]}>
        <torusGeometry args={[10.5, 0.012, 8, 120]} />
        <meshBasicMaterial color="#ff00aa" transparent opacity={0.07} />
      </mesh>
    </>
  )
}
