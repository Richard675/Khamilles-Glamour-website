const socials={WhatsApp:'https://wa.me/233537191617',Instagram:'',Facebook:'',TikTok:'',YouTube:'',X:'',Pinterest:'',Snapchat:''}
const marks={
WhatsApp:'<path d="M5 19l-2 3 5-1a10 10 0 1 0-3-2Z"/><path d="M8 6q-4 3 2 9t8 1l-4-2-1 1-4-4 1-1Z" fill="currentColor"/>',
Instagram:'<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="5"/><circle cx="18" cy="6" r="1"/>',
Facebook:'<path fill="currentColor" d="M10 22V13H7V9h3V6q0-5 7-4v4q-4-1-4 2v1h4l-1 4h-3v9Z"/>',
TikTok:'<path stroke-width="3.5" d="M20 8q-6 0-6-6v14a5 5 0 1 1-5-5"/>',
YouTube:'<rect x="1" y="5" width="22" height="14" rx="4"/><path fill="currentColor" d="M10 9v6l5-3Z"/>',
X:'<path d="M3 3h5l13 18h-5ZM3 21l7.5-9M14 9l6-6"/>',
Pinterest:'<circle cx="12" cy="12" r="10"/><path stroke-width="2" d="M9 21l3-12m-1 4c6 7 10-8 1-7-5 0-7 6-4 8"/>',
Snapchat:'<path d="M12 2Q5 2 6 11L2 10Q1 12 6 14Q5 17 1 18L6 20Q9 19 12 22Q15 19 18 20L23 18Q19 17 18 14Q23 12 22 10L18 11Q19 2 12 2Z"/>'}
for(const [name,url] of Object.entries(socials)){
let icon='<svg viewBox="0 0 24 24" aria-hidden="true">'+marks[name]+'</svg>'
let tag=document.createElement(url?'a':'span')
if(url)tag.href=url
tag.title=url?name:name+' · Coming soon';tag.setAttribute('aria-label',tag.title);tag.innerHTML=icon
$('social').append(tag)
if(name==='WhatsApp')$('chat').innerHTML=icon
}
