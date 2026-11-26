// Génère une capture d'écran de chaque projet en ligne : public/projects/<id>.jpg
// Utilisation : npx playwright install chromium && npm run shots
// Exécuté automatiquement par le workflow GitHub avant le build. Ne fait jamais échouer le déploiement.
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { projects } from '../src/data/projects.js'

const OUT = 'public/projects'
await mkdir(OUT, { recursive: true })

// Les projets qui déclarent leur propre `image` ne sont pas recapturés
const list = projects.filter((p) => p.live && !p.image)
const browser = await chromium.launch()

async function shoot(p) {
  const mobile = p.device === 'mobile'
  const ctx = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 720 },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: 'fr-FR',
  })
  const page = await ctx.newPage()
  try {
    await page.goto(p.live, { waitUntil: 'load', timeout: 45000 })
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {})
    await page.waitForTimeout(2500) // laisse finir les animations d'entrée
    await page.screenshot({ path: `${OUT}/${p.id}.jpg`, type: 'jpeg', quality: 80 })
    console.log('OK ', p.id)
  } catch (e) {
    console.log('KO ', p.id, '-', String(e.message).split('\n')[0])
  } finally {
    await ctx.close()
  }
}

// 4 captures en parallèle
const queue = [...list]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await shoot(queue.shift())
  }),
)
await browser.close()
