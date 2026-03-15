import { useEffect, useRef, useState } from 'react'

export default function useCountUp(target, duration = 2000, inView = true) {
  const [count, setCount] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!inView || startedRef.current) return
    startedRef.current = true

    const startTime = performance.now()
    const numericTarget = parseFloat(String(target).replace(/[^0-9.]/g, ''))
    const prefix = String(target).match(/^[^0-9]*/)?.[0] || ''
    const suffix = String(target).match(/[^0-9.]*$/)?.[0] || ''
    const decimals = (String(numericTarget).split('.')[1] || '').length

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * numericTarget
      setCount(prefix + current.toFixed(decimals) + suffix)

      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return count || '0'
}
