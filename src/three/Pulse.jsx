import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Clean pulse animation component for the wire endpoints in light theme
export default function Pulse({ active, position, onClick, onPointerOver, onPointerOut }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (active && meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 12) * 0.15)
    } else if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
    }
  })

  return (
    <mesh 
      ref={meshRef}
      position={position} 
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      castShadow
    >
      <sphereGeometry args={[0.35, 32, 32]} />
      <meshStandardMaterial 
        color={active ? "#0ea5e9" : "#cbd5e1"} 
        metalness={0.6}
        roughness={0.3}
        emissive={active ? "#0ea5e9" : "#000000"}
        emissiveIntensity={active ? 0.8 : 0}
        toneMapped={false}
      />
    </mesh>
  )
}
