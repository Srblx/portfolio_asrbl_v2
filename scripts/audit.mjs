import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const files = process.argv.slice(2)
if (![1, 3].includes(files.length)) throw Error('Indiquer un ou trois rapports mobiles comparables')
const runs = files.map((file) => {
  const json = readFileSync(file, 'utf8')
  const report = JSON.parse(json)
  const score = report.categories?.performance?.score
  if (report.runtimeError || typeof score !== 'number') throw Error('Rapport incomplet')
  return { json, report, score }
})
const selected = [...runs].sort((a, b) => a.score - b.score)[Math.floor(runs.length / 2)]
const result = selected.report
const links = runs
  .map((run, i) => {
    run.name = run === selected ? 'lighthouse.json' : 'passage-' + (i + 1) + '.json'
    return (
      '<a download href="/audit/' +
      run.name +
      '">Passage ' +
      (i + 1) +
      ' · ' +
      Math.round(run.score * 100) +
      '/100 (JSON)</a>'
    )
  })
  .join(' ')
const method =
  runs.length === 1 ? 'Un passage' : 'Trois passages. Les scores affichés proviennent du passage médian en performance'
const warning = runs.some((r) => r.report.runWarnings?.some((w) => w.includes('slower CPU')))
  ? '<p>Lighthouse a signalé un processeur de test plus lent que prévu lors d’un passage. Cela peut réduire le score de performance.</p>'
  : ''
const { screenEmulation: screen, throttling: t, throttlingMethod: mode, formFactor } = result.configSettings
const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const categories = {
  performance: 'Performance',
  accessibility: 'Accessibilité',
  'best-practices': 'Bonnes pratiques',
  seo: 'SEO',
}
const scores = Object.entries(categories)
  .map(([id, title]) => {
    const score = result.categories[id].score
    if (typeof score !== 'number') throw Error('Score manquant')
    return '<div><b>' + Math.round(score * 100) + '/100</b>' + title + '</div>'
  })
  .join('')
const date = new Date(result.fetchTime).toLocaleString('fr-FR', {
  timeZone: 'Europe/Paris',
  dateStyle: 'long',
  timeStyle: 'long',
})
const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>ASRBL · Rapport Lighthouse</title><link rel="icon" href="/mark.svg">
<style>
body{background:#120c16;color:#fbf6fc;font:17px/1.6 system-ui;margin:0}main{max-width:950px;margin:auto;padding:6vh 6vw}
h1{font-size:clamp(38px,6vw,72px);line-height:1.04;letter-spacing:-.06em}a,b{color:#74e0b8}a:focus-visible{outline:2px solid white;outline-offset:5px}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:16px;margin:32px 0}
div{border:1px solid #544260;background:#21132b;border-radius:12px;padding:18px}b{display:block;font-size:30px}
code{overflow-wrap:anywhere;color:#ddc8ee}nav{display:flex;flex-wrap:wrap;gap:12px 30px}
</style></head><body><main>
<a href="/">← ASRBL · Portfolio</a>
<h1>Rapport Lighthouse</h1>
<p>Build de production testé en local le ${date}. Simulation ${esc(formFactor)}. ${method}. Les résultats peuvent varier selon l’appareil, le réseau et l’hébergement.</p>
<section aria-label="Scores">${scores}</section>
<h2>Conditions de mesure</h2>
<p>Lighthouse ${esc(result.lighthouseVersion)} · Chromium ${esc(result.environment.hostUserAgent.match(/Chrome\/([\d.]+)/)?.[1] ?? '')}<br>
URL testée <code>${esc(result.finalDisplayedUrl)}</code><br>
Écran émulé de ${screen.width} × ${screen.height} px · densité ×${screen.deviceScaleFactor}<br>
Réseau ${mode === 'simulate' ? 'simulé' : '(' + esc(mode) + ')'} · latence aller-retour ${t.rttMs} ms · débit ${(t.throughputKbps / 1000).toFixed(2)} Mbit/s · processeur ralenti ×${t.cpuSlowdownMultiplier}.</p>
<p>Le rapport inclut les audits automatiques. Le score d’accessibilité ne garantit pas la conformité du site. PageSpeed teste la version publique au moment de la demande.</p>
${warning}
<nav>${links}<a href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fportfolioasrbl.vercel.app%2F">Retester le site public ↗</a></nav>
</main></body></html>`
mkdirSync('public/audit', { recursive: true })
writeFileSync('public/audit/index.html', html)
for (const run of runs) writeFileSync('public/audit/' + run.name, run.json)
