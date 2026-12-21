import { esc, json, root, dbRepo, statuses, number, engines, report, icon, link, pill } from './ui.mjs'

const date = iso => iso ? new Date(iso.slice(0,10)+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}) : '—'
const renderer = g => g.nativeVulkan ? 'Vulkan' : engines[g.renderer || g.recipeData?.gameRenderer || g.recipeData?.renderer] || ''
const steam = id => `https://store.steampowered.com/app/${Number(id)}/`
export function record(g) {
  return {id:g.id,title:g.title,app:g.steam_appid,status:g.status,renderer:renderer(g),
    date:g.lastVerified,count:g.reports.length,recipe:!!g.recipeData,mac:!!g.nativeMac?.available}
}

export function browser(records, type) {
  const games = type === 'games'
  const anti = type === 'anti'
  const label = anti?'anti-cheat records':games?'Mac records':'ProtonDB predictions'
  const options = (values) => values.map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('')
  const statusOptions = games?Object.entries(statuses).map(([k,[v]])=>[k,v])
    :anti?[['blocked','Blocked'],['warning','Warning']]:[['likely','Likely'],['maybe','Maybe'],['unlikely','Unlikely']]
  return `<section class="browser" data-type="${type}" data-base="${root}">
  <form class="filters" role="search">
    <label class="search">${icon('search')}<input type="search" name="q" aria-label="Search games" placeholder="Search by game or Steam ID" autocomplete="off"></label>
    <select name="status" aria-label="Filter by status"><option value="">All statuses</option>${options(statusOptions)}</select>
    ${games?`<select name="renderer" aria-label="Filter by renderer"><option value="">All renderers</option>${options([...new Set(records.map(r=>r.renderer).filter(Boolean))].sort().map(v=>[v,v]))}</select>
    <label class="only"><input type="checkbox" name="recipe" value="1">Has recipe</label>`:''}
  </form>
  <div class="summary"><span role="status" aria-live="polite">${number(records.length)} ${label}</span>
    <button class="clear" hidden>Clear filters</button>
    <select class="sort" aria-label="Sort games" name="sort">
      ${games?'<option value="">Status first</option><option value="reports">Most reports</option><option value="recent">Recently tested</option>':''}
      <option value="title">Title A–Z</option><option value="reverse">Title Z–A</option>
    </select>
  </div>
  <div class="results" tabindex="-1"><table class="game-list ${type}"><thead><tr>
    <th>Game</th><th>${games?'Status':anti?'Mac warning':'Prediction'}</th>
    <th>${games?'Renderer':anti?'Anti-cheat':'Proton tier'}</th>
    ${games?'<th>Last tested</th>':''}${anti?'':'<th>Reports</th>'}<th aria-label="Open"></th>
  </tr></thead><tbody></tbody></table>
  <div class="empty" hidden><h3>No matching games</h3><p>Try a shorter title or clear the filters.</p>
  ${games?link(root+'database/predictions/','Check predictions'):link(root+'database/','Check the Mac records')}</div></div>
  <div class="pager"></div>
  <noscript><p>Turn on JavaScript to filter games, or <a href="${root}docs/data/">browse the source data</a>.</p>
    ${games?`<ul class="fallback">${records.map(g=>`<li><a href="${root}games/${g.id}/">${esc(g.title)}</a> · ${statuses[g.status][0]}${g.renderer?' · '+esc(g.renderer):''}</li>`).join('')}</ul>`:''}
  </noscript>
  <script type="application/json" id="records">${json(records)}</script></section>`
}

