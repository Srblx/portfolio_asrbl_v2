import { useLanguage } from '../i18nContext'
import { ScanLine } from './Icons'
import './signature.css'

type Props = {
  motion: boolean
  active: boolean
  onToggle: () => void
}

// Each plane follows the two strokes of the ASRBL mark in the header.
const planes = Array.from({ length: 13 }, (_, i) => (12 - i) / 12)
export function Signature({ motion, active, onToggle }: Props) {
  const { language } = useLanguage()
  const label = active
    ? language === 'fr'
      ? 'Fermer le diagnostic'
      : 'Close diagnostics'
    : language === 'fr'
      ? 'Scanner la page'
      : 'Scan page'
  return (
    <button
      type="button"
      className="signature"
      onClick={onToggle}
      data-hero-mark
      aria-pressed={active}
      aria-label={label + ' · DIAG'}
      onPointerMove={(event) => {
        if (!motion || event.pointerType !== 'mouse') return
        const el = event.currentTarget
        const bounds = el.getBoundingClientRect()
        el.style.setProperty('--shift-x', ((event.clientX - bounds.left) / bounds.width) * 46 + 12 + 'px')
        el.style.setProperty('--shift-y', ((event.clientY - bounds.top) / bounds.height) * 46 + 12 + 'px')
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty('--shift-x')
        event.currentTarget.style.removeProperty('--shift-y')
      }}
    >
      <svg viewBox="0 0 540 358" aria-hidden="true" fill="none" focusable="false">
        <defs>
          <pattern id="trace-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M0 0V5" stroke="currentColor" strokeWidth="1.25" />
          </pattern>
        </defs>
        <g stroke="currentColor" strokeWidth=".8" opacity=".28" strokeDasharray="3 5">
          <path d="M36 58H504M36 266H504M108 18V319M390 18V319M212 8L88 321M332 8L208 321M410 8L286 321" />
        </g>
        <path
          d="M37 58h14m-7-7v14M482 58h14m-7-7v14M37 266h14m-7-7v14M482 266h14m-7-7v14"
          stroke="currentColor"
          opacity=".66"
        />
        {['var(--ink-accent)', 'var(--teal)'].map((color, index) => (
          <g key={color} transform={'translate(' + index * 120 + ' 0)'} style={{ color }}>
            {planes.map((depth) => (
              <g
                key={depth}
                className="signature-plane"
                style={{
                  transform:
                    'translate(calc(var(--shift-x, 36px) * ' + depth + '), calc(var(--shift-y, 36px) * ' + depth + '))',
                }}
              >
                <path
                  d="M108 266L188 58H270L190 266Z"
                  fill={depth ? 'var(--bg)' : 'currentColor'}
                  fillOpacity={depth ? 0.04 : 0.14}
                  stroke="currentColor"
                  strokeOpacity={depth ? 0.63 : 1}
                  strokeWidth={depth ? 0.85 : 2}
                />
                {!depth && <path d="M108 266L188 58H270L190 266Z" fill="url(#trace-hatch)" opacity=".37" />}
              </g>
            ))}
          </g>
        ))}
      </svg>
      <span className="signature-label">
        <ScanLine />
        {label}
      </span>
    </button>
  )
}
