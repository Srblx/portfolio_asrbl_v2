import { Box, IconButton } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import { Close } from './Icons'
import { useLanguage } from '../i18nContext'
import type { Preferences } from '../hooks/usePreferences'
import { ScanReadout } from './ScanReadout'
import { vitals } from '../vitals'

function snapshot(fps?: number) {
  const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  let images = 0,
    js = 0
  for (const r of entries) {
    const path = new URL(r.name, location.href).pathname
    if (r.initiatorType === 'img' || /\.(avif|webp|svg|png|gif|jpe?g)$/i.test(path)) images += r.encodedBodySize
    else if (r.initiatorType === 'script' || /\.m?js$/i.test(path)) js += r.encodedBodySize
  }
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  return {
    fps,
    images,
    js,
    v: { ...vitals },
    viewport: innerWidth + ' × ' + innerHeight,
    nodes: document.getElementsByTagName('*').length,
    transferred: entries.reduce((sum, r) => sum + r.transferSize, navigation?.transferSize ?? 0),
    resources: entries.length + (navigation ? 1 : 0),
  }
}
type Shift = PerformanceEntry & {
  sources?: { previousRect: DOMRectReadOnly; currentRect: DOMRectReadOnly }[]
  hadRecentInput: boolean
  value: number
}
const hasShifts =
  typeof PerformanceObserver !== 'undefined' && PerformanceObserver.supportedEntryTypes.includes('layout-shift')
