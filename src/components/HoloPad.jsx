import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Billboard } from '@react-three/drei'
import * as THREE from 'three'

export default function HoloPad({ id, label, icon, position, color, isActive, onSelect }) {
  const groupRef = useRef()
  const ringRef = useRef()
  const beamRef = useRef()
  const [hovered, setHovered] = useState(false)

  const c = new THREE.Color(color)
  const hoverScale = hovered || isActive ? 1.12 : 1
  const targetY = isActive ? position[1] + 0.3 : position[1]

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y, targetY, 0.08
      )
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, hoverScale, 0.1)
      )
    }
    if (ringRef.current) {
      ringRef.current.rotation.y = t * (isActive ? 1.5 : 0.8)
    }
    if (beamRef.current) {
      beamRef.current.material.opacity = (isActive || hovered)
        ? 0.18 + Math.sin(t * 3) * 0.06
        : 0.06
    }
  })

  return (
    <group
      ref={groupRef}
      position={[position[0], position[1], position[2]]}
      onClick={() => onSelect(isActive ? null : id)}
      onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'default' }}
    >
      {/* Base platform */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <cylinderGeometry args={[1.2, 1.4, 0.08, 6]} />
        <meshStandardMaterial
          color={isActive ? color : '#0a1a2e'}
          emissive={color}
          emissiveIntensity={isActive ? 0.5 : 0.1}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Hex ring */}
      <mesh ref={ringRef} position={[0, -1.55, 0]}>
        <torusGeometry args={[1.25, 0.04, 6, 6]} />
        <meshBasicMaterial color={color} transparent opacity={hovered || isActive ? 0.9 : 0.4} />
      </mesh>

      {/* Vertical beam */}
      <mesh ref={beamRef} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.3, 3.2, 8, 1, true]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>

      {/* Icon orb */}
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial
          color={isActive ? color : '#001122'}
          emissive={color}
          emissiveIntensity={isActive ? 1.2 : 0.4}
          metalness={0.8}
          roughness={0.1}
        />
      </mesh>

      {/* Billboard label */}
      <Billboard position={[0, 1.1, 0]}>
        <Text
          fontSize={0.28}
          color={color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.008}
          outlineColor="#000022"
        >
          {icon} {label}
        </Text>
      </Billboard>

      {/* Active glow point light */}
      {(isActive || hovered) && (
        <pointLight color={color} intensity={isActive ? 2 : 0.8} distance={4} />
      )}
    </group>
  )
}
