import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import Pulse from './Pulse'

export default function Wire({ start, end, route }) {
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()
  const { setActiveWire, setSelectedRoute, setAnimating, isAnimating } = useStore()
  
  const [pulsing, setPulsing] = useState(false)
  
  // Create continuous flow streams
  const progressRefs = useRef([0, 0.4, 0.8])
  const streamRefs = useRef([])

  const curve = useMemo(() => {
    const vStart = new THREE.Vector3(...start)
    const vEnd = new THREE.Vector3(...end)
    const vMid = new THREE.Vector3(
      (vStart.x + vEnd.x) / 2,
      (vStart.y + vEnd.y) / 2 + 2.5,
      (vStart.z + vEnd.z) / 2
    )
    return new THREE.QuadraticBezierCurve3(vStart, vMid, vEnd)
  }, [start, end])

  // Thicker tube for solid rubber material presence
  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 64, 0.12, 12, false)
  }, [curve])

  const wireMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#64748b",
      metalness: 0.1,
      roughness: 0.9,
    })
  }, [])
  
  const wireHoverMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#0ea5e9",
      metalness: 0.2,
      roughness: 0.5,
      emissive: "#0ea5e9",
      emissiveIntensity: 0.4
    })
  }, [])

  const handleClick = (e) => {
    if (isAnimating) return;
    if (e) e.stopPropagation()
    
    setActiveWire(route.path)
    setSelectedRoute(route.path)
    setAnimating(true)
    setPulsing(true)
    
    setTimeout(() => {
      navigate(route.path)
      setAnimating(false)
      setPulsing(false)
      setActiveWire(null)
    }, 1500)
  }

  useFrame((state, delta) => {
    const speed = pulsing ? 3.0 : (hovered ? 1.5 : 0.5)

    progressRefs.current.forEach((prog, i) => {
      let p = prog + delta * speed
      if (p > 1) p = p % 1
      progressRefs.current[i] = p
      
      const mesh = streamRefs.current[i]
      if (mesh) {
        curve.getPointAt(p, mesh.position)
        
        // Orient the streak along the curve
        const tangent = curve.getTangentAt(p).normalize()
        const axis = new THREE.Vector3(0, 1, 0)
        mesh.quaternion.setFromUnitVectors(axis, tangent)
        
        // Grow larger specifically when clicked, or lightly when hovered
        const highlightScale = pulsing ? 2.5 : (hovered ? 1.5 : 1.0)
        mesh.scale.set(highlightScale, highlightScale * 2.0, highlightScale)
      }
    })
  })

  return (
    <group>
      {/* Rubber Wire */}
      <mesh 
        geometry={tubeGeometry} 
        material={hovered || pulsing ? wireHoverMat : wireMat}
        onPointerOver={(e) => { if (!isAnimating) { e.stopPropagation(); document.body.style.cursor = 'pointer'; setHovered(true) } }}
        onPointerOut={(e) => { document.body.style.cursor = 'auto'; setHovered(false) }}
        onClick={handleClick}
        castShadow
        receiveShadow
      />
      
      {/* Internal Flowing Energy Streaks */}
      {[0, 1, 2].map((i) => (
        <mesh 
          key={i} 
          ref={(el) => (streamRefs.current[i] = el)}
        >
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#ffffff" 
            emissiveIntensity={3} 
            toneMapped={false} 
          />
          {pulsing && <pointLight color="#0ea5e9" intensity={1} distance={2} />}
        </mesh>
      ))}

      {/* Terminal Pulse Node */}
      <Pulse
        active={hovered || pulsing}
        position={end}
        onClick={handleClick}
        onPointerOver={(e) => { if(!isAnimating) { e.stopPropagation(); document.body.style.cursor = 'pointer'; setHovered(true) } }}
        onPointerOut={(e) => { document.body.style.cursor = 'auto'; setHovered(false) }}
      />

      {/* UI Pill Label */}
      <Html position={[end[0], end[1] - 0.9, end[2]]} center transform={false} zIndexRange={[100, 0]}>
        <div 
          className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer pointer-events-auto`}
          style={{
            backgroundColor: hovered || pulsing ? '#f8fafc' : '#ffffff',
            color: hovered || pulsing ? '#0ea5e9' : '#334155',
            border: `1px solid ${hovered || pulsing ? '#38bdf8' : '#e2e8f0'}`,
            boxShadow: hovered || pulsing ? '0 10px 15px -3px rgba(14,165,233,0.2)' : '0 4px 6px -1px rgba(0,0,0,0.1)',
            transform: hovered || pulsing ? 'scale(1.1) translateY(-4px)' : 'scale(1) translateY(0)'
          }}
          onClick={handleClick}
          onMouseEnter={() => !isAnimating && setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {route.label}
        </div>
      </Html>
    </group>
  )
}
