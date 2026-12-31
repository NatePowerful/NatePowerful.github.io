import { useEffect } from 'react'

// Anything marked data-reveal fades in as it enters the screen and fades out as it leaves.
export default function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle('in', e.isIntersecting)
    }, { rootMargin: '-7% 0px -7% 0px' })
    items.forEach((x) => watch.observe(x))
    document.documentElement.classList.add('reveals')
    return () => watch.disconnect()
  }, [])
}
