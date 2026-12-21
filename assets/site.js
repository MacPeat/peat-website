'use strict'
const $ = selector => document.querySelector(selector)
const toggle = $('.nav-toggle')
function closeMenu() {
  toggle.setAttribute('aria-expanded','false')
  $('#nav').classList.remove('open')
}
toggle.addEventListener('click',()=>{
  const open = $('#nav').classList.toggle('open')
  toggle.setAttribute('aria-expanded',String(open))
})
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && $('#nav').classList.contains('open')) {
    closeMenu()
    toggle.focus()
  }
})
document.addEventListener('click',e=>{ if (!e.target.closest('header')) closeMenu() })

const preview = $('dialog')
if (preview?.showModal) {
  $('.preview').addEventListener('click',e=>{
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    preview.showModal()
  })
  preview.addEventListener('click',e=>{if(e.target===preview) preview.close()})
}
if ($('[data-back]') && document.referrer) {
  const prior = new URL(document.referrer)
  const back = $('[data-back]')
  if (prior.origin===location.origin && prior.pathname===back.pathname) back.href=prior.href
}

const panel=$('.browser')
if (panel) setupBrowser(panel)

const restrictions=$('#anti-cheat')
if (restrictions) {
  restrictions.addEventListener('toggle',()=>{
    if (restrictions.open && !restrictions.dataset.ready) {
      setupBrowser(restrictions.querySelector('.browser'))
      restrictions.dataset.ready='true'
    }
  })
}

function showDetails() {
  const target = document.getElementById(location.hash.slice(1))
  if (target instanceof HTMLDetailsElement) {
    target.open = true
    target.scrollIntoView({block:'start'})
  }
}
$('a[href="#recipe"]')?.addEventListener('click',()=> { $('#recipe').open = true })
window.addEventListener('hashchange',showDetails)
showDetails()

