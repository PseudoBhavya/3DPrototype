import { useState, useRef, useEffect } from 'react'

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    // Create an ambient tone using Web Audio API
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const gainNode = ctx.createGain()
    gainNode.gain.value = 0

    // Create a dreamy ambient pad
    const oscillators = []
    const freqs = [110, 164.81, 220, 329.63] // Am chord
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = freq
      const oscGain = ctx.createGain()
      oscGain.gain.value = 0.06
      osc.connect(oscGain)
      oscGain.connect(gainNode)
      osc.start()
      oscillators.push(osc)
    })

    gainNode.connect(ctx.destination)
    audioRef.current = { ctx, gainNode, oscillators }

    return () => {
      oscillators.forEach((o) => o.stop())
      ctx.close()
    }
  }, [])

  const toggle = () => {
    if (!audioRef.current) return
    const { ctx, gainNode } = audioRef.current
    if (ctx.state === 'suspended') ctx.resume()

    if (playing) {
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5)
    } else {
      gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.5)
    }
    setPlaying(!playing)
  }

  return (
    <button
      onClick={toggle}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 999,
        width: 48,
        height: 48,
        borderRadius: '50%',
        border: '1px solid rgba(0, 212, 255, 0.3)',
        background: 'rgba(15, 15, 40, 0.6)',
        backdropFilter: 'blur(12px)',
        color: playing ? '#00d4ff' : 'rgba(255,255,255,0.4)',
        fontSize: '1.2rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s',
        boxShadow: playing ? '0 0 15px rgba(0, 212, 255, 0.3)' : 'none',
      }}
    >
      {playing ? '♫' : '♪'}
    </button>
  )
}
