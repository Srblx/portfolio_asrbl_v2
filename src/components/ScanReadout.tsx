import { createPortal } from 'react-dom'
import { Box } from '@mui/material'
import { useEffect, useState } from 'react'
import { useLanguage } from '../i18nContext'
import './diagnostic.css'

function readPosition() {
  const sections = document.querySelectorAll<HTMLElement>('main [data-diagnostic]')
  const y = innerHeight * 0.38
  let section = sections[0]?.dataset.diagnostic
  let distance = Number.POSITIVE_INFINITY
  for (const element of sections) {
    const rect = element.getBoundingClientRect()
    const delta = Math.max(0, rect.top - y, y - rect.bottom)
    if (delta < distance) {
      section = element.dataset.diagnostic
      distance = delta
    }
  }
  const height = document.documentElement.scrollHeight - innerHeight
  const progress = height > 0 ? Math.max(0, Math.min(100, Math.round((100 * scrollY) / height))) : 0
  return { section, progress }
}

export function ScanReadout({ scan, motion, mini }: { scan: boolean; motion: boolean; mini: boolean }) {
  const { language } = useLanguage()
  const [{ section, progress }, setPosition] = useState(readPosition)
  useEffect(() => {
    if (scan) document.documentElement.dataset.scanning = 'true'
    let frame = 0
    const refresh = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const next = readPosition()
        setPosition((old) => (old.progress === next.progress && old.section === next.section ? old : next))
      })
    }
    refresh()
    window.addEventListener('scroll', refresh, { passive: true })
    window.addEventListener('resize', refresh)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(refresh)
    observer?.observe(document.body)
    return () => {
      delete document.documentElement.dataset.scanning
      window.removeEventListener('scroll', refresh)
      window.removeEventListener('resize', refresh)
      cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [scan, language, motion])
  return (
    <>
      {scan &&
        createPortal(
          <>
            <div aria-hidden className="diag-grid" />
            {motion && <div aria-hidden className="diag-beam" />}
            <div aria-hidden className="diag-corners" />
            <div aria-hidden className="diag-progress">
              <span style={{ height: progress + '%' }} />
            </div>
          </>,
          document.body,
        )}
      {!mini && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 1,
            fontSize: 12,
            letterSpacing: '.04em',
            mt: 1.75,
            mb: 1,
          }}
        >
          <strong>{section}</strong>
          <span>
            {language === 'fr' ? 'Défilement' : 'Scroll'} {String(progress).padStart(3, '0')}%
          </span>
        </Box>
      )}
    </>
  )
}
