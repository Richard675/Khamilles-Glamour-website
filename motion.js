(()=>{
const one=s=>document.querySelector(s),root=document.documentElement,hero=one('.hero')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=false,active=false,timer,observer,frame
try{paused=localStorage.getItem('kg-still')==='1'}catch{}
const make=(tag,id,parent=document.body)=>{let node=document.createElement(tag);node.id=id;parent.append(node);return node}
const btn=make('button','motion',one('.bar')),halo=make('div','halo')
let amber
if(hero){
 amber=new Image();amber.className='amber';amber.alt='';amber.src='images/amber.png';hero.firstElementChild.after(amber)
}
function depth(){
 if(!active||!hero||frame)return
 frame=requestAnimationFrame(()=>{frame=0;if(active)hero.style.setProperty('--depth',Math.min(scrollY*.13,85)+'px')})
}
addEventListener('scroll',depth,{passive:true})
function watch(){
 if(!observer||!active)return
 document.querySelectorAll('article:not(.revealed),.split:not(.revealed)').forEach((el,i)=>{
 if(el.getBoundingClientRect().top<innerHeight-24)return
 el.style.setProperty('--lag',(i%4)*.065+'s')
 el.classList.add('waiting');observer.observe(el)
 })
}
if('IntersectionObserver' in window)observer=new IntersectionObserver(entries=>{
 for(let e of entries)if(e.isIntersecting){e.target.classList.remove('waiting');e.target.classList.add('revealed');observer.unobserve(e.target)}
},{rootMargin:'0px 0px 25px'})
if(one('#products'))new MutationObserver(watch).observe(one('#products'),{childList:true})
function mode(){
 active=!paused&&!reduced.matches
 root.classList.toggle('still',!active)
 btn.hidden=reduced.matches
 btn.title=active?'Pause motion':'Resume motion';btn.setAttribute('aria-label',btn.title)
 btn.innerHTML='<svg viewBox="0 0 20 20"><path d="'+(active?'M4 3h4v14H4zM12 3h4v14h-4z':'M5 3v14l12-7Z')+'"/></svg>'
 clearInterval(timer)
 if(!active){observer?.disconnect();document.querySelectorAll('.waiting').forEach(el=>el.classList.remove('waiting'));return}
 depth();watch()
 if(hero)timer=setInterval(()=>{
 if(!document.hidden&&hero.getBoundingClientRect().bottom>0&&amber.naturalWidth&&!one('dialog[open]')){
 let gold=hero.classList.toggle('gold')
 hero.firstElementChild.alt=gold?'Golden high-neck gown with pleated sleeves':'High-neck burgundy gown with long sleeves and natural hair in a puff'
 }
 },7500)
}
btn.onclick=()=>{paused=!paused;try{localStorage.setItem('kg-still',paused?'1':'0')}catch{}mode()}
reduced.addEventListener('change',mode)
let last
document.addEventListener('pointermove',e=>{
 if(!active||e.pointerType!=='mouse')return
 halo.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'
 const card=e.target.closest('.photo')
 if(last!==card)last?.classList.remove('tilt')
 last=card
 if(!card)return
 let r=card.getBoundingClientRect()
 card.style.setProperty('--rx',(0.5-(e.clientY-r.top)/r.height)*9+'deg')
 card.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg')
 card.classList.add('tilt')
})
mode()
})()
