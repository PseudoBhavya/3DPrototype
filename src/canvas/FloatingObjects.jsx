import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float } from '@react-three/drei'

function FloatingShape({ position, geometry, color, speed = 1, distort = 0.3, scale = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime * speed
    meshRef.current.rotation.x = t * 0.3
    meshRef.current.rotation.z = t * 0.2
  })

  return (
    <Float speed={speed * 2} rotationIntensity={0.4} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry}
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.8}
          distort={distort}
          speed={2}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

export default function FloatingObjects() {
  return (
    <group>
      <FloatingShape
        position={[-4, 2, -3]}
        geometry={<icosahedronGeometry args={[1, 1]} />}
        color="#00d4ff"
        speed={0.6}
        distort={0.2}
        scale={1.2}
      />
      <FloatingShape
        position={[4, -1, -5]}
        geometry={<torusKnotGeometry args={[0.8, 0.25, 128, 16]} />}
        color="#a855f7"
        speed={0.4}
        distort={0.15}
        scale={0.9}
      />
      <FloatingShape
        position={[2, 3, -4]}
        geometry={<octahedronGeometry args={[0.8, 0]} />}
        color="#ec4899"
        speed={0.8}
        distort={0.25}
        scale={1}
      />
      <FloatingShape
        position={[-3, -2, -6]}
        geometry={<dodecahedronGeometry args={[0.9, 0]} />}
        color="#22d3ee"
        speed={0.5}
        distort={0.2}
        scale={1.1}
      />
      <FloatingShape
        position={[5, 1, -8]}
        geometry={<torusGeometry args={[1, 0.3, 16, 32]} />}
        color="#a855f7"
        speed={0.3}
        distort={0.1}
        scale={0.7}
      />
      <FloatingShape
        position={[-5, -3, -7]}
        geometry={<icosahedronGeometry args={[0.7, 2]} />}
        color="#00d4ff"
        speed={0.7}
        distort={0.3}
        scale={0.8}
      />
    </group>
  )
}
