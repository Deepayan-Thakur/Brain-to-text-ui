import { useEffect, useRef } from 'react'

export function useCanvasHeatmap(isActive = true, channels = 32, timeSteps = 80) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const dataRef = useRef(null)
  const colRef = useRef(0)

  useEffect(() => {
    // Initialize heatmap data matrix
    dataRef.current = Array.from({ length: channels }, (_, ch) =>
      Array.from({ length: timeSteps }, (__, t) => {
        // Structured neural firing patterns
        const base = Math.sin(ch * 0.3 + t * 0.1) * 0.5 + 0.5
        const spike = Math.random() > 0.92 ? Math.random() * 0.8 : 0
        return Math.min(1, base * 0.4 + spike)
      })
    )
  }, [channels, timeSteps])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')

    const getColor = (val) => {
      // Dark blue → cyan → white gradient
      const r = Math.floor(val * val * 255)
      const g = Math.floor(val * 220)
      const b = Math.floor(255 - val * 100)
      return `rgb(${r},${g},${b})`
    }

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      const cellH = h / channels
      const cellW = w / timeSteps

      // Update one column at a time for scrolling effect
      if (isActive && dataRef.current) {
        const col = colRef.current % timeSteps
        for (let ch = 0; ch < channels; ch++) {
          const base = Math.sin(ch * 0.25 + Date.now() * 0.002) * 0.4 + 0.5
          const spike = Math.random() > 0.94 ? Math.random() * 0.9 : 0
          dataRef.current[ch][col] = Math.min(1, base * 0.35 + spike)
        }
        colRef.current++
      }

      // Draw full heatmap
      if (dataRef.current) {
        for (let ch = 0; ch < channels; ch++) {
          for (let t = 0; t < timeSteps; t++) {
            const currentCol = (colRef.current + t) % timeSteps
            const val = dataRef.current[ch][currentCol]
            ctx.fillStyle = getColor(val)
            ctx.globalAlpha = 0.9
            ctx.fillRect(t * cellW, ch * cellH, cellW - 0.5, cellH - 0.5)
          }
        }
      }

      ctx.globalAlpha = 1

      animRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [isActive, channels, timeSteps])

  return canvasRef
}