function setupBrowser(panel) {
  const $ = selector => panel.querySelector(selector)
  const {type,base}=panel.dataset
  const games=type==='games'
  const anti=type==='anti'
  const list=JSON.parse($('script[type="application/json"]').textContent)
  const fields=$('.filters').elements
  const sort=$('.sort')
  const labels={
    'verified-local':'Verified','reported-upstream':'Upstream',community:'Community',
    'blocked-anticheat':'Blocked','blocked-publisher':'Publisher block',blocked:'Blocked',
    warning:'Warning',likely:'Likely',maybe:'Maybe',unlikely:'Unlikely'
  }
  const params=new URLSearchParams(location.search)
  const keyFor=name=>anti?'ac_'+name:name
  const pageSize=25
  let page=Math.max(1,parseInt(params.get(keyFor('page')),10)||1)
  const normal=s=>s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f'’®™]/g,'').replace(/[^\p{L}\d]+/gu,' ').trim()
  const aliases={'age-of-empires-iv-anniversary-edition':'aoe4 aoeiv age of empires 4','counter-strike-2':'cs2','grand-theft-auto-v':'gta5 gta v','red-dead-redemption-2':'rdr2'}
  const collator=new Intl.Collator('en',{sensitivity:'base',numeric:true})
  const byTitle=(a,b)=>collator.compare(a.title,b.title)
  const defaultSort=games?'':'title'
  for(const entry of list) {
    entry.search=normal([entry.title, entry.app, aliases[entry.id],anti?entry.renderer:''].join(' '))
  }
  if(!games) list.sort(byTitle)
  for(const field of [...fields,sort]) {
    const value=params.get(keyFor(field.name))
    if(!value) continue
    if(field.type==='checkbox') field.checked=value==='1'
    else if(field.tagName!=='SELECT'||[...field.options].some(o=>o.value===value)) field.value=value
  }
  function el(tag,text,cls) {
    const node=document.createElement(tag)
    if (text!==undefined) node.textContent=text
    if (cls) node.className=cls
    return node
  }
  function row(g) {
    const tr=el('tr')
    const name=el('td')
    const anchor=el('a',g.title)
    anchor.href=g.id?base+'games/'+g.id+'/':g.app?'https://store.steampowered.com/app/'+Number(g.app)+'/':'https://github.com/MacPeat/peat-compatibility/blob/main/db/anticheat.json'
    name.append(anchor)
    if(g.recipe || g.mac) name.append(el('small',[g.recipe&&'Recipe',g.mac&&'Mac version'].filter(Boolean).join(' · ')))
    const status=el('td')
    status.append(el('span',labels[g.status]||g.status,'pill '+g.status))
    const renderer=el('td',g.renderer||'—','renderer')
    tr.append(name,status,renderer)
    if (games) tr.append(el('td',g.date||'—','date'))
    if (!anti) tr.append(el('td',g.count||'—','count'))
    const chevron=el('td',g.id?'›':'↗','chevron')
    chevron.setAttribute('aria-hidden','true')
    tr.append(chevron)
    return tr
  }
  function pager(total) {
    const nav=$('.pager')
    nav.replaceChildren()
    if(total<2) return
    function button(label,index,disabled) {
      const b=el('button',label)
      b.disabled=disabled
      b.addEventListener('click',()=>{
        page=index
        render()
        const target=$('.results')
        target.focus({preventScroll:true})
        target.scrollIntoView({block:'start'})
      })
      return b
    }
    nav.append(button('← Previous',page-1,page===1),el('span',`Page ${page} of ${total}`),button('Next →',page+1,page===total))
  }
  function render() {
    const query=fields.q.value.trim()
    const terms=normal(query).split(' ').filter(Boolean)
    const status=fields.status.value
    const engine=fields.renderer?.value
    const filtered=list.filter(g=>
      (!status||g.status===status)&&(!engine||g.renderer===engine)&&
      (!fields.recipe?.checked||g.recipe)&&terms.every(word=>g.search.includes(word)))
    switch(sort.value) {
      case 'title':filtered.sort(byTitle);break
      case 'reverse':filtered.sort((a,b)=>byTitle(b,a));break
      case 'recent':filtered.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||byTitle(a,b));break
      case 'reports':filtered.sort((a,b)=>b.count-a.count||byTitle(a,b));break
      default:
        if (query) {
          const key=normal(query)
          const rank=g=>String(g.app)===key||normal(g.title)===key ? 0 : g.search.startsWith(key)?1:2
          filtered.sort((a,b)=>rank(a)-rank(b))
        }
    }
    const total=Math.ceil(filtered.length/pageSize)
    page=Math.min(page,total||1)
    const start=(page-1)*pageSize
    const group=filtered.slice(start,start+pageSize)
    $('tbody').replaceChildren(...group.map(row))
    $('.game-list').hidden=!group.length
    $('.empty').hidden=!!group.length
    $('.summary span').textContent=filtered.length.toLocaleString('en-US')+(filtered.length===1?' game':' games')
    $('.clear').hidden=!(query||status||engine||fields.recipe?.checked||sort.value!==defaultSort)
    pager(total)
    const url=new URL(location.href)
    const values={q:query,status,renderer:engine,recipe:fields.recipe?.checked?'1':'',
      sort:sort.value!==defaultSort?sort.value:'',page:page>1?page:''}
    for (const [k,v] of Object.entries(values)) {
      if(v) url.searchParams.set(keyFor(k),v)
      else url.searchParams.delete(keyFor(k))
    }
    if(anti) url.hash='anti-cheat'
    if(url.href!==location.href) history.replaceState(null,'',url)
    if(anti) return
    for(const a of document.querySelectorAll('.tabs a,.empty a')) {
      a.search=query?'?'+new URLSearchParams({q:query}):''
    }
  }
  function resetPage() { page=1;render() }
  $('.clear').addEventListener('click',()=>{
    $('.filters').reset()
    sort.value=defaultSort
    resetPage()
    fields.q.focus()
  })
  $('.filters').addEventListener('submit',e=>{e.preventDefault();resetPage()})
  $('.filters').addEventListener('input',resetPage)
  sort.addEventListener('change',resetPage)
  window.addEventListener('pageshow',e=>{if(e.persisted)render()})
  render()
}
