import { useEffect, useRef } from 'react'

export default function LiquidWavesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let animationFrameId: number
    let time = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) // limitamos dpr a 1.5 para rendimiento fluido
      const width = parent.offsetWidth
      const height = parent.offsetHeight

      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }

    resize()
    window.addEventListener('resize', resize)

    // Menos capas y sin cálculo costoso de cursor por frame
    const waves = [
      { y: 0.25, amp: 40, freq: 0.002, speed: 0.005, color1: '#bae6fd', color2: '#00a8f3', alpha: 0.35 },
      { y: 0.50, amp: 50, freq: 0.0016, speed: -0.004, color1: '#00a8f3', color2: '#0066cc', alpha: 0.40 },
      { y: 0.75, amp: 45, freq: 0.0022, speed: 0.006, color1: '#7dd3fc', color2: '#0055b8', alpha: 0.45 },
    ]

    const render = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const width = parent.offsetWidth
      const height = parent.offsetHeight

      // Fondo base sólido claro y luminoso
      ctx.fillStyle = '#f0f7ff'
      ctx.fillRect(0, 0, width, height)

      waves.forEach((w, index) => {
        ctx.save()
        ctx.beginPath()

        const baseY = height * w.y
        ctx.moveTo(0, height)

        // Incremento de paso de 24px en vez de 12/14px para alto rendimiento en CPU/GPU
        for (let x = 0; x <= width + 24; x += 24) {
          const wave1 = Math.sin(x * w.freq + time * w.speed + index * 1.5) * w.amp
          const wave2 = Math.cos(x * (w.freq * 0.7) - time * (w.speed * 0.8) + index) * (w.amp * 0.4)
          ctx.lineTo(x, baseY + wave1 + wave2)
        }

        ctx.lineTo(width, height)
        ctx.closePath()

        const grad = ctx.createLinearGradient(0, baseY - w.amp, 0, height)
        grad.addColorStop(0, w.color1)
        grad.addColorStop(1, w.color2)

        ctx.globalAlpha = w.alpha
        ctx.fillStyle = grad
        ctx.fill()

        // Borde luminoso superior sencillo (sin sombra pesada blur por frame)
        ctx.globalAlpha = Math.min(0.8, w.alpha + 0.3)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)'
        ctx.lineWidth = 1.5
        ctx.stroke()

        ctx.restore()
      })

      time += 0.8
      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
