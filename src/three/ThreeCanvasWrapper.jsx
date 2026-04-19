import { Canvas } from '@react-three/fiber'
import { Environment, Preload } from '@react-three/drei'
import { Suspense } from 'react'
import TransformerScene from './TransformerScene'
import CameraController from './CameraController'

export default function ThreeCanvasWrapper() {
  return (
    <Canvas
      camera={{ position: [0, 4, 15], fov: 35 }}
      dpr={[1, 2]}
      gl={{ antialias: true, logarithmicDepthBuffer: true, alpha: true }}
    >
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight 
        position={[10, 20, 10]} 
        intensity={1.2} 
        color="#ffffff" 
        castShadow 
        shadow-mapSize={[2048, 2048]} 
      />
      <directionalLight position={[-10, 10, -5]} intensity={0.7} color="#e0f2fe" />
      
      <Suspense fallback={null}>
        <TransformerScene />
        <CameraController />
        <Environment preset="city" />
        <Preload all />
      </Suspense>
    </Canvas>
  )
}
