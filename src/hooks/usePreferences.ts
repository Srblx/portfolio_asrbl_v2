import { useEffect, useState } from 'react'
export function usePreferences() {
  const [eco, setEco] = useState(() => localStorage.getItem('asrbl-eco') === '1')
  const [still, setStill] = useState(() => localStorage.getItem('asrbl-still') === '1')
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const motion = !eco && !still && !reduced
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReduced(query.matches)
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    localStorage.setItem('asrbl-eco', eco ? '1' : '0')
    localStorage.setItem('asrbl-still', still ? '1' : '0')
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    document.documentElement.dataset.eco = eco ? 'on' : 'off'
  }, [eco, motion, still])
  return { eco, still, motion, reduced, toggleEco: () => setEco((x) => !x), toggleStill: () => setStill((x) => !x) }
}
export type Preferences = ReturnType<typeof usePreferences>
