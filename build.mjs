import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync, cpSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { base, esc, number, page, statuses } from './lib/ui.mjs'
import { gamePage, predictionPage, record } from './lib/games.mjs'
import { home, database, guides, antiCheat } from './lib/pages.mjs'

process.chdir(dirname(fileURLToPath(import.meta.url)))
const source = resolve(process.argv[2] || '../peat-compatibility')
const read = file => readFileSync(join(source,file),'utf8')
const load = file => JSON.parse(read(file))
const files = path => readdirSync(join(source,path)).filter(f=>f.endsWith('.json')).sort()
const write = (file, data) => {
  const path = join('dist', file)
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path, data)
}
const out = (file, value) => write('data/'+file+'.json', JSON.stringify(value))
const routes = new Set()
const sitemap = []
function add(path,title,description,content,noindex=false) {
  if (routes.has(path) || !/^(?:[a-z0-9][a-z0-9._-]*\/)*$/.test(path)) throw Error('Invalid or duplicate path '+path)
  routes.add(path)
  if (!noindex) sitemap.push(new URL(path,base).href)
  write(path+'index.html',page(path,title,description,content,noindex))
}

const order = Object.keys(statuses)
const recipes = new Map(files('recipes/games').map(f=>{
  const r = load('recipes/games/'+f)
  if (f!==r.id+'.json') throw Error('Recipe ID mismatch in '+f)
  return [r.id,r]
}))
const games = files('db/games').map(f=>{
  const g = load('db/games/'+f)
  if (f!==g.id+'.json' || !order.includes(g.status) || !g.title) throw Error('Bad game record '+f)
  const reportPath='db/reports/'+g.id+'.jsonl'
  const reports = existsSync(join(source,reportPath))
    ? read(reportPath).split(/\r?\n/).filter(Boolean).map(s=>JSON.parse(s)).sort((a,b)=>String(b.date).localeCompare(a.date)) : []
  return {...g, reports, recipeData:recipes.get(g.id)}
}).sort((a,b)=>order.indexOf(a.status)-order.indexOf(b.status)||a.title.localeCompare(b.title,'en'))
const bySteam = new Map()
const byName = new Map()
const key = title => title.toLowerCase().replace(/[™®©]/g,'').trim()
for (const g of games) {
  if (g.steam_appid) {
    const id = String(g.steam_appid)
    if (!/^\d+$/.test(id) || bySteam.has(id)) throw Error('Invalid or duplicate app ID '+id)
    bySteam.set(id,g)
  }
  byName.set(key(g.title),g)
}
const data = load('db/derived/derived.json')
const anti = load('db/anticheat.json')
const curated = games.map(record)
if (!games.length || !data.games || !anti.games) throw Error('Incomplete compatibility data')
if (existsSync('dist')) {
  if (!existsSync('dist/.peat-generated')) throw Error('Refusing to overwrite an unrelated dist folder')
  rmSync('dist',{recursive:true})
}
write('.peat-generated','')
write('.nojekyll','')
cpSync('assets','dist/assets',{recursive:true})
out('games',games)
out('predictions',data)
out('anticheat',anti)
write('data/ODbL.txt',read('db/derived/LICENSE'))
write('data/anticheat.LICENSE.txt',read('db/anticheat.LICENSE'))
write('data/CC0.txt',read('db/LICENSE'))

add('','Peat · Windows games on your Mac','Download Peat for Apple silicon. Play Windows games from Steam, Epic Games and GOG, and check game compatibility before installing.', home(curated))
add('database/','Game compatibility',`Search ${number(games.length)} Mac compatibility records for Windows games, renderer recommendations, recipes and player reports.`,database(curated))
guides(add)
for (const g of games) {
  add('games/'+g.id+'/',g.title+' on Mac',`${g.title} on Apple silicon · ${statuses[g.status][0]}. Check Mac compatibility, the source of the result, graphics options and player reports.`,gamePage(g))
  if (g.steam_appid) out('steam/'+g.steam_appid,g)
}

// A curated Mac record takes precedence over Linux-derived evidence.
const predictions=[]
for (const [id,g] of Object.entries(data.games)) {
  if (!/^\d+$/.test(id)) throw Error('Invalid prediction ID '+id)
  if (bySteam.has(id) || byName.has(key(g.title))) continue
  const slug = 'steam-'+id
  predictions.push({id:slug,title:g.title,app:id,status:g.macPrediction,renderer:g.protonTier,count:g.recentReports})
  add('games/'+slug+'/',g.title+' · Prediction','Linux-based prediction for '+g.title+'. No confirmed Mac test in this record.',predictionPage(id,g,data.generated),true)
  out('steam/'+id,{source:data.source,license:data.license,generated:data.generated,prediction:g})
}
add('database/predictions/','Game predictions','Explore Linux-based estimates for games without a matching Mac compatibility record.',database(predictions,true))
const checks=Object.values(anti.games).map(g=>{
  const match=bySteam.get(String(g.steam_appid)) || byName.get(key(g.title))
  return {id:match?.id,app:g.steam_appid,title:g.title,status:g.macVerdict,renderer:g.anticheats.join(', ')}
})
add('docs/anti-cheat/','Anti-cheat on Mac','Look up multiplayer games and check for anti-cheat restrictions when running under Wine.',antiCheat(checks))
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(url=>'<url><loc>'+esc(url)+'</loc></url>').join('\n')}\n</urlset>`)
write('404.html',page('404.html','Page not found','This page is unavailable.',`<div class="wrap detail"><h1>Page not found</h1><a class="button secondary" href="${base.pathname}database/">Search games</a></div>`,true))
console.log(`Generated ${routes.size} pages at ${base}. ${games.length} Mac records, ${recipes.size} recipes, ${predictions.length} additional predictions and ${checks.length} anti-cheat entries.`)
