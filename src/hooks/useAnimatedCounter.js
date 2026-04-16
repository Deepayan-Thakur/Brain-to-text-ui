import { useState, useEffect } from 'react'
import { useIntersectionObserver } from './useIntersectionObserver'

export function useAnimatedCounter(target, duration = 2000, decimals = 0) {
  const [count, setCount] = useState(0)
  const [ref, isVisible] = useIntersectionObserver()

  useEffect(() => {
    if (!isVisible) return

    let startTime = null
    const startValue = 0

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // Easing: ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = startValue + (target - startValue) * eased
      setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current))

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, target, duration, decimals])

  return [ref, count]
}
