export const base = new URL(process.env.SITE_URL || 'https://macpeat.github.io/peat-website/')
export const root = base.pathname
export const repo = 'https://github.com/MacPeat/Peat'
export const dbRepo = 'https://github.com/MacPeat/peat-compatibility'
export const report = dbRepo + '/issues/new?template=report.yml'
export const version = process.env.PEAT_VERSION || '0.1.0'
if (!/^\d+\.\d+\.\d+$/.test(version) || !root.endsWith('/')) throw Error('Check PEAT_VERSION and SITE_URL')
export const zip = `${repo}/releases/download/v${version}/Peat-${version}.zip`
export const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c])
export const json = data => JSON.stringify(data).replaceAll('<', '\\u003c')
export const number = n => n.toLocaleString('en-US')
export const engines = {dxmt:'DXMT', dxvk:'DXVK', d3dmetal:'D3DMetal', wined3d:'WineD3D', vkd3d:'vkd3d-proton', mullion:'Mullion', winemetalgl:'WineMetalGL'}
export const statuses = {
  'verified-local': ['Verified','A test on Apple silicon is documented in the source record.'],
  'reported-upstream': ['Upstream','A renderer project reported support or a fix for this game.'],
  community: ['Community','Evidence comes from player reports. Check the notes for results on hardware like yours.'],
  'blocked-anticheat': ['Blocked','This game requires anti-cheat software that prevents it from running through Wine.'],
  'blocked-publisher': ['Publisher block','The publisher restricts this game on macOS.']
}
const paths = {
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  external:'<path d="M6 18 18 6M6 6h12v12"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  menu:'<path d="M3 7h18M3 17h18"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  expand:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  apple:'<path fill="currentColor" stroke="none" d="M17.1 12.7c0-2 1.1-3.5 2.8-4.5-1.1-1.5-2.8-2.4-4.4-2.4-1.8-.2-3.2 1.1-4.2 1.1S8.7 5.8 7 5.9C3.9 6 1.7 9 1.7 12.5c0 2.2.9 4.8 2.1 6.7 1.3 2 2.4 3.6 4.1 3.5 1.4 0 2.3-1 4-1s2.7 1 4.1 1c1.7 0 2.8-1.5 4-3.3.8-1.2 1.2-2.4 1.3-2.6-2.6-1-4.2-2.5-4.2-4.1ZM15.5 3.8C16.4 2.7 16.9 1.3 16.8 0c-1.2.1-2.8.8-3.7 1.9-.8.9-1.6 2.4-1.4 3.7 1.4.1 2.9-.7 3.8-1.8Z"/>',
  git:'<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.18c-3.2.69-3.87-1.36-3.87-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05a4.49 4.49 0 0 1 1.19 3.09c0 4.42-2.7 5.4-5.26 5.69.42.35.78 1.06.78 2.14v3.18c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .8Z"/>'
}
export const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${paths[key]}</svg>`
export const download = `<a class="button primary" href="${zip}">${icon('apple')}Download for Mac</a>`
export const pill = (key, text) => `<span class="pill ${esc(key)}">${esc(text || statuses[key][0])}</span>`
export const link = (url, name) => `<a class="more" href="${url}">${esc(name)} ${icon(url.startsWith('http')?'external':'arrow')}</a>`
const brand = `<a class="brand" href="${root}"><img width="44" height="44" src="${root}assets/peat.png" alt="">Peat</a>`
const nav = [['database/','Compatibility'],['docs/install/','Install'],['docs/guide/','Guide'],['docs/anti-cheat/','Anti-cheat']]
export function page(path, title, description, main, noindex = false) {
  const fullTitle = esc(path ? title + ' · Peat' : title)
  const canonical = new URL(path,base)
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title><meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0e0e11"><link rel="icon" href="${root}assets/peat.png">
<link rel="canonical" href="${canonical}">${noindex?'<meta name="robots" content="noindex,follow">':''}
<meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${new URL('assets/library.webp',base)}"><meta property="og:url" content="${canonical}">
<link rel="stylesheet" href="${root}assets/site.css"><script defer src="${root}assets/site.js"></script>
</head><body class="${path?'inside':'home'}">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">${brand}
<nav id="nav" aria-label="Main">${nav.map(([url,label])=>`<a href="${root}${url}"${url===path?' aria-current="page"':''}>${label}</a>`).join('')}</nav>
<div class="tools"><a class="git" aria-label="Peat on GitHub" href="${repo}">${icon('git')}<span>GitHub</span>${icon('external')}</a>
${path?`<a href="${zip}" class="button primary small">${icon('download')}Download</a>`:''}
<button class="nav-toggle" aria-controls="nav" aria-expanded="false" aria-label="Menu">${icon('menu')}${icon('close')}</button></div></div></header>
<main id="main">${main}</main>
<footer><div class="wrap">
<div class="foot-top"><div>${brand}<p>Free and open source.<br>Built on <a href="https://github.com/gauthierpiarrette/highball">Highball</a> and Wine.</p></div>
<div><strong>Peat for Mac</strong><a href="${root}docs/install/">Installation</a><a href="${root}docs/guide/">Player guide</a><a href="${root}vs/">Moving from Highball</a><a href="${repo}/releases">Release notes</a></div>
<div><strong>Compatibility</strong><a href="${root}database/">Game database</a><a href="${root}docs/anti-cheat/">Anti-cheat</a><a href="${report}">Report a game</a><a href="${root}docs/data/">Open data</a></div>
<div><strong>Project</strong><a href="${repo}">GitHub</a><a href="${root}docs/troubleshooting/">Troubleshooting</a><a href="${repo}/issues/new?template=bug.yml">Report a problem</a><a href="${root}docs/credits/">Credits &amp; licenses</a></div></div>
</div></footer></body></html>`
}
