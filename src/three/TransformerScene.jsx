import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Cylinder, Sphere, RoundedBox } from '@react-three/drei'
import Wire from './Wire'
import { ROUTES } from './routes'
import * as THREE from 'three'

// Pre-create materials for performance and consistency
const BASE_MAT = new THREE.MeshStandardMaterial({ color: '#f1f5f9', metalness: 0.6, roughness: 0.2 })
const COIL_MAT = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.9, roughness: 0.4 })
const ACCENT_MAT = new THREE.MeshStandardMaterial({ color: '#0ea5e9', metalness: 0.5, roughness: 0.1 })
const DARK_MAT = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.8, roughness: 0.3 })
const GLOW_MAT = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 1.2, toneMapped: false })

export default function TransformerScene() {
  const coreRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (coreRef.current) {
      coreRef.current.position.y = Math.sin(t * 1.5) * 0.1
    }
  })

  return (
    <group position={[0, -1.8, 0]}>
      {/* Detailed Transformer Hub */}
      <group ref={coreRef} position={[0, 0, 0]}>
        {/* Main Base */}
        <RoundedBox args={[3, 0.4, 1.8]} radius={0.05} position={[0, -1, 0]} material={DARK_MAT} castShadow receiveShadow />
        
        {/* Side Structural Walls */}
        <RoundedBox args={[0.3, 2.2, 1.4]} radius={0.02} position={[-1.2, 0.3, 0]} material={BASE_MAT} castShadow />
        <RoundedBox args={[0.3, 2.2, 1.4]} radius={0.02} position={[1.2, 0.3, 0]} material={BASE_MAT} castShadow />
        <Box args={[2.4, 2.2, 0.3]} position={[0, 0.3, -0.55]} material={BASE_MAT} castShadow />
        
        {/* Cylindrical Inner Coils */}
        <Cylinder args={[0.4, 0.4, 1.9, 32]} position={[-0.6, 0.3, 0.15]} material={COIL_MAT} castShadow />
        <Cylinder args={[0.4, 0.4, 1.9, 32]} position={[0.6, 0.3, 0.15]} material={COIL_MAT} castShadow />
        
        {/* Top Connecting Bar */}
        <RoundedBox args={[3, 0.4, 1.8]} radius={0.05} position={[0, 1.6, 0]} material={DARK_MAT} castShadow receiveShadow />
        
        {/* High Voltage Ceramic Insulators */}
        <Cylinder args={[0.15, 0.2, 0.4, 16]} position={[-1, 1.9, 0.4]} material={ACCENT_MAT} castShadow />
        <Cylinder args={[0.15, 0.2, 0.4, 16]} position={[1, 1.9, 0.4]} material={ACCENT_MAT} castShadow />
        <Cylinder args={[0.15, 0.2, 0.4, 16]} position={[0, 1.9, -0.4]} material={ACCENT_MAT} castShadow />
        
        {/* Central Core Energy Indicator */}
        <Sphere args={[0.25, 32, 32]} position={[0, 0.3, 0]} material={GLOW_MAT} />
        <pointLight position={[0, 0.3, 0]} color="#0ea5e9" intensity={1.5} distance={5} />
      </group>

      {/* Wires branching out from the hub */}
      {ROUTES.map((route, idx) => (
        <Wire key={idx} start={[0, 0.3, 0]} end={route.position} route={route} />
      ))}
    </group>
  )
}
