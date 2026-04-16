import { useEffect, useRef } from 'react'

export function useCanvasWaveform(isActive = true, channelCount = 6) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const offsetRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const channels = Array.from({ length: channelCount }, (_, i) => ({
      frequency: 0.02 + i * 0.008,
      amplitude: 18 + Math.random() * 12,
      phase: (i * Math.PI) / channelCount,
      color: `hsl(${180 + i * 25}, 100%, 60%)`,
      opacity: 0.7 - i * 0.08,
      speed: 0.8 + i * 0.15,
    }))

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      // Dark background
      ctx.fillStyle = 'rgba(5, 5, 20, 0.3)'
      ctx.fillRect(0, 0, w, h)

      const channelH = h / channelCount

      channels.forEach((ch, i) => {
        const baseline = channelH * i + channelH / 2

        ctx.beginPath()
        ctx.strokeStyle = ch.color
        ctx.globalAlpha = ch.opacity
        ctx.lineWidth = 1.5
        ctx.shadowColor = ch.color
        ctx.shadowBlur = 8

        for (let x = 0; x < w; x++) {
          const t = x * ch.frequency + offsetRef.current * ch.speed + ch.phase
          // Compose multi-frequency EEG-like signal
          const y = baseline
            + Math.sin(t) * ch.amplitude
            + Math.sin(t * 2.3 + 0.5) * ch.amplitude * 0.4
            + Math.sin(t * 0.7) * ch.amplitude * 0.3
            + (Math.random() - 0.5) * 4  // small noise

          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      })

      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      // Channel labels
      channels.forEach((ch, i) => {
        const baseline = channelH * i + channelH / 2
        ctx.fillStyle = ch.color
        ctx.globalAlpha = 0.7
        ctx.font = '10px JetBrains Mono, monospace'
        ctx.fillText(`CH${i + 1}`, 6, baseline - 4)
      })
      ctx.globalAlpha = 1

      if (isActive) {
        offsetRef.current += 0.5
      }
      animRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [isActive, channelCount])

  return canvasRef
}