function facts(entries) {
  return `<dl class="facts">${entries.filter(([,v])=>v).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`
}
const section = (title, body, id='')=>`<section class="chapter"${id?` id="${id}"`:''}><h2>${esc(title)}</h2>${body}</section>`
function reportList(reports) {
  return reports.map(r=>{
    const project = r.repository || 'gauthierpiarrette/highball-db'
    const valid = /^[\w.-]+\/[\w.-]+$/.test(project) && Number.isSafeInteger(Number(r.issue)) && r.issue
    const details = [r.chip,r.macos&&'macOS '+r.macos,engines[r.renderer]||r.renderer].filter(Boolean).join(' · ')
    return `<article class="report"><div class="line"><strong>${esc(details || 'Player report')}</strong>${r.rating?`<span>${esc(r.rating)}/5</span>`:''}</div>
    ${r.notes?`<p>${esc(r.notes)}</p>`:''}
    <small>${date(r.date)} ${r.engine?' · '+esc(r.engine):''}
    ${valid?` · <a href="https://github.com/${project}/issues/${Number(r.issue)}">${esc(project.split('/')[1])} #${Number(r.issue)} ↗</a>`:''}</small></article>`
  }).join('')
}
function recipe(r) {
  const tweaks=(r.steps||[]).filter(s=>s.type==='environment').map(s=>s.name+'='+s.value)
  const items = [['Wine engine',r.engine],['Renderer',engines[r.gameRenderer || r.renderer]],['Requires',r.requires?.join(', ')],['Environment variables',tweaks.join(' · ')]]
  return section('Game recipe',`<p>${r.optIn?'This recipe is optional. ':''}Open <strong>Settings → Recipes</strong> in Peat to review the setup for this game.</p>
    ${facts(items)}${link(dbRepo+'/blob/main/recipes/games/'+r.id+'.json','View recipe on GitHub')}`,'recipe')
}
export function gamePage(g) {
  const verified = g.verified
  const support = g.requiresLauncher
  const tests = Object.entries(g.rendererResults || {})
  const issues = g.knownIssues || []
  const status = statuses[g.status]
  return `<div class="wrap detail">
    <a class="back" data-back href="${root}database/">← Game compatibility</a>
    <h1>${esc(g.title)}</h1>
    <div class="verdict">${pill(g.status)}<span>${status[1]}</span></div>
    <div class="detail-grid"><article class="prose">
      ${g.nativeMac?.available?`<p class="note"><strong>Native Mac version available</strong> · ${esc(g.nativeMac.where)}. The results here cover the Windows version.</p>`:''}
      ${g.notes?`<h2>Compatibility notes</h2><p>${esc(g.notes)}</p>`:''}
      ${g.startNotice?`<p>${esc(g.startNotice)}</p>`:''}
      ${support?`<p><strong>${esc(support.name)}</strong> ${esc(support.note)}</p>`:''}
      ${g.anticheat?.names?.length?`<p class="note"><strong>${esc(g.anticheat.names.join(', '))}</strong> · ${esc(g.anticheat.note)} <a href="${root}docs/anti-cheat/">About anti-cheat</a></p>`:''}
      ${g.recipeData?recipe(g.recipeData):''}
      ${g.launchArgs?.length?section('Launch arguments',`<code>${esc(g.launchArgs.join(' '))}</code>`):''}
      ${verified?section('Test setup',facts([['Mac',verified.chip],['macOS',verified.macos],['Engine',verified.engine],['Performance',verified.fps],['Method',verified.how],['Result',verified.result]])):''}
      ${tests.length?section('Renderer results',tests.map(([name,t])=>`<p><strong>${esc(engines[name]||name)} · ${esc(t.verdict)}</strong><br>${esc(t.detail)}</p>`).join('')):''}
      ${issues.length?section('Known issues',issues.map(t=>`<details><summary>${esc(t.symptom)}</summary>${t.cause?`<p>${esc(t.cause)}</p>`:''}${t.fix?`<p><strong>What to try</strong><br>${esc(t.fix)}</p>`:''}</details>`).join('')):''}
      ${section('Evidence',`<p>${esc(g.provenance)}</p>${link(dbRepo+'/blob/main/db/games/'+g.id+'.json','Source record')}`)}
      ${g.reports.length?section(`Player reports (${g.reports.length})`,reportList(g.reports),'reports'):''}
    </article>
    <aside><div class="panel"><h2>At a glance</h2>
      ${facts([['Renderer',renderer(g) || (g.status.startsWith('blocked')?'Blocked':'No recommendation')],['Last tested',g.lastVerified?date(g.lastVerified):'No date recorded'],['Steam ID',g.steam_appid]])}
      ${g.recipeData?link('#recipe','Game recipe'):''}
      ${g.reports.length?link('#reports',`${g.reports.length} player report${g.reports.length===1?'':'s'}`):''}
      ${g.steam_appid?link(steam(g.steam_appid),'Steam store'):''}
      <a class="button secondary" href="${report}">Share your result ${icon('external')}</a>
    </div><p class="fine">Results may come from earlier versions of Highball, Wine or macOS. Check the test setup before downloading.</p></aside></div>
  </div>`
}

export function predictionPage(id,g,generated) {
  return `<div class="wrap detail"><a class="back" data-back href="${root}database/predictions/">← Predictions</a>
  <h1>${esc(g.title)}</h1><article class="prose">
  <p class="note"><strong>Prediction only.</strong> This estimate uses reports for Proton on Linux. We have no corresponding Mac test in this record.</p>
  ${facts([['Predicted compatibility',g.macPrediction],['Proton tier',g.protonTier],['Recent Linux reports',String(g.recentReports)],['Anti-cheat',g.anticheat?.join(', ')],['Snapshot',generated]])}
  <p>Source · <a href="https://www.protondb.com/app/${id}">ProtonDB</a> via Highball, <a href="${root}docs/data/">ODbL 1.0</a></p>
  <div class="actions">${link(steam(id),'Steam store')}${link(report,'Share a Mac result')}</div></article></div>`
}
