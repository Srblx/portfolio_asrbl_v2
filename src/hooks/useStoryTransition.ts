import { useEffect } from 'react'

export function useStoryTransition(url: string | undefined, motion: boolean) {
  useEffect(() => {
    if (!url || !motion) return
    const origin = new URL(url).origin
    let timer: number | undefined
    const reset = () => {
      clearTimeout(timer)
      delete document.documentElement.dataset.leaving
    }
    function leave(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const a = e.target instanceof Element ? e.target.closest('a') : null
      if (!a || a.origin !== origin || a.hasAttribute('download') || (a.target && a.target !== '_self')) return
      e.preventDefault()
      reset()
      document.documentElement.dataset.leaving = '1'
      timer = window.setTimeout(() => {
        location.assign(a.href)
        timer = window.setTimeout(reset, 2000)
      }, 460)
    }
    document.addEventListener('click', leave)
    window.addEventListener('pageshow', reset)
    return () => {
      reset()
      document.removeEventListener('click', leave)
      window.removeEventListener('pageshow', reset)
    }
  }, [url, motion])
}
