const WA='https://wa.me/905364856284',PAGE={"argi": "argimax.html", "ferti": "fertivox.html", "carni": "carnivox.html", "bio": "biosteron.html"},store={get(k){try{return JSON.parse(localStorage.getItem('ht-'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('ht-'+k,JSON.stringify(v))}catch(e){}}};
const P={"argi": {"n": "Argimax-L", "code": "HT-ARG-01", "axis": "Vascular pathway", "price": 2400, "count": 30, "per": 1}, "ferti": {"n": "Fertivox-H", "code": "HT-FER-01", "axis": "Reproductive axis", "price": 4500, "count": 90, "per": 3}, "carni": {"n": "Carnivox", "code": "HT-CAR-01", "axis": "Mitochondrial transport", "price": 1800, "count": 30, "per": 1}, "bio": {"n": "Biosteron-D", "code": "HT-BIO-01", "axis": "Hormone precursor", "price": 3000, "count": 60, "per": 0}};
[["argi","ferti",6900],["argi","carni",4200],["argi","bio",5400]].forEach(([a,b,v],i)=>P["duo"+i]={n:P[a].n+" + "+P[b].n,price:v,img:a});document.querySelectorAll("[data-img]").forEach(i=>i.src=IMG[i.dataset.img]);
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],K=Object.keys(P);
let cur=store.get('cur')||'PKR',cart=(store.get('cart')||[]).filter(l=>P[l.k]&&l.qty>0),view=null,sel=0;const off=n=>n>=5?.15:n>=2?.1:0,lab=n=>n+(n>1?' bottles':' bottle'),state={};
const money=v=>cur=='PKR'?'PKR '+Math.round(v).toLocaleString('en-US'):'US$'+(v/280).toFixed(2);
const price=(k,n)=>Math.round(P[k].price*n*(1-(P[k].img?.1:off(n))));
function draw(){$$('.buy').forEach(b=>{const k=b.dataset.k,s=state[k]??={qty:1},t=price(k,s.qty),p=P[k];
$('[data-out=total]',b).textContent=money(t);$('[data-out=unit]',b).textContent=p.per?money(t/(p.count/p.per*s.qty))+' a day':money(t/s.qty)+' a bottle';$('[data-out=qty]',b).textContent=s.qty;
$$('input',b).forEach(i=>i.checked=+i.value==s.qty)});
$$('[data-price]').forEach(e=>{const[k,n]=e.dataset.price.split(':');e.innerHTML='<s>'+money(P[k].price*n)+'</s> <b>'+money(price(k,+n))+'</b>'});
$$('[data-cur]').forEach(b=>b.classList.toggle('on',b.dataset.cur==cur));$('#badge').textContent=cart.reduce((a,l)=>a+l.qty,0);store.set('cart',cart);store.set('cur',cur);drawCart();document.dispatchEvent(new Event('cartchange'))}
function drawCart(){const empty=view=='empty'||!cart.length;$$('[data-view]').forEach(b=>b.classList.toggle('on',(b.dataset.view=='empty')==empty));
if(empty){$('#lines').innerHTML='<div class="empty"><i></i><h3>Your cart is empty</h3><p>Pick a product and a quantity.</p><a class="cta" href="index.html#select" data-close>Choose a formula</a></div>';return}
let sub=0,full=0;const rows=cart.map((l,i)=>{const t=price(l.k,l.qty);sub+=t;full+=P[l.k].price*l.qty;return `<div class="line"><img src="${IMG[P[l.k].img||l.k]}" alt=""><div><b>${P[l.k].n}</b><small>${P[l.k].img?l.qty+' × bundle':lab(l.qty)}</small><button data-line="${i}" data-d="-1" aria-label="Fewer">−</button> ${l.qty} <button data-line="${i}" data-d="1" aria-label="More">+</button></div><span>${money(t)}</span></div>`}).join('');
$('#lines').innerHTML=rows+`<div class="sum"><span>Bundle saving</span><span>${money(full-sub)}</span></div><div class="sum"><span>Shipping</span><span>Calculated at checkout</span></div><div class="sum"><b>Total</b><b>${money(sub)}</b></div><button class="cta" id="checkout">Checkout</button><p id="note" class="fine"></p>`}
function add(k,n=state[k].qty){const l=cart.find(x=>x.k==k);l?l.qty+=n:cart.push({k,qty:n});view=null;draw();if(!$('#cart').open)$('#cart').showModal()}
let hs=1;function turn(id,i){$$('#'+id+' figure').forEach(f=>f.className='p'+((f.dataset.i-i+4)%4))}
function hero(i){hs=(i+4)%4;turn('hring',hs)}
function ring(i){sel=(i+4)%4;turn('ring',sel);const k=K[sel];$('#pcode').textContent=P[k].code;$('#pname').textContent=P[k].n;$('#paxis').textContent=P[k].axis;$('#inspect').href=PAGE[k]}
['hring','ring'].filter(id=>$('#'+id)).forEach(id=>{let x=null;const el=$('#'+id),go=d=>id=='ring'?ring(sel+d):hero(hs+d);el.addEventListener('pointerdown',e=>x=e.clientX);el.addEventListener('pointerup',e=>{if(x!==null&&Math.abs(e.clientX-x)>40){go(e.clientX<x?1:-1);el.swiped=Date.now()}x=null});el.addEventListener('click',e=>{if(Date.now()-el.swiped<300)e.stopPropagation()},true)});
document.addEventListener('click',e=>{const t=e.target.closest('button,a,figure');if(!t)return;const d=t.dataset;
if(d.cur){cur=d.cur;draw()}if(d.q){const s=state[t.closest('.buy').dataset.k];s.qty=Math.max(1,Math.min(9,s.qty+ +d.q));draw()}if(d.bundle){const[k,n]=d.bundle.split(':');add(k,+n)}if(d.hero)hero(hs+ +d.hero);if(d.tab){const g=t.parentNode,open=t.getAttribute('aria-expanded')!='true';$$('button',g).forEach(b=>b.setAttribute('aria-expanded',b==t&&open));$$('.panel',g).forEach((p,i)=>p.hidden=!(open&&i==d.tab))}if(d.add)add(d.add);
if(d.rot)ring(sel+ +d.rot);if(t.tagName=='FIGURE')t.parentNode.id=='ring'?ring(+d.i):hero(+d.i);if(t.id=='order')add(K[sel]);
if(t.id=='cartBtn'){view=null;drawCart();$('#cart').showModal()}if(t.id=='menuBtn')$('#menu').showModal();
if(d.view){view=d.view;if(view=='full'&&!cart.length)cart.push({k:K[sel],qty:1});draw()}
if(d.line){const l=cart[d.line];l.qty+=+d.d;if(l.qty<1)cart.splice(d.line,1);draw()}
if(t.id=='checkout')location.href='checkout.html';
if('coa'in d){$('#coaLot').textContent=d.coa||'Select a lot, or use the batch ledger.';$('#coa').showModal()}
if(t.closest('#toast'))$('#toast').remove();
if(t.tagName=='A'&&t.closest('dialog'))t.closest('dialog').close()});
document.addEventListener('change',e=>{const b=e.target.closest('.buy');if(b){state[b.dataset.k].qty=+e.target.value;draw()}});
if($('#lot'))$('#lot').onsubmit=e=>{e.preventDefault();const v=$('#lotIn').value.trim().toUpperCase(),k=K.find(k=>v=='SAMPLE-'+k.toUpperCase()+'-2601');$('#lotOut').textContent=k?P[k].n+': sample record found. Certificate of analysis not yet attached.':'No record found for "'+v+'". Check the number on your bottle.'};
let run=0;const root=document.documentElement,btn=$('#play');
function stop(){if(!run)return;run=0;root.style.scrollBehavior='';btn.textContent='▶ Play tour'}
async function tour(){const id=run=Date.now();btn.textContent='❚❚ Pause';root.style.scrollBehavior='auto';$('#toast')?.remove();
const max=()=>root.scrollHeight-innerHeight;if(scrollY>=max()-5)scrollTo(0,0);
const stops=$$('[data-tour]').map(e=>Math.min(max(),e.getBoundingClientRect().top+scrollY-($('header').offsetHeight))).concat(max()).filter(y=>y>scrollY+10);
const wait=ms=>new Promise(r=>setTimeout(r,ms));await wait(900);let n=0;
for(const to of stops){if(run!=id)return;const from=scrollY,dur=Math.max(700,(to-from)/$('#speed').value*1000),t0=performance.now();
await new Promise(res=>{const f=now=>{if(run!=id)return res();const p=Math.min(1,(now-t0)/dur),q=p<.5?2*p*p:1-(-2*p+2)**2/2;scrollTo(0,from+(to-from)*q);p<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
if(n++==0){for(const i of [1,2,3,0]){await wait(1000);if(run!=id)return;ring(i)}}await wait(1500)}stop()}
if(btn)btn.onclick=()=>run?stop():tour();['wheel','touchstart'].forEach(v=>addEventListener(v,stop,{passive:true}));
addEventListener('keydown',e=>{if(e.target.matches('input,textarea')||$('dialog[open]'))return;if(e.key=='h'||e.key=='H')document.body.classList.toggle('hide');if(e.code=='Space'&&btn){e.preventDefault();run?stop():tour()}if(e.key=='Escape')stop()});
addEventListener('scroll',()=>$('#prog')&&($('#prog').style.width=100*scrollY/(root.scrollHeight-innerHeight)+'%'),{passive:true});
addEventListener('beforeprint',()=>$$('details').forEach(d=>d.open=true));
if($('#ring')){ring(0);hero(1)}$$('[data-logo]').forEach(i=>i.src=LOGO);draw();