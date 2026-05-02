import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import ParticleField from './ParticleField'
import FloatingObjects from './FloatingObjects'

function CameraRig() {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    const t = state.clock.elapsedTime

    // Gentle auto-drift
    camera.position.x += (mouse.current.x * 2 - camera.position.x) * 0.02
    camera.position.y += (mouse.current.y * 1.5 + Math.sin(t * 0.3) * 0.5 - camera.position.y) * 0.02
    camera.lookAt(0, 0, -5)
  })

  // Use native event for performance
  useFrame(() => {
    const handler = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handler, { once: true })
  })

  return null
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#a855f7" />

      <CameraRig />
      <ParticleField count={2500} />
      <FloatingObjects />

      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
      }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Scene />
    </Canvas>
  )
}
