import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const read = file => readFileSync('public/' + file, 'utf8')
const home = read('index.html')
const base = new URL(home.match(/rel="canonical" href="([^"]+)"/)[1])
const version = process.env.HUGO_PARAMS_RELEASE || home.match(/Version (\d+\.\d+\.\d+)/)[1]
const tag = `https://github.com/MacPeat/Peat/releases/tag/v${version}`
const zip = `https://github.com/MacPeat/Peat/releases/download/v${version}/Peat-${version}.zip`
assert.equal(read('data/release.txt').trim(), version, 'deployed release marker')
assert(home.includes(`href="${tag}">Version ${version}</a>`), 'homepage release')
assert(read('docs/install/index.html').includes(`href="${zip}.sha256"`), 'installer checksum')
const sitemap = new Set(Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]))
const checked = new Set()

function checkLocalLink(url, source) {
  const key = url.pathname + url.hash
  if (url.origin !== base.origin || checked.has(key)) return
  assert(url.pathname.startsWith(base.pathname), source + ' outside project ' + key)
  const file = url.pathname.slice(base.pathname.length) + (url.pathname.endsWith('/') ? 'index.html' : '')
  assert(existsSync('public/' + file), source + ' broken link ' + key)
  if (url.hash && file.endsWith('.html')) {
    const id = decodeURIComponent(url.hash.slice(1))
    assert(read(file).includes('id="' + id + '"'), source + ' missing anchor ' + key)
  }
  checked.add(key)
}

// Optionally check links from the app's Markdown and HTML against this build.
for (const source of process.argv.slice(2)) {
  const doc = readFileSync(source, 'utf8')
  for (const [, link] of doc.matchAll(/(?:\]\(|href=")(https?:\/\/[^"\s)]+)/g)) {
    if (link.startsWith(base.href)) checkLocalLink(new URL(link), source)
  }
}

function checkPage(path, prediction = false) {
  const page = new URL(path, base)
  const html = read(path + 'index.html')
  assert.equal(sitemap.has(page.href), !prediction, path + ' sitemap')
  assert.equal(html.includes('noindex,follow'), prediction, path + ' indexing')
  assert.equal(html.match(/<h1\b/g)?.length, 1, path + ' heading')
  assert.equal(html.match(/class="brand"/g)?.length, 1, path + ' single Peat logo and wordmark')
  if (path === '') {
    assert.match(html, /<h1 class="brand"><img [^>]+>Peat<\/h1>/, 'homepage brand heading')
  } else {
    const header = html.split('</header>')[0]
    assert(header.includes('<a class="brand" href="' + base.pathname + '"'), path + ' header home link')
  }
  assert(html.includes('href="' + zip + '"'), path + ' download')
  assert(html.includes(`href="${tag}">Peat ${version}</a>`), path + ' release footer')
  assert(!html.includes('#ZgotmplZ'), path + ' invalid URL')
  for (const [, link] of html.matchAll(/(?:href|src|action)="([^"]+)"/g)) {
    if (link.startsWith('#')) {
      assert(html.includes('id="' + link.slice(1) + '"'), path + ' missing anchor ' + link)
      continue
    }
    checkLocalLink(new URL(link, page), path)
  }
  return html
}

function records(path, id = 'records') {
  const html = read(path + 'index.html')
  return JSON.parse(html.split(`id="${id}">`)[1].split('</script>')[0])
}

const games = JSON.parse(read('data/games.json'))
const entries = records('database/')
const catalog = new Map(entries.map(game => [game.id, game]))
assert.equal(catalog.size, entries.length)
assert.equal(entries.length, games.length)
assert(games.some(g => g.recipeData) && games.some(g => g.reports.length))
for (const game of games) {
  const row = catalog.get(game.id)
  assert.equal(row.count, game.reports.length, game.id)
  assert.equal(row.recipe, !!game.recipeData, game.id)
  const html = checkPage('games/' + game.id + '/')
  assert.equal(html.includes('id="recipe"'), row.recipe, game.id)
  assert.equal(html.match(/<details class="report">/g)?.length ?? 0, row.count, game.id)
  if (game.steam_appid) assert.equal(JSON.parse(read('data/steam/' + game.steam_appid + '.json')).id, game.id)
}

const predictions = JSON.parse(read('data/predictions.json'))
const extra = records('database/predictions/')
for (const game of extra) {
  assert(predictions.games[game.app], game.id)
  assert(existsSync('public/data/steam/' + game.app + '.json'), game.id)
  checkPage('games/' + game.id + '/', true)
}
assert.equal(readdirSync('public/games').length, games.length + extra.length)
const warnings = records('database/', 'restrictions')
assert.equal(warnings.length, Object.keys(JSON.parse(read('data/anticheat.json')).games).length)
for (const game of warnings) if (game.id) assert(catalog.has(game.id), game.id)
assert(read('docs/anti-cheat/index.html').includes('database/#anti-cheat'))
for (const url of sitemap) {
  assert(url.startsWith(base.href), url)
  const path = url.slice(base.href.length)
  if (!path.startsWith('games/')) checkPage(path)
}
console.log(`Checked ${sitemap.size} indexed pages, ${extra.length} predictions and ${checked.size} local paths.`)
