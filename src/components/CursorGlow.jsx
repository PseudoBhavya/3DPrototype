import { useEffect, useRef, useState } from 'react'

export default function CursorGlow() {
  const cursorRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const pos = useRef({ x: 0, y: 0 })
  const rendered = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      pos.current.x = e.clientX
      pos.current.y = e.clientY
    }

    const handleOver = (e) => {
      const tag = e.target.tagName
      if (tag === 'A' || tag === 'BUTTON' || e.target.closest('button') || e.target.closest('a') || e.target.classList.contains('interactive')) {
        setHovering(true)
      }
    }

    const handleOut = () => setHovering(false)

    const animate = () => {
      rendered.current.x += (pos.current.x - rendered.current.x) * 0.15
      rendered.current.y += (pos.current.y - rendered.current.y) * 0.15
      if (cursorRef.current) {
        cursorRef.current.style.left = `${rendered.current.x}px`
        cursorRef.current.style.top = `${rendered.current.y}px`
      }
      raf.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)
    raf.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className={`cursor-glow ${hovering ? 'hovering' : ''}`}
    />
  )
}
