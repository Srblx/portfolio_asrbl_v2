import { onCLS, onINP, onLCP, type Metric } from 'web-vitals'
export const vitals: Partial<Record<Metric['name'], number>> = {}
const record = (m: Metric) => {
  vitals[m.name] = m.value
}
for (const observe of [onCLS, onLCP, onINP]) observe(record, { reportAllChanges: true })
