import { useLayoutEffect, useRef } from 'react'

export function ScrollManager({ location }) {
  const { pathname, hash, key } = location
  const previousPathname = useRef(null)

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const pageChanged =
      previousPathname.current !== pathname

    previousPathname.current = pathname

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

    // Reset scroll position only when the page changes

    if (pageChanged) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant',
      })
    }
  }, [pathname, hash, key])

  return null
}