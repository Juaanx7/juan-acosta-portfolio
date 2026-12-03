import { useEffect } from 'react'

export default function useScrollReveals(main) {
  useEffect(() => {
    if (!window.IntersectionObserver) return
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    if (!motion.matches) return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target)
          entry.target.classList.add('reveal-entered')
        }
      }
    })
    main.current.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    const stop = () => observer.disconnect()
    motion.addEventListener('change', stop)
    return () => {
      stop()
      motion.removeEventListener('change', stop)
    }
  }, [main])
}
