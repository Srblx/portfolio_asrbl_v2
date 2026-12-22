import { readFileSync, writeFileSync } from 'node:fs'
const root = process.env.SITE_URL
if (root) {
  const url = new URL(root)
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    !/^[-a-z0-9.]+$/.test(url.hostname)
  )
    throw Error('SITE_URL doit être une origine HTTPS sans chemin')
  for (const name of ['index.html', 'sitemap.xml', 'robots.txt', 'audit/index.html']) {
    const file = 'dist/' + name
    const data = readFileSync(file, 'utf8')
      .replaceAll('https://portfolioasrbl.vercel.app', url.origin)
      .replaceAll(encodeURIComponent('https://portfolioasrbl.vercel.app'), encodeURIComponent(url.origin))
    writeFileSync(file, data)
  }
}
