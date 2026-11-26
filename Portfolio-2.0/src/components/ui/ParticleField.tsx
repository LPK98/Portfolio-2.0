import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  twinkle: number
  hue: number
}

const HUES = [270, 280, 292] // violet → lilac → fuchsia

/**
 * Lightweight canvas of drifting neon motes, fixed behind the page.
 * - density scales with viewport area (capped)
 * - pauses when the tab is hidden
 * - renders a single static frame for prefers-reduced-motion
 */
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let frame = 0
    let running = false

    const spawn = (anywhere: boolean): Particle => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 10,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(Math.random() * 0.22 + 0.05),
      alpha: Math.random() * 0.5 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
      hue: HUES[Math.floor(Math.random() * HUES.length)],
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      // clientWidth excludes the scrollbar; innerWidth would push the canvas past the viewport edge.
      width = document.documentElement.clientWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(70, Math.round((width * height) / 22000))
      particles = Array.from({ length: count }, () => spawn(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        const a = p.alpha * (0.6 + 0.4 * Math.sin(p.twinkle))
        ctx.beginPath()
        ctx.fillStyle = `hsla(${p.hue}, 95%, 75%, ${a})`
        ctx.shadowColor = `hsla(${p.hue}, 95%, 65%, ${a})`
        ctx.shadowBlur = 8
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = () => {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.twinkle += 0.02
        if (p.y < -10 || p.x < -10 || p.x > width + 10) particles[i] = spawn(false)
      }
      draw()
      frame = requestAnimationFrame(step)
    }

    const start = () => {
      if (running || motionQuery.matches || document.hidden) return
      running = true
      frame = requestAnimationFrame(step)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    const handleVisibility = () => (document.hidden ? stop() : start())
    const handleMotionChange = () => {
      stop()
      draw()
      start()
    }
    const handleResize = () => {
      resize()
      draw()
    }

    resize()
    draw()
    start()

    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', handleMotionChange)
    return () => {
      stop()
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[1] opacity-80" />
}