const labelStyle = {
  fontWeight: 600,
  letterSpacing: '.1em',
  fontSize: 12,
  textTransform: 'uppercase',
  color: 'var(--teal)',
  mt: 2,
  mb: 1,
}
const rowStyle = { display: 'flex', justifyContent: 'space-between', gap: 1, alignItems: 'center' }
const buttonStyle = {
  font: 'inherit',
  cursor: 'pointer',
  textAlign: 'left',
  color: 'var(--text)',
  border: '1px solid var(--line-strong)',
  borderRadius: '7px',
  background: 'var(--surface)',
  padding: '9px',
  '&:hover': { borderColor: 'var(--teal)' },
  '&[aria-pressed=true]': { background: 'var(--secondary)', color: '#120c16' },
}
export function DiagnosticOverlay({ onClose, prefs }: { onClose: () => void; prefs: Preferences }) {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  const [data, setData] = useState(() => snapshot())
  const [scan, setScan] = useState(true)
  const [details, setDetails] = useState(false)
  const [grid, showGrid] = useState(false)
  const [inspect, doInspect] = useState(false)
  const [shift, showShift] = useState(false)
  const [mini, collapse] = useState(false)
  const [last, setLast] = useState('')
  const panel = useRef<HTMLElement>(null)
  const outline = useRef<HTMLDivElement>(null)
  const marks = useRef<HTMLDivElement>(null)
  const { eco } = prefs
  useEffect(() => {
    panel.current?.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[aria-modal=true]')) onClose()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [onClose])
  useEffect(() => {
    let id = 0,
      frames = 0,
      start = performance.now(),
      timer = 0
    const frame = () => {
      frames++
      id = requestAnimationFrame(frame)
    }
    function restart() {
      clearInterval(timer)
      cancelAnimationFrame(id)
      if (document.hidden) return
      frames = 0
      start = performance.now()
      if (!eco) id = requestAnimationFrame(frame)
      timer = window.setInterval(
        () => {
          const now = performance.now()
          setData(snapshot(eco ? undefined : Math.round((1000 * frames) / (now - start))))
          start = now
          frames = 0
        },
        eco ? 3200 : 900,
      )
    }
    restart()
    document.addEventListener('visibilitychange', restart)
    return () => {
      clearInterval(timer)
      cancelAnimationFrame(id)
      document.removeEventListener('visibilitychange', restart)
    }
  }, [eco])
  useEffect(() => {
    const box = outline.current
    if (!box || !inspect) return
    let node: HTMLElement | null = null
    function draw() {
      if (!box) return
      if (!node || !node.isConnected) {
        box.hidden = true
        return
      }
      const b = node.getBoundingClientRect()
      const name =
        node.getAttribute('data-component') ||
        node.getAttribute('data-diagnostic') ||
        node.querySelector('h3')?.textContent ||
        node.tagName
      box.hidden = false
      Object.assign(box.style, { left: b.x + 'px', top: b.y + 'px', width: b.width + 'px', height: b.height + 'px' })
      const label = box.firstElementChild as HTMLElement
      label.textContent = name + ' · ' + Math.round(b.width) + ' × ' + Math.round(b.height)
      label.style.top = Math.max(0, 82 - b.y) + 'px'
    }
    function target(e: Event) {
      if (!(e.target instanceof Element) || panel.current?.contains(e.target)) return
      node = e.target.closest<HTMLElement>(
        'button,a,figure,[data-diagnostic-unit],article,[data-diagnostic],header,footer',
      )
      draw()
    }
    document.addEventListener('pointermove', target)
    document.addEventListener('focusin', target)
    window.addEventListener('scroll', draw)
    window.addEventListener('resize', draw)
    return () => {
      box.hidden = true
      document.removeEventListener('pointermove', target)
      document.removeEventListener('focusin', target)
      window.removeEventListener('scroll', draw)
      window.removeEventListener('resize', draw)
    }
  }, [inspect])
  useEffect(() => {
    const layer = marks.current
    if (!layer || !shift || !hasShifts) return
    let timer: number
    const observer = new PerformanceObserver((list) => {
      const change = list.getEntries().at(-1) as Shift | undefined
      if (!change) return
      layer.replaceChildren()
      setLast(
        'Δ ' +
          change.value.toFixed(4) +
          (change.hadRecentInput ? ' · ' + (fr ? 'après interaction' : 'after input') : ''),
      )
      for (const source of change.sources ?? []) {
        for (const [index, b] of [source.previousRect, source.currentRect].entries()) {
          if (!b.width || !b.height) continue
          const mark = document.createElement('div')
          Object.assign(mark.style, {
            position: 'absolute',
            top: b.y + 'px',
            left: b.x + 'px',
            width: b.width + 'px',
            height: b.height + 'px',
            outline: index ? '3px solid #00cc95' : '3px dashed #ff835e',
          })
          layer.append(mark)
        }
      }
      clearTimeout(timer)
      timer = window.setTimeout(() => layer.replaceChildren(), 2400)
    })
    observer.observe({ type: 'layout-shift', buffered: true })
    return () => {
      observer.disconnect()
      clearTimeout(timer)
      layer.replaceChildren()
    }
  }, [shift, fr])
  const toggle = (label: string, active: boolean, act: () => void) => (
    <Box component="button" type="button" sx={buttonStyle} aria-pressed={active} onClick={act}>
      {active ? '✓ ' : '+ '}
      {label}
    </Box>
  )
  const weight = (n: number) => (n / 1000).toFixed(1) + (fr ? ' ko' : ' kB')
  const { LCP, INP, CLS } = data.v
  return (
    <>
      {grid && (
        <Box
          aria-hidden
          sx={{
            position: 'fixed',
            inset: 0,
            width: 'min(calc(100% - 48px), var(--max))',
            mx: 'auto',
            zIndex: 36,
            pointerEvents: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(12,1fr)',
            gap: 'clamp(4px,1vw,18px)',
            '@media(max-width: 620px)': { width: 'calc(100% - 28px)' },
          }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <Box
              key={i}
              sx={{
                background: 'color-mix(in srgb,var(--teal) 10%,transparent)',
                borderInline: '1px solid color-mix(in srgb,var(--teal) 42%,transparent)',
              }}
            />
          ))}
        </Box>
      )}
      <Box
        aria-hidden
        ref={outline}
        hidden
        sx={{ position: 'fixed', pointerEvents: 'none', outline: '2px solid var(--teal)', zIndex: 37 }}
      >
        <Box
          component="span"
          sx={{
            position: 'absolute',
            background: '#74E0B8',
            color: '#101018',
            font: '12px monospace',
            p: 0.6,
            whiteSpace: 'nowrap',
            right: 0,
          }}
        />
      </Box>
      <Box
        aria-hidden
        ref={marks}
        sx={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 38 }}
      />
      <Box
        component="aside"
        aria-label="ASRBL · Diagnostic"
        tabIndex={-1}
        ref={panel}
        sx={{
          position: 'fixed',
          bottom: { xs: 14, sm: 28 },
          right: { xs: 14, sm: 28 },
          zIndex: 40,
          width: mini ? 'min(290px,100% - 28px)' : 'min(355px,100% - 28px)',
          maxHeight: 'calc(100dvh - 124px)',
          overflowY: 'auto',
          background: 'var(--surface-strong)',
          color: 'var(--text)',
          border: '1px solid color-mix(in srgb,var(--teal) 60%,var(--line))',
          boxShadow: '0 14px 60px #0e031c40',
          borderRadius: '10px',
          font: '13px/1.5 ui-monospace, monospace',
          px: 2,
          pb: mini ? 0 : 2,
          scrollPaddingTop: 68,
        }}
      >
        <Box
          sx={{
            ...rowStyle,
            position: 'sticky',
            top: 0,
            background: 'var(--surface-strong)',
            py: 1,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <Box component="strong" sx={{ color: 'var(--teal)', letterSpacing: '.06em', fontSize: 12 }}>
            <span aria-hidden className="diag-pulse" />
            ASRBL / DIAG
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Box component="button" sx={buttonStyle} aria-expanded={!mini} onClick={() => collapse((x) => !x)}>
              {mini ? (fr ? 'Ouvrir' : 'Open') : fr ? 'Réduire' : 'Minimize'}
            </Box>
            <IconButton aria-label={t('closeDiagnostic')} onClick={onClose}>
              <Close />
            </IconButton>
          </Box>
        </Box>
        <ScanReadout scan={scan} motion={prefs.motion} mini={mini} />
        {!mini && (
          <>
            <Box sx={{ ...rowStyle, fontSize: 12, color: 'var(--muted)' }}>
              <span>{data.viewport}</span>
              <span>{data.nodes} DOM</span>
              <strong style={{ color: 'var(--teal)' }}>{eco ? 'ECO' : (data.fps ?? '—') + ' FPS'}</strong>
            </Box>
            <Box
              component="button"
              type="button"
              sx={{ ...buttonStyle, ...rowStyle, width: '100%', mt: 1.5 }}
              aria-expanded={details}
              onClick={() => setDetails(!details)}
            >
              {fr ? 'Mesures et outils' : 'Metrics and tools'}
              <span aria-hidden>{details ? '−' : '+'}</span>
            </Box>
            {details && (
              <>
                <Box sx={labelStyle}>Core Web Vitals</Box>
                <Box sx={rowStyle}>
                  {[
                    ['LCP', LCP == null ? '—' : (LCP / 1000).toFixed(2) + ' s'],
                    ['INP', INP == null ? '—' : Math.round(INP) + ' ms'],
                    ['CLS', CLS == null ? '—' : CLS.toFixed(3)],
                  ].map(([key, v]) => (
                    <Box key={key} sx={{ flex: 1, p: 1, border: '1px solid var(--line)', borderRadius: 1 }}>
                      {key}
                      <br />
                      <b>{v}</b>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ color: 'var(--muted)', fontSize: 12, mt: 1 }}>
                  {fr ? '— En attente ou indisponible sur ce navigateur.' : '— Pending or unavailable in this browser.'}
                </Box>
                <Box sx={labelStyle}>{fr ? 'Ressources chargées' : 'Loaded resources'}</Box>
                <Box sx={rowStyle}>
                  {fr ? 'Transfert réseau' : 'Network transfer'} <b>{weight(data.transferred)}</b>
                </Box>
                <Box sx={rowStyle}>
                  {fr ? 'Requêtes' : 'Requests'} <b>{data.resources}</b>
                </Box>
                <Box sx={rowStyle}>
                  Images <b>{weight(data.images)}</b>
                </Box>
                <Box sx={rowStyle}>
                  JavaScript <b>{weight(data.js)}</b>
                </Box>
                <Box sx={{ color: 'var(--muted)', fontSize: 12 }}>
                  {fr
                    ? 'Resource Timing · tailles encodées accessibles, cache inclus.'
                    : 'Resource Timing · available encoded sizes, including cache.'}
                </Box>
                <Box sx={labelStyle}>{fr ? 'Outils et préférences' : 'Tools & preferences'}</Box>
                <Box sx={{ display: 'grid', gap: '8px', gridTemplateColumns: '1fr 1fr' }}>
                  {toggle(fr ? 'Quadrillage' : 'Scan grid', scan, () => setScan(!scan))}
                  {toggle(fr ? 'Grille · 12' : 'Grid · 12', grid, () => showGrid(!grid))}
                  {toggle(fr ? 'Inspecter' : 'Inspect', inspect, () => doInspect(!inspect))}
                  {hasShifts && toggle(fr ? 'Décalages' : 'Shifts', shift, () => showShift(!shift))}
                  {toggle(fr ? 'Économie' : 'Eco mode', eco, prefs.toggleEco)}
                  {toggle(fr ? 'Sans animation' : 'No motion', prefs.still, prefs.toggleStill)}
                </Box>
                {inspect && <p>{fr ? 'Survole un élément ou utilise Tab.' : 'Hover or tab through elements.'}</p>}
                {!hasShifts && <p>{fr ? 'Suivi des décalages indisponible.' : 'Layout shift tracking unavailable.'}</p>}
                {shift && (
                  <p>
                    {fr ? 'Dernier décalage · orange avant, vert après.' : 'Last shift · orange before, green after.'}{' '}
                    {last || '—'}
                  </p>
                )}
                {eco && (
                  <p>
                    {fr
                      ? 'Économie d’énergie · animations, flou et FPS coupés.'
                      : 'Energy saver · motion, blur and FPS off.'}
                  </p>
                )}
                {prefs.reduced && <p>{fr ? 'Mouvements réduits par le système.' : 'System reduced motion enabled.'}</p>}
                <Box sx={labelStyle}>{fr ? 'Écoconception · archive' : 'Eco-design · archive'}</Box>
                <Box
                  component="a"
                  href="https://app-dev.meexr.fr/certificat/6aa8393827c2835b5fc5ccad"
                  rel="noreferrer"
                  target="_blank"
                  sx={{ color: 'inherit' }}
                >
                  Meexr · 14/09/2026 · A · 91/100 ↗
                </Box>
                <Box sx={{ color: 'var(--muted)', fontSize: 12 }}>
                  {fr
                    ? 'Ancienne version · estimation de 0,26 g CO₂ par visite.'
                    : 'Previous release · estimated 0.26 g CO₂ per visit.'}
                </Box>
              </>
            )}
          </>
        )}
      </Box>
    </>
  )
}
