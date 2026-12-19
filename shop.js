const $=id=>document.getElementById(id),modal=document.querySelector('dialog'),nav=document.querySelector('nav')
function menu(on){nav.classList.toggle('open',on);$('menu').setAttribute('aria-expanded',on)}
$('menu').onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
modal.onclick=e=>{if(e.target===modal)modal.close()}
function show(html){$('panel').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function load(k){try{return JSON.parse(localStorage.getItem('kg-v2-'+k))||[]}catch{return []}}
const bag=load('bag'),saved=load('saved')
const heart=on=>'<svg viewBox="0 0 24 24"><path fill="'+(on?'currentColor':'none')+'" d="M12 21L3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z"/></svg>'
function sync(){
$('count').textContent=bag.length;$('saved').innerHTML=heart(saved.length)
try{localStorage.setItem('kg-bag',JSON.stringify(bag));localStorage.setItem('kg-saved',JSON.stringify(saved))}catch{}
}
const money=v=>'GH₵ '+v.toFixed(2),price=i=>(i<4?'Est. ':'')+money(items[i][1])
const photo=i=>'<img class="'+(items[i][4]||'')+'" src="images/'+items[i][2]+'" alt="'+items[i][0]+'">'
let category='All',limit=8
const order=[1,4,2,6,3,8,0,5,7,9,10,11,12,13,14,15,16]
function render(){
$('filters').innerHTML=['All','Clothing','Shoes','Heels','Slippers','Sandals','Saved'].map(c=>`<button class="${category===c?'active':''}" onclick="filterShop('${c}')">${c}</button>`).join('')
const list=order.filter(i=>(category==='All'||items[i][3]===category||category==='Saved'&&saved.includes(i))&&(items[i][0]+' '+items[i][3]).toLowerCase().includes($('query').value.trim().toLowerCase()))
$('products').innerHTML=list.slice(0,limit).map(i=>`<article><button class="photo" onclick="detail(${i})">${photo(i)}</button><button class="heart" aria-label="Save ${items[i][0]}" aria-pressed="${saved.includes(i)}" onclick="saveItem(${i})">${heart(saved.includes(i))}</button><button class="plus" aria-label="View ${items[i][0]}" onclick="detail(${i})">＋</button><h3><button style="text-align:left" onclick="detail(${i})">${items[i][0]}</button></h3><span class="price">${price(i)}</span></article>`).join('')
$('empty').hidden=!!list.length;$('more').hidden=list.length<=limit;$('more').textContent='Show all '+list.length+' pieces ↓'
}
function saveItem(i){saved.includes(i)?saved.splice(saved.indexOf(i),1):saved.push(i);sync();render()}
function filterShop(c){if(!$('shop')){location.href='shop.html?category='+c;return}category=c;limit=8;$('query').hidden=true;$('query').value='';render();$('shop').scrollIntoView()}
function searchShop(){if(!$('shop')){location.href='shop.html?search=1';return}filterShop('All');$('query').hidden=false;$('query').focus({preventScroll:true})}
if($('query'))$('query').oninput=render;if($('more'))$('more').onclick=()=>{limit=items.length;render()}
const colours=['Burgundy|Black|Emerald','Gold|Burgundy|Navy','Cocoa print|Indigo print|Green print','Violet print|Blue print|Red print','Red|Gold','Pink|Green|Black|Brown','Black|Gold|White','Black|Pink|White','Red|Black|White','Black|White|Blue','Brown|Black|Beige','Black|Brown|White','Black|Red|White','Brown|Black|Tan','Gold|Black|White','Black|Brown|White','Brown|Black|Grey']
function choices(i){
let sizes=i<4?['XS','S','M','L','XL','XXL','Custom fit']:[5,7,8].includes(i)?['S','M','L','XL']:Array.from({length:i===10?8:i===9?5:7},(_,n)=>'EU '+(i===10?38:i===9?37:36)+n)
const field=(name,list)=>`<label>${name}<select required id="${name+i}"><option value="">Choose</option>${list.map(v=>'<option>'+v+'</option>').join('')}</select></label>`
return '<div class="choices">'+field('Colour',colours[i].split('|'))+field('Size',sizes)+'</div>'
}
function choose(...ids){
show('<form id="options">'+ids.map(i=>`<div class="detail ${ids.length>1?'mini':''}">${photo(i)}</div><h3>${items[i][0]}</h3>${price(i)}${choices(i)}`).join('')+'<p>Photos show sample colours. We’ll confirm your preferred colour, size and price before payment.</p><button class="cta">Add to bag · '+sum(ids)+'</button></form>')
$('options').onsubmit=e=>{e.preventDefault();bag.push(...ids.map(i=>[i,$('Colour'+i).value,$('Size'+i).value].join('|')));sync();bagView()}
}
function detail(i){choose(i)}
function change(k,n){const key=bag[k];if(n>0)bag.push(key);else bag.splice(k,1);sync();bagView()}
let notes=''
function bagView(){
const keys=[...new Set(bag)],qty=k=>bag.filter(j=>j===k).length
if(!keys.length)return show('<h2>Your bag is empty</h2><a class="cta" href="shop.html">Browse collection</a>')
const lines=keys.map(k=>{const [id,c,s]=k.split('|'),i=+id;return {i,n:qty(k),j:bag.indexOf(k),label:items[i][0]+' · '+c+' · '+s}})
const total=sum(bag.map(k=>+k.split('|')[0]))
show(`<h2>Shopping bag</h2>${lines.map(({i,n,j,label})=>`<div class="line">${photo(i)}<div>${label}<br><small>${price(i)}</small></div><button aria-label="Decrease" onclick="change(${j},-1)">−</button>${n}<button aria-label="Increase" onclick="change(${j},1)">+</button></div>`).join('')}<h3>Estimated subtotal　${total}</h3><p>Free delivery in Kumasi. We’ll confirm availability, prices and delivery before payment.</p><label>Delivery area and notes<input id="notes" maxlength="280" placeholder="e.g. Adum, Kumasi"></label><a id="wa" class="cta" target="_blank" rel="noopener">Request order via WhatsApp ↗</a><p><a class="under" id="email">Send by email</a>　<button class="under" onclick="modal.close()">Keep shopping</button></p>`)
$('notes').value=notes
function update(){notes=$('notes').value
const msg=encodeURIComponent(['Hello Khamille’s Glamour, please confirm my order:',...lines.map(l=>l.n+' × '+l.label+' ('+price(l.i)+' each)'), 'Estimated subtotal '+total,notes].join('\n'))
$('wa').href='https://wa.me/233537191617?text='+msg;$('email').href='mailto:benedictaibrahim94@gmail.com?subject=Order%20request&body='+msg}
$('notes').oninput=update;update()
}

let look=0
function book(n){
look=(n+4)%4
$('gallery').innerHTML=(`<small>Lookbook　0${look+1} / 04</small><h2>${items[look][0]}</h2><div class="detail" id="art">${photo(look)}</div><div class="row"><button aria-label="Previous look" onclick="book(look-1)">←</button><button class="cta" onclick="styleLook()">Style this look</button><button aria-label="Next look" onclick="book(look+1)">→</button></div>`)
const art=$('art')
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
art.onpointermove=e=>{let r=art.getBoundingClientRect();art.style.transform='perspective(800px) rotateY('+((e.clientX-r.left)/r.width*18-9)+'deg) rotateX('+(7-(e.clientY-r.top)/r.height*14)+'deg)'}
art.onpointerleave=()=>art.style.transform=''
}
}
function styleLook(){location.href='style.html?look='+look}
if($('dress')){
items.forEach((a,i)=>$(i<4?'dress':'shoe').add(new Option(a[0]+' · '+price(i),i)))
function pair(){
const ids=[+$('dress').value,+$('shoe').value]
$('pair').innerHTML=ids.map(i=>'<div><div class="frame"><div class="fit">'+photo(i).replace('class="','class="fit ')+'</div></div></div>').join('')
$('total').textContent='Estimated total　'+sum(ids)
$('both').onclick=()=>choose(...ids)
}
$('dress').onchange=$('shoe').onchange=pair

const id=new URLSearchParams(location.search).get('look')
if(['0','1','2','3'].includes(id))$('dress').value=id
pair()}
sync()
if($('gallery'))book(0)
if($('shop')){
let params=new URLSearchParams(location.search)
if(params.has('search'))searchShop()
else if(params.get('category')==='Saved')filterShop('Saved')
else render()
}

function sum(arr){return money(arr.reduce((s,i)=>s+items[i][1],0))}
