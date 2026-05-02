import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Float } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const skills = [
  { name: 'React', color: '#61dafb' },
  { name: 'Node.js', color: '#68a063' },
  { name: 'Flutter', color: '#02569b' },
  { name: 'Python', color: '#f7df1e' },
  { name: 'AI/ML', color: '#ff6f61' },
  { name: 'Firebase', color: '#ffca28' },
  { name: 'MongoDB', color: '#4db33d' },
]

function SkillNode({ skill, index, total }) {
  const groupRef = useRef()

  // Distribute on a sphere using golden ratio
  const phi = Math.acos(1 - (2 * (index + 0.5)) / total)
  const theta = Math.PI * (1 + Math.sqrt(5)) * (index + 0.5)
  const radius = 3

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime * 0.3
    const currentTheta = theta + t
    groupRef.current.position.x = radius * Math.sin(phi) * Math.cos(currentTheta)
    groupRef.current.position.y = radius * Math.cos(phi)
    groupRef.current.position.z = radius * Math.sin(phi) * Math.sin(currentTheta)
  })

  return (
    <group ref={groupRef}>
      {/* Glowing sphere for the node */}
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={0.8}
        />
      </mesh>
      <Html distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            fontWeight: 600,
            color: skill.color,
            textShadow: `0 0 10px ${skill.color}80`,
            whiteSpace: 'nowrap',
            padding: '4px 10px',
            background: 'rgba(10, 10, 26, 0.7)',
            borderRadius: 6,
            border: `1px solid ${skill.color}40`,
          }}
        >
          {skill.name}
        </div>
      </Html>
    </group>
  )
}

function CenterSphere() {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.1
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial
          color="#0a0a1a"
          emissive="#00d4ff"
          emissiveIntensity={0.15}
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>
    </Float>
  )
}

function OrbitalRings() {
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const ring3Ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    if (ring1Ref.current) ring1Ref.current.rotation.z = t
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.7
    if (ring3Ref.current) ring3Ref.current.rotation.z = t * 0.5
  })

  const ringMaterial = useMemo(
    () => (
      <meshBasicMaterial color="#00d4ff" transparent opacity={0.06} side={THREE.DoubleSide} />
    ),
    []
  )

  return (
    <>
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <ringGeometry args={[2.8, 2.85, 128]} />
        {ringMaterial}
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.5, Math.PI / 4, 0]}>
        <ringGeometry args={[2.5, 2.55, 128]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[Math.PI / 1.8, -Math.PI / 3, 0]}>
        <ringGeometry args={[3.1, 3.15, 128]} />
        <meshBasicMaterial color="#ec4899" transparent opacity={0.04} side={THREE.DoubleSide} />
      </mesh>
    </>
  )
}

function SkillsScene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#a855f7" />

      <CenterSphere />
      <OrbitalRings />

      {skills.map((skill, i) => (
        <SkillNode key={skill.name} skill={skill} index={i} total={skills.length} />
      ))}

      <EffectComposer>
        <Bloom intensity={0.6} luminanceThreshold={0.15} mipmapBlur />
      </EffectComposer>
    </>
  )
}

export default function SkillsOrbit() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      dpr={[1, 1.5]}
    >
      <SkillsScene />
    </Canvas>
  )
}
