import { useEffect } from 'react'

export function useScrollAnimations(motion: boolean, language: string) {
  useEffect(() => {
    if (!motion) return
    const query = matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)')
    let generation = 0
    let dispose: (() => void) | undefined
    const update = () => {
      const id = ++generation
      dispose?.()
      dispose = undefined
      if (!query.matches) return
      import('../scrollAnimations')
        .then(({ animate }) => {
          if (id === generation) dispose = animate()
        })
        .catch(() => {
          /* Content is visible even if the optional animation chunk fails. */
        })
    }
    query.addEventListener('change', update)
    update()
    return () => {
      ++generation
      query.removeEventListener('change', update)
      dispose?.()
    }
  }, [language, motion])
}
