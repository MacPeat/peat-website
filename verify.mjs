import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { base, root, zip } from './lib/ui.mjs'

const read = f=>readFileSync('dist/'+f,'utf8')
const games=JSON.parse(read('data/games.json'))
const predictions=JSON.parse(read('data/predictions.json'))
const siteMap=new Set(Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), m=>m[1]))
const checked=new Set()
function check(path,noindex=false) {
  const html=read(path+'index.html')
  assert.equal(siteMap.has(new URL(path,base).href), !noindex, path+' sitemap')
  assert.equal(html.includes('noindex,follow'),noindex,path+' indexing')
  assert.equal(html.match(/<h1>/g)?.length,1,path+' heading')
  assert(html.includes('href="'+zip+'"'), path+' download')
  for(const [,url] of html.matchAll(/(?:href|src|action)="([^"]+)"/g)) {
    if(url.startsWith('#')) {
      assert(html.includes('id="'+url.slice(1)+'"'),path+' missing anchor '+url)
    } else if(!url.startsWith('https://')&&!checked.has(url)) {
      assert(url.startsWith(root),path+' outside project '+url)
      const file=url.slice(root.length).split(/[?#]/)[0]
      assert(existsSync('dist/'+file),path+' broken link '+url)
      checked.add(url)
    }
  }
}
function records(path) {
  return JSON.parse(read(path+'index.html').match(/id="records">(.*?)<\/script>/s)[1])
}
const entries=records('database/')
assert.equal(entries.length,games.length)
assert(games.some(g=>g.recipeData) && games.some(g=>g.reports.length))
assert.equal(new Set(entries.map(g=>g.id)).size,entries.length)
for(const g of games) {
  const html=read('games/'+g.id+'/index.html')
  if(g.recipeData) assert(html.includes('id="recipe"'),g.id)
  if(g.reports.length) assert(html.includes('id="reports"'),g.id)
  if(g.steam_appid) assert.equal(JSON.parse(read('data/steam/'+g.steam_appid+'.json')).id,g.id)
}
const extra=records('database/predictions/')
for(const g of extra) {
  assert(predictions.games[g.app])
  assert(existsSync('dist/data/steam/'+g.app+'.json'))
  check('games/'+g.id+'/',true)
}
const checks=records('docs/anti-cheat/')
assert.equal(checks.length,Object.keys(JSON.parse(read('data/anticheat.json')).games).length)
for (const g of checks) if (g.id) assert(existsSync('dist/games/'+g.id+'/index.html'))
assert.equal(readdirSync('dist/games').length,games.length+extra.length)
for(const url of siteMap) {
  assert(url.startsWith(base.href),url)
  check(url.slice(base.href.length))
}
for(const g of entries) assert(siteMap.has(new URL('games/'+g.id+'/',base).href),g.id)
console.log(`Checked ${siteMap.size} indexed pages, ${extra.length} prediction pages, ${checked.size} distinct local links.`)
