import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Float } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const projects = [
  {
    title: 'AI Travel Vlog Generator',
    description: 'Auto-generate cinematic travel vlogs from raw footage using AI-powered editing, scene detection, and voiceover synthesis.',
    tech: ['Python', 'FFmpeg', 'OpenAI', 'React'],
    color: '#00d4ff',
  },
  {
    title: 'Social Media Automation',
    description: 'Schedule, analyze, and auto-post content across multiple platforms with smart analytics and engagement tracking.',
    tech: ['Node.js', 'MongoDB', 'React', 'Meta API'],
    color: '#a855f7',
  },
  {
    title: 'Dev Productivity Dashboard',
    description: 'Track coding habits, PR velocity, focus time, and team metrics with beautiful real-time visualizations.',
    tech: ['Next.js', 'Firebase', 'D3.js', 'GitHub API'],
    color: '#ec4899',
  },
  {
    title: 'Smart Portfolio Builder',
    description: 'Drag-and-drop portfolio creation powered by AI content generation, responsive templates, and one-click deploy.',
    tech: ['React', 'Tailwind', 'OpenAI', 'Vercel'],
    color: '#22d3ee',
  },
]

function ProjectCard({ project, index, total, activeIndex, setActiveIndex }) {
  const meshRef = useRef()
  const angle = (index / total) * Math.PI * 2
  const radius = 4

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime * 0.3
    const currentAngle = angle + t
    meshRef.current.position.x = Math.sin(currentAngle) * radius
    meshRef.current.position.z = Math.cos(currentAngle) * radius - 2
    meshRef.current.position.y = Math.sin(currentAngle * 0.5) * 0.3

    // Face outward
    meshRef.current.rotation.y = currentAngle + Math.PI
  })

  const isActive = activeIndex === index

  return (
    <group ref={meshRef}>
      <Float speed={2} rotationIntensity={0.05} floatIntensity={0.3}>
        <Html
          transform
          distanceFactor={5}
          position={[0, 0, 0]}
          style={{ pointerEvents: 'auto' }}
        >
          <div
            onClick={() => setActiveIndex(isActive ? -1 : index)}
            style={{
              width: 280,
              padding: 24,
              background: 'rgba(15, 15, 40, 0.75)',
              backdropFilter: 'blur(20px)',
              border: `1px solid ${isActive ? project.color : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 16,
              cursor: 'pointer',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: isActive ? 'scale(1.05)' : 'scale(1)',
              boxShadow: isActive
                ? `0 0 30px ${project.color}40, 0 0 60px ${project.color}20`
                : '0 8px 32px rgba(0,0,0,0.3)',
            }}
          >
            {/* Color accent line */}
            <div
              style={{
                width: 40,
                height: 3,
                background: project.color,
                borderRadius: 2,
                marginBottom: 16,
                boxShadow: `0 0 10px ${project.color}`,
              }}
            />

            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: '1.1rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: 10,
              }}
            >
              {project.title}
            </h3>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.78rem',
                lineHeight: 1.6,
                color: 'rgba(255,255,255,0.55)',
                marginBottom: 16,
              }}
            >
              {project.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    fontFamily: "'JetBrains Mono', monospace",
                    color: project.color,
                    background: `${project.color}15`,
                    border: `1px solid ${project.color}30`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </Float>
    </group>
  )
}

function CarouselScene() {
  const [activeIndex, setActiveIndex] = useState(-1)

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[0, -5, -5]} intensity={0.3} color="#a855f7" />

      {/* Center glowing sphere */}
      <mesh position={[0, 0, -2]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#0a0a1a"
          emissive="#00d4ff"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Ring */}
      <mesh position={[0, 0, -2]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.8, 4, 64]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>

      {projects.map((project, i) => (
        <ProjectCard
          key={i}
          project={project}
          index={i}
          total={projects.length}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />
      ))}

      <EffectComposer>
        <Bloom intensity={0.5} luminanceThreshold={0.2} mipmapBlur />
      </EffectComposer>
    </>
  )
}

export default function ProjectCarousel() {
  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      dpr={[1, 1.5]}
    >
      <CarouselScene />
    </Canvas>
  )
}
