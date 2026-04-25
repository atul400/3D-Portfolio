import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function GridFloor() {
  const gridRef = useRef()
  useFrame(({ clock }) => {
    if (gridRef.current) {
      gridRef.current.material.opacity = 0.18 + Math.sin(clock.getElapsedTime() * 0.4) * 0.03
    }
  })
  return (
    <group>
      <gridHelper
        ref={gridRef}
        args={[60, 60, '#00f5ff', '#003355']}
        position={[0, -1.6, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.61, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial
          color="#010a18"
          roughness={1}
          metalness={0}
          transparent
          opacity={0.95}
        />
      </mesh>
    </group>
  )
}

export function FloatingParticles({ count = 80 }) {
  const mesh = useRef()

  const [positions, randoms] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const rnd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = Math.random() * 12
      pos[i * 3 + 2] = (Math.random() - 0.5) * 28
      rnd[i] = Math.random()
    }
    return [pos, rnd]
  }, [count])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    const pos = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += 0.008
      if (pos[i * 3 + 1] > 13) pos[i * 3 + 1] = -1
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
    mesh.current.rotation.y = t * 0.01
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#00f5ff"
        size={0.05}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

export function AtmosphericLights() {
  const light1 = useRef()
  const light2 = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (light1.current) {
      light1.current.position.x = Math.sin(t * 0.3) * 8
      light1.current.position.z = Math.cos(t * 0.3) * 8
    }
    if (light2.current) {
      light2.current.position.x = Math.cos(t * 0.2) * 8
      light2.current.position.z = Math.sin(t * 0.2) * 8
    }
  })

  return (
    <>
      <ambientLight intensity={0.15} color="#001833" />
      <directionalLight position={[10, 20, 10]} intensity={0.4} color="#88ccff" />
      <pointLight ref={light1} position={[8, 6, 8]} intensity={1.2} color="#00f5ff" distance={20} />
      <pointLight ref={light2} position={[-8, 6, -8]} intensity={0.8} color="#ff00aa" distance={20} />
      <pointLight position={[0, 12, 0]} intensity={0.5} color="#ffffff" distance={30} />
      {/* Floor rim light */}
      <pointLight position={[0, -1, 0]} intensity={0.3} color="#001144" distance={15} />
    </>
  )
}
