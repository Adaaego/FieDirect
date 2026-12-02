import { useLayoutEffect } from 'react'

export function ScrollManager({ location }) {
  const { pathname, hash } = location

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    // Scroll to a specific section

    if (hash) {
      const frame = requestAnimationFrame(() => {
        const element = document.getElementById(
          hash.slice(1),
        )

        if (element) {
          element.scrollIntoView({
            behavior: reduceMotion ? 'instant' : 'smooth',
            block: 'start',
          })
        }
      })

      return () => cancelAnimationFrame(frame)
    }

    // Reset scroll position when opening a new page

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname, hash])

  return null
}