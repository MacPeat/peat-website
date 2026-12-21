import { root, repo, dbRepo, version, zip, esc, number, pill, icon, download, link, report, statuses } from './ui.mjs'
import { browser } from './games.mjs'

const library = root+'assets/library.webp'
const checksums = zip+'.sha256'
const releases = repo+'/releases/tag/v'+version
const stats = games => `<div class="totals">${Object.entries(statuses).map(([key,[name]])=>`<a href="${root}database/?status=${key}">${pill(key,name)} <b>${number(games.filter(g=>g.status===key).length)}</b></a>`).join('')}</div>`

export function home(games) {
  // Positions within the library screenshot, in the same order as the six columns in Peat.
  const examples = [['portal-2',2,1],['cyberpunk-2077',2,0],['assetto-corsa',0,0],['red-dead-redemption-2',3,1]]
  const tiles = examples.map(([id,x,y])=>{
    const game = games.find(g=>g.id===id)
    if (!game) return ''
    return `<a class="example" href="${root}games/${id}/"><span class="cover" style="--x:${(56+x*313.5)/1714*100}%;--y:${(310+y*579)/1085*100}%"></span>
      <span><strong>${esc(game.title)}</strong>${pill(game.status)} <small>${esc(game.renderer)}</small></span>${icon('arrow')}</a>`
  }).join('')
  return `<section class="hero"><div class="wrap showcase">
    <div class="intro">
      <h1>Windows games<br><span>on your Mac.</span></h1>
      <p>Bring your Steam, Epic Games and GOG libraries together in one native Mac app. Peat sets up Wine and picks a renderer for each game.</p>
      <div class="actions">${download}<a href="${root}database/" class="button secondary">${icon('search')}Check a game</a></div>
      <div class="requirements"><a href="${releases}">Peat ${version}</a><i></i> Apple silicon <i></i> macOS 27+</div>
    </div>
    <a class="preview" href="${library}" aria-label="Enlarge the Peat library screenshot">
      <img src="${library}" fetchpriority="high" width="2000" height="1514" alt="The Peat Mac app showing a library of twelve games, their launchers and compatibility ratings.">
      <span>${icon('expand')}</span>
    </a>
  </div></section>
  <dialog aria-label="Peat game library"><form method="dialog"><button aria-label="Close preview">${icon('close')}</button></form>
    <img src="${library}" width="2000" height="1514" alt="Peat’s game library and compatibility ratings"></dialog>
  <section class="wrap lookup">
    <div class="line"><div><p class="eyebrow">Game compatibility</p><h2>Will my game run?</h2></div>
    <form class="quick" action="${root}database/" role="search"><label class="search">${icon('search')}<input type="search" name="q" placeholder="Search ${number(games.length)} games" aria-label="Search games" required></label><button aria-label="Search">${icon('arrow')}</button></form></div>
    <div class="examples">${tiles}</div>
    ${link(root+'database/','Browse all games')}
  </section>
  <section class="steps"><div class="wrap"><p class="eyebrow">Getting started</p><h2>From download to play</h2>
    <ol><li><h3>Install Peat</h3><p>Unzip the app, move it to Applications and click <strong>Get started</strong>. Peat downloads Wine and creates your first Windows environment.</p>${link(root+'docs/install/','Installation guide')}</li>
    <li><h3>Bring your library</h3><p>Open <strong>＋ Add Games</strong> to install Steam, connect Epic or GOG, or pick a Windows program. Already use Highball? Import your library.</p>${link(root+'vs/','Moving from Highball')}</li>
    <li><h3>Choose a game</h3><p>Click a cover to review player reports and game settings. Leave the renderer on Automatic or choose a version for just that game.</p>${link(root+'docs/guide/','Read the player guide')}</li></ol></div>
  </section>`
}

export function database(games, predictions = false) {
  return `<div class="wrap listing">
    <h1>Game compatibility</h1>
    <p class="lead">${predictions?'Estimates from ProtonDB reports on Linux. Only a Mac test can confirm a result.':'Find recommended renderers, known issues and player reports for your Mac.'}</p>
    <nav class="tabs" aria-label="Data source">
    <a href="${root}database/" ${!predictions?'aria-current="page"':''}>Mac records</a>
    <a href="${root}database/predictions/" ${predictions?'aria-current="page"':''}>Predictions</a></nav>
    ${predictions?'':stats(games)}
    ${browser(games,predictions?'predictions':'games')}
    <div class="line bottom">${link(root+'docs/data/','Sources and rating guide')}${link(report,'Share a game report')}</div>
    </div>`
}

