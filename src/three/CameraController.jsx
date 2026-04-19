import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { useStore } from '../store'
import { ROUTES } from './routes'
import * as THREE from 'three'
import gsap from 'gsap'

export default function CameraController() {
  const { camera } = useThree()
  const { activeWire } = useStore()

  useEffect(() => {
    if (activeWire) {
      const targetRoute = ROUTES.find(r => r.path === activeWire)
      if (targetRoute) {
        const [x, y, z] = targetRoute.position
        
        const targetPos = new THREE.Vector3(x, y, z)
        const offset = targetPos.clone().normalize().multiplyScalar(5)
        const cameraPos = targetPos.clone().add(offset)

        gsap.to(camera.position, {
          x: cameraPos.x,
          y: Math.max(cameraPos.y + 1, 2),
          z: cameraPos.z,
          duration: 1.2,
          ease: "power2.inOut"
        })
      }
    } else {
      gsap.to(camera.position, {
        x: 0,
        y: 3,
        z: 12,
        duration: 1.5,
        ease: "power2.out"
      })
    }
  }, [activeWire, camera])

  return null
}
