import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

const COLORS = ['#FFD54F', '#FF6B6B', '#4ECDC4', '#E53935', '#66BB6A', '#FFFFFF', '#F48FB1', '#90CAF9']

// Full-screen particle layer. Call ref.current.confetti(x, y) or
// ref.current.fireworks() to celebrate.
const Burst = forwardRef(function Burst(_, ref) {
  const canvasRef = useRef(null)
  const particles = useRef([])
  const raf = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  const loop = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    particles.current = particles.current.filter((p) => p.life > 0)
    for (const p of particles.current) {
      p.vx *= p.drag
      p.vy = p.vy * p.drag + p.gravity
      p.x += p.vx
      p.y += p.vy
      p.rot += p.vr
      p.life -= 1
      const a = Math.min(1, p.life / 30)
      ctx.save()
      ctx.globalAlpha = a
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.color
      if (p.shape === 'spark') {
        ctx.beginPath()
        ctx.arc(0, 0, p.size, 0, Math.PI * 2)
        ctx.shadowColor = p.color
        ctx.shadowBlur = 8
        ctx.fill()
      } else {
        ctx.fillRect(-p.size, -p.size / 2, p.size * 2, p.size)
      }
      ctx.restore()
    }
    if (particles.current.length) raf.current = requestAnimationFrame(loop)
    else raf.current = 0
  }

  const start = () => {
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useImperativeHandle(ref, () => ({
    confetti(x, y, count = 70) {
      if (reduce()) return
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 3 + Math.random() * 7
        particles.current.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          gravity: 0.25, drag: 0.97,
          size: 3 + Math.random() * 4,
          rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
          color: COLORS[(Math.random() * COLORS.length) | 0],
          life: 70 + Math.random() * 50,
          shape: Math.random() < 0.3 ? 'spark' : 'rect',
        })
      }
      start()
    },
    fireworks(rounds = 7) {
      if (reduce()) return
      for (let r = 0; r < rounds; r++) {
        setTimeout(() => {
          const x = window.innerWidth * (0.15 + Math.random() * 0.7)
          const y = window.innerHeight * (0.15 + Math.random() * 0.35)
          const color = COLORS[(Math.random() * COLORS.length) | 0]
          for (let i = 0; i < 90; i++) {
            const angle = (i / 90) * Math.PI * 2
            const speed = 2 + Math.random() * 4.5
            particles.current.push({
              x, y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              gravity: 0.06, drag: 0.98,
              size: 1.6 + Math.random() * 1.6,
              rot: 0, vr: 0,
              color: Math.random() < 0.8 ? color : '#FFFFFF',
              life: 80 + Math.random() * 40,
              shape: 'spark',
            })
          }
          start()
        }, r * 380)
      }
    },
  }))

  return <canvas ref={canvasRef} className="burst-canvas" aria-hidden="true" />
})

export default Burst