export function antiCheat(list) {
  return `<div class="wrap listing">
    <p class="eyebrow">Compatibility</p><h1>Anti-cheat on Mac</h1>
    <p class="lead">Some multiplayer games require Windows kernel drivers that Wine cannot load. A warning means the game uses anti-cheat and results can vary by mode or update.</p>
    <p class="sub">These Mac assessments come from Highball using <a href="https://areweanticheatyet.com/">Are We Anti-Cheat Yet?</a> data. Check the game’s Mac record for specifics.</p>
    ${browser(list,'anti')}
    <p class="sub">${link(root+'data/anticheat.LICENSE.txt','MIT notice and attribution')}</p></div>`
}

const pages = [
  ['docs/install/', 'Install Peat', 'Download Peat for Apple silicon and set up your first Windows environment.', `
    <p class="lead">You’ll need a Mac with Apple silicon and macOS 27 or later. Peat is free and open source.</p>
    <div class="actions">${download}${link(releases,`Release notes for ${version}`)}</div>
    <p class="sub">Peat ${version} · ZIP · <a href="${checksums}">SHA-256 checksum</a></p>
    <h2>Set up your Mac</h2>
    <ol><li>Open the downloaded ZIP and drag <strong>Peat</strong> to Applications.</li>
    <li>Launch Peat and select <strong>Get started</strong>. The default CrossOver-based Wine engine uses Rosetta. Follow the installer if Peat asks for it.</li>
    <li>Wait for Peat to create the <strong>Games</strong> environment. Open <strong>＋ Add Games</strong> and choose a launcher or connect your store account.</li></ol>
    <p>Already have games in Highball? <a href="${root}vs/">Import them on first launch</a> or later from the File menu.</p>
    <h2>Ready to play?</h2><p>Check <a href="${root}database/">game compatibility</a> before downloading a large game. Steam can take several minutes to update on its first launch.</p>
    <p>Developers can also <a href="${repo}#get-peat">build Peat Dev in Xcode</a>. It keeps its library separate from the release app.</p>`],
  ['docs/guide/', 'Player guide', 'Add games from Steam, Epic and GOG, manage Windows environments and choose per-game renderers.', `
    <p class="lead">Start with <strong>＋ Add Games</strong>. When more than one Windows environment is available, choose where to install or open the client.</p>
    <h2>Choose a source</h2>
    <h3>Steam</h3><p>Install the Windows client, sign in and download games as usual. Open the client again from <strong>Launchers → Steam</strong>. Steam for Mac appears here too when installed.</p>
    <h3>Epic Games</h3><p><strong>Connect Epic account…</strong> installs games directly through Legendary. You can also install <strong>Epic Games Launcher</strong>. If a game installation fails with DP-07, use the direct connection.</p>
    <h3>GOG and standalone games</h3><p>Use <strong>Connect GOG account…</strong> to install games without Galaxy. For a Windows installer, press <kbd>⌘O</kbd>, pick an environment, then choose an .exe, .msi or .bat file.</p>
    <h2>Environments and engines</h2><p>Each environment has a Windows drive, its own launcher sign-ins and a Wine engine. Start with CrossOver, or try Sikarugir or MetalSharp. Duplicate an environment before experimenting with a new engine. Changing Wine affects all its games.</p>
    <h2>Graphics for one game</h2><p>Open a game and choose <strong>Game settings → Renderer</strong>. Automatic follows the game’s recommendation. For example, <a href="${root}games/portal-2/">Portal 2</a> can use DXVK while another title uses D3DMetal. Use <strong>Choose version…</strong> to pin a build. Manage downloads in <strong>Settings → Engines</strong>.</p>
    <h2>Recipes</h2><p>Recipes can install components, set launch options and recommend a renderer. Review built-in and local recipes in <strong>Settings → Recipes</strong>. Use <strong>File → Import Recipe…</strong> to review a JSON file before applying it.</p>${link(repo+'/blob/main/docs/recipe.md','Recipe documentation')}`],
  ['vs/', 'Moving from Highball', 'Compare Peat with Highball and choose whether to copy or link existing Windows environments.', `
    <p class="lead">Peat is a fork of <a href="https://gethighball.com/">Highball</a> for Apple silicon Macs running macOS 27 or later.</p>
    <h2>What changes in Peat?</h2>
    <p>Peat starts with CrossOver-based Wine. The engine and shared renderers have separate version selectors. You can keep a Wine build that works and switch renderers for just one game.</p>
    <p>Each installed copy appears separately in the library. You’ll see its environment under the cover. The launcher button on a game opens the client in that environment.</p>
    <h2>Import your library</h2>
    <p>Quit Highball and its Windows programs. Choose <strong>File → Import Highball Library…</strong> in Peat and review the environments. The import includes Windows launchers and their saved sign-ins.</p>
    <h3>APFS copy</h3><p>Choose this for an independent library. When cloning is available, the copies initially share storage. Changes and uninstalls stay separate.</p>
    <h3>Live link</h3><p>Both apps use the same files. Updates, settings changes and uninstalls in either app affect both. Keep only one app active in a shared environment at a time.</p>
    <p>Connect Epic and GOG separately in Peat for direct store support.</p>${link(releases,'See the release notes')}`],
  ['docs/troubleshooting/', 'Troubleshooting', 'Check compatibility, launcher problems and graphics settings, then collect a useful report.', `
    <h2>Before trying a different Wine build</h2><p>Look up the game in <a href="${root}database/">Compatibility</a>. Check known issues, the renderer and any recipe. A Windows kernel anti-cheat requirement can prevent a game from starting regardless of graphics settings.</p>
    <h2>Black window or missing graphics</h2><p>Open <strong>Game settings → Renderer</strong>, return to Automatic and try the recommendation on the game page. Change one setting at a time. If you pinned a renderer, check its download in <strong>Settings → Engines</strong>.</p>
    <h2>Wrong launcher or missing game</h2><p>Check the environment under the game’s cover. Use <strong>Launchers</strong> and pick the environment where the client is installed. If the Epic client closes after an update, reopen it from this menu.</p>
    <h2>Get help</h2><p>Open <strong>Settings → Troubleshooting</strong> for logs. Choose <strong>Peat → Report a Problem…</strong> to review a report. Remove personal information before posting.</p>
    ${link(repo+'/issues/new?template=bug.yml','Report a problem')}`],
  ['docs/data/', 'Compatibility data', 'Understand game ratings and download the data used on the Peat website.', `
    <p class="lead">Peat uses open game records, recipes and player reports from <a href="${dbRepo}">peat-compatibility</a>. Many records and tests originated in Highball.</p>
    <h2>How to read a result</h2>
    ${Object.entries(statuses).map(([k,[name,text]])=>`<p>${pill(k,name)} ${text}</p>`).join('')}
    <p>Ratings describe the evidence available. A community entry may document a failure. A verified run applies to the recorded hardware, game version and settings.</p>
    <h2>Download the data</h2>
    <ul><li><a href="${root}data/games.json">Curated games</a> and <a href="${dbRepo}/tree/main/recipes">recipes</a> · CC0 1.0</li>
    <li><a href="${root}data/steam/620.json">Steam ID example</a> · Replace 620 in the address with the game’s numeric Steam ID.</li>
    <li><a href="${root}data/predictions.json">Predictions</a> · Highball estimates based on <a href="https://github.com/bdefore/protondb-data">ProtonDB community exports</a>, <a href="${root}data/ODbL.txt">ODbL 1.0</a>. These reflect Linux reports and cannot confirm a Mac result.</li>
    <li><a href="${root}data/anticheat.json">Anti-cheat records</a> · Mac interpretations from Highball using Are We Anti-Cheat Yet? data, <a href="${root}data/anticheat.LICENSE.txt">MIT license</a>.</li></ul>
    ${link(report,'Contribute a Mac result')}`],
  ['docs/credits/', 'Credits and licenses', 'The projects and contributors behind Peat, its website and the game compatibility database.', `
    <p class="lead">Peat is based on <a href="https://github.com/gauthierpiarrette/highball">Highball</a> by Gauthier Piarrette and its contributors. Its website follows the <a href="https://github.com/gauthierpiarrette/highball-website">Highball website</a> model.</p>
    <h2>Software</h2><p>Thanks to Wine, CodeWeavers, Gcenx, Sikarugir, MetalSharp, DXMT, DXVK and the people testing and documenting games. Apple’s D3DMetal requires acceptance of its Game Porting Toolkit license.</p>
    <p>Peat and this website’s code are available under GPL-3.0. See the <a href="${repo}/blob/main/LICENSE">app license</a>, <a href="${repo}/blob/main/Vendor/README.md">third-party notices</a> and <a href="https://github.com/MacPeat/peat-website">website source</a>.</p>
    <h2>Data and artwork</h2><p>Curated compatibility records are CC0. ProtonDB predictions carry ODbL 1.0 terms. Anti-cheat data includes the Are We Anti-Cheat Yet? MIT notice. See <a href="${root}docs/data/">data sources and licenses</a>.</p>
    <p>The icon and library screenshot come from Peat. Game artwork, product names and trademarks belong to their respective owners.</p>`]
]
export function guides(add) {
  for (const [path,title,description,content] of pages) {
    add(path,title,description,`<div class="wrap reading"><article class="prose"><p class="eyebrow">Peat for Mac</p><h1>${title}</h1>${content}</article>
      <aside class="guide-links"><strong>Explore</strong>${pages.map(([url,label])=>`<a href="${root}${url}"${url===path?' aria-current="page"':''}>${label}</a>`).join('')}<a href="${root}docs/anti-cheat/">Anti-cheat</a></aside></div>`)
  }
}
