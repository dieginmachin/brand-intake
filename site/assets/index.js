
/* Brand Intake · shared helpers: $ / $$, wait, scenes that run only while visible, reveals, skeleton emails from module codes. */
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function store(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function keep(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function once(el,fn,th){if(!el)return;new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){fn(e.target);o.unobserve(e.target)}})},{threshold:th||.25}).observe(el)}
function scene(el,fn){if(!el||RM)return;var tok=null;new IntersectionObserver(function(es){if(es[0].isIntersecting){if(tok)return;var me=tok={};(async function(){while(tok===me){await fn(function(){return tok===me})}})()}else tok=null},{threshold:.12}).observe(el)}
function reveals(){$$('.rv').forEach(function(el){once(el,function(e){e.classList.add('shown')},.15)})}
/* module code -> skeleton row class */
var SKMAP=[[/PROMO|BAR/,'of'],[/HEADER|LOGO|NAV/,'h'],[/HERO.*(TYPE|TITLE$)|^TITLE/,'ht'],[/HERO|IMG|GIF|PHOTO|BANNER/,'hp'],[/GRID|3UP|CATEGORY|TILES/,'g2'],[/PRODUCT|CARD|BUNDLE/,'pc'],[/REVIEW|UGC|QUOTE|TESTIMON/,'rw'],[/OFFER|CODE|COUNT|SALE|DISCOUNT/,'of'],[/CTA|BUTTON/,'ct'],[/LETTER|SIGN|STORY/,'lt'],[/ICON|USP|SPEC|STEP|HOW|TIP|FAQ|BENEFIT/,'ic'],[/FOOT|SOCIAL/,'ft'],[/./,'tx']];
var SKCOL=[['#ff9f6b','#e8447a'],['#7fd3ff','#0d7fe0'],['#c9f135','#14ae5c'],['#b6a6ff','#5a3fe0'],['#ffd27a','#ff6b3d'],['#9fe7d2','#0f8f7a'],['#f5e6a3','#c98a12'],['#ffc2d6','#b8326b']];
function skel(layout,i){var d=document.createElement('div');d.className='sk';var c=SKCOL[(i||0)%SKCOL.length];d.style.setProperty('--c1',c[0]);d.style.setProperty('--c2',c[1]);
String(layout).split(/\s*[›|]\s*/).slice(0,9).forEach(function(m){m=m.toUpperCase();for(var j=0;j<SKMAP.length;j++){if(SKMAP[j][0].test(m)){var b=document.createElement('b');b.className=SKMAP[j][1];d.appendChild(b);break}}});
if(!/FOOT/i.test(layout)){var f=document.createElement('b');f.className='ft';d.appendChild(f)}return d}
/* run: plays the Brand Intake run inside a .rn window.
runStory(el,{loop,solo:<scene index>,skip:fn,onStep:fn(i),prompt}) -> Promise (resolves after one pass when loop is false).
Images come from window.RUN = {mails:[5], photos:[groups of takes], ads:[...]} */
(function(){
var R={},tpl=document.getElementById('runtpl');
if(tpl)$$('.rn-slot').forEach(function(sl){sl.replaceWith(tpl.content.cloneNode(true))});
function groups(){return (R.photos||[]).filter(function(a){return a&&a.length})}
function fill(el){
R=window.RUN||{mails:[],photos:[],ads:[]};
var G=groups(),M=R.mails||[],A=R.ads||[],P=[].concat.apply([],G);
$$('.sc-mails img',el).forEach(function(im,i){im.src=M[i%M.length]||''});
$$('.sc-ads img',el).forEach(function(im,i){im.src=A[i%A.length]||''});
$$('.fg-slide img',el).forEach(function(im,i){im.src=M[[0,1,4][i]]||M[0]||''});
$$('.fg-row img',el).forEach(function(im,i){im.src=M[i]||''});
$$('.fg-grid img',el).forEach(function(im,i){im.src=i<5?(P[i*3]||''):(A[i-4]||'')});
var d=$('.fg-dos img',el);if(d)d.src=M[1]||'';
el._G=G;el._gi=0;
}
async function shoot(el,W,ok){
var rt=el.closest('.rn'),G=rt._G||[];if(!G.length)return;var g=G[rt._gi++%G.length],ims=$$('.takes img',el);
ims.forEach(function(im){im.classList.remove('in')});
var rf=$('[data-ref]',el);rf.dataset.v=(+rf.dataset.v||0)%3+1;await W(450);
for(var i=0;i<ims.length&&ok();i++){ims[i].src=g[i%g.length];ims[i].classList.add('in');await W(300)}
await W(900);
}
var SC=[
async function(el,W,ok){var bc=$('.bc',el);bc.removeAttribute('data-k');await W(250);for(var k=1;k<=4&&ok();k++){bc.dataset.k=k;await W(k===4?1100:650)}},
async function(el,W,ok){await shoot(el,W,ok);if(ok())await shoot(el,W,ok)},
async function(el,W,ok){var f=$$('.sc-mails figure',el);f.forEach(function(x){x.classList.remove('in')});await W(150);for(var i=0;i<f.length&&ok();i++){f[i].classList.add('in');await W(220)}await W(2600)},
async function(el,W,ok){var s=el;s.classList.remove('deal');await W(250);s.classList.add('deal');await W(2600)},
async function(el,W,ok){var ps=$$('.fg-p',el),tabs=$$('.fg-pages span',el),cur=$('.fg-cur',el),solo=el.closest('.rn').classList.contains('solo');
for(var i=0;i<4&&ok();i++){ps.forEach(function(p,j){p.classList.toggle('on',j===i)});tabs.forEach(function(t,j){t.classList.toggle('on',j===i)});
cur.style.left=(solo?[30,62,40,70]:[24,60,38,66])[i]+'%';cur.style.top=[40,30,60,45][i]+'%';await W(1050)}}
];
window.runStory=async function(el,o){
o=o||{};if(!el._filled){fill(el);el._filled=1}
var tok=el._tok={},ok=function(){return el._tok===tok&&!(o.stop&&o.stop())},
W=function(ms){return (o.skip&&o.skip())?wait(0):wait(ms)};
var scs=$$('.rn-sc',el),lis=$$('.rn-side li',el),st=$('[data-st]',el),pb=$('[data-pb]',el),chat=$('[data-chat]',el);
function show(i){scs.forEach(function(s,j){s.classList.toggle('on',j===i)})}
if(o.solo!=null){el.classList.add('solo');do{show(o.solo);await SC[o.solo](scs[o.solo],W,ok);await W(400)}while(o.loop&&ok());return}
do{
show(-1);lis.forEach(function(l){l.className=''});pb.style.width='0';st.textContent='ready';
chat.classList.remove('up','gone');var ty=$('[data-type]',el),rp=$('[data-reply]',el);ty.textContent='';rp.classList.remove('in');
var p=o.prompt||'Run Brand Intake on yourbrand.com';await W(400);
for(var c=0;c<p.length&&ok();c++){ty.textContent+=p[c];await W(34)}
await W(350);rp.classList.add('in');await W(1100);chat.classList.add('up');await W(500);chat.classList.add('gone');
for(var i=0;i<SC.length&&ok();i++){
lis.forEach(function(l,j){l.className=j<i?'done':j===i?'now':''});st.textContent=['learning the brand','shooting in Pomelli','designing 5 emails','making 10 ads','building the Figma file'][i];
pb.style.width=(i*20+10)+'%';if(o.onStep)o.onStep(i);show(i);await SC[i](scs[i],W,ok);
}
if(!ok())return;
lis.forEach(function(l){l.className='done'});pb.style.width='100%';st.textContent='ready to pitch';if(o.onStep)o.onStep(5);
await W(1400);
}while(o.loop&&ok());
};
// any [data-run-auto] window plays while visible; [data-run-solo="n"] plays one scene
window.runAuto=function(){$$('[data-run-auto],[data-run-solo]').forEach(function(box){var el=$('.rn',box)||box;
var solo=box.dataset.runSolo;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!el._on){el._on=1;runStory(el,{loop:true,solo:solo!=null&&solo!==''?+solo:null})}}else{el._on=0;el._tok=null}})},{threshold:.2}).observe(box)})};
if(RM)window.runStory=async function(el){if(!el._filled){fill(el);el._filled=1}$$('.rn-sc',el)[4].classList.add('on');$$('.rn-side li',el).forEach(function(l){l.className='done'});$('[data-chat]',el).classList.add('gone')};
})();
/* Email Studio stages + workshop ticket: 25 seats (all shown as available, never fake "taken" ones),
a live countdown to the next close date (every 14 days from FIRST_CLOSE), a closed state when it passes. */
(function(){
var FIRST_CLOSE='2026-12-09T05:59:59Z', EVERY=14, SEATS=25, TZ='America/Monterrey';
function next(){var b=Date.parse(FIRST_CLOSE),p=EVERY*864e5,n=Date.now();return n<=b?b:b+Math.ceil((n-b)/p)*p}
var CLOSE=next();
var day=new Date(CLOSE).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:TZ});
$$('.fechaCierre').forEach(function(e){e.textContent=day});
// stages: light Brand Intake's two, fill the meter, sweep while visible
var stg=$('#stg');
if(stg){var bar=$('#stgBar');new IntersectionObserver(function(es){var v=es[0].isIntersecting;stg.classList.toggle('play',v&&!RM);if(v&&bar)bar.style.width=(2/9*100)+'%';
$$('.st9.on,.st9.half',stg).forEach(function(s,i){setTimeout(function(){s.classList.toggle('lit',v)},300+i*350)})},{threshold:.3}).observe(stg)}
// countdown
var urg=$('#urg2'),prev={};
function pad(n){return String(n).padStart(2,'0')}
function put(k,v){$$('[data-cd="'+k+'"]').forEach(function(el){el.textContent=v;el.classList.remove('tic2');void el.offsetWidth;el.classList.add('tic2')});prev[k]=v}
var dockCd=$('#dockCd');
function tick(){var ms=CLOSE-Date.now();
if(ms<=0){if(urg)urg.classList.add('closed');$('#seatTip')&&($('#seatTip').textContent='This one is closed. The next opens in two weeks.');if(dockCd)dockCd.textContent='';return false}
var d=Math.floor(ms/864e5),h=pad(Math.floor(ms/36e5)%24),m=pad(Math.floor(ms/6e4)%60),s=pad(Math.floor(ms/1e3)%60);
if(prev.d!==String(d))put('d',String(d));if(prev.h!==h)put('h',h);if(prev.m!==m)put('m',m);put('s',s);
if(dockCd)dockCd.textContent=d+'d '+h+'h';return true}
if(tick()){var t=setInterval(function(){if(!tick())clearInterval(t)},1000)}
// seats
var box=$('#seats'),tip=$('#seatTip'),cta=$('#tkCta'),pick=0;
if(box){
for(var i=1;i<=SEATS;i++){var b=document.createElement('button');b.type='button';b.className='seat';b.dataset.n=i;b.style.animationDelay=(i*.03)+'s';b.setAttribute('aria-label','Seat '+i+', available');box.appendChild(b)}
var seats=$$('.seat',box);
seats.forEach(function(b){
b.addEventListener('mouseenter',function(){if(!pick)tip.textContent='Seat '+b.dataset.n+' · available'});
b.addEventListener('mouseleave',function(){if(!pick)tip.textContent='Pick a seat.'});
b.addEventListener('click',function(){pick=+b.dataset.n;seats.forEach(function(x){x.classList.toggle('pick',x===b)});tip.textContent='Seat '+pick+' picked. Finish the checkout.';cta.firstChild.textContent='Pay $100 and save seat '+pick+' ';var cs=$('#coSeat');if(cs)cs.textContent='seat '+pick;keep('bi-seat',pick)})});
if(!RM)scene(box,async function(alive){await wait(4200);if(!alive()||(urg&&urg.classList.contains('closed')))return;seats.forEach(function(b,j){setTimeout(function(){if(b.classList.contains('pick'))return;b.classList.remove('ola');void b.offsetWidth;b.classList.add('ola')},j*45)})});
}
// checkout: put the workshop seat in the ClickFunnels cart, show errors in the form
var co=$('#co');
if(co){
var hasSdk=!!document.querySelector('meta[name="cf-page-token"]');co.classList.toggle('has-sdk',hasSdk);
if(!hasSdk)co.addEventListener('submit',function(e){e.preventDefault();var t=$('#coErr');t.hidden=false;t.textContent='Preview only: the live checkout runs on halloftemplates.com.'});
document.addEventListener('DOMContentLoaded',function(){if(!window.CfSdk)return;
CfSdk.products().then(function(r){var p=(r.products||[])[0],v=p&&p.variants.find(function(x){return x.prices.length}),pr=v&&v.prices[0];
if(pr)CfSdk.checkout.setQuantity(v.id,pr.id,1)});
var showErr=function(st){var t=$('#coErr'),es=((st&&st.errors)||[]).filter(function(x){return x.code!=='no_products'});t.hidden=!es.length;t.textContent=es.map(function(x){return x.message}).join(' ')};
CfSdk.checkout.onStateChange(showErr);CfSdk.checkout.onError(showErr);
});
}
})();
/* legal footer: links (and #privacy / #terms / #disclaimer in the URL) open their section */
(function(){
function open(id){var d=document.getElementById(id);if(!d)return;d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelectorAll('.legal [data-open]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a.dataset.open)})});
var h=location.hash.slice(1);if(/^(privacy|terms|disclaimer)$/.test(h))setTimeout(function(){open(h)},400);
var y=document.getElementById('lgYear');if(y)y.textContent=new Date().getFullYear();
})();
window.RUN={mails:["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/emails/we-01-bienvenida.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/emails/we-02-producto.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/emails/we-03-bundle.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/emails/we-04-resenas.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/emails/nav-01-navidad.jpg"],photos:[["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s1-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s1-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s1-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s1-4.jpg"], ["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s5-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s5-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s5-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s5-4.jpg"], ["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s9-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s9-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s9-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s9-4.jpg"], ["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s12-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s12-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s12-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/photos/s12-4.jpg"]],ads:["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/ads/ad-01.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/ads/ad-02.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/ads/ad-03.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/ads/ad-04.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/ads/ad-05.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@7843aba/site/img/showcase/ads/ad-06.jpg"]};
reveals();runAuto();
setTimeout(function(){$$('.hero .rv').forEach(function(e){e.classList.add('shown')})},40);
var nav=$('#nav'),dock=$('#dock');
addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>40)},{passive:true});
var heroOut=false,wsIn=false;function dk(){dock.classList.toggle('in',heroOut&&!wsIn)}
new IntersectionObserver(function(e){heroOut=!e[0].isIntersecting;dk()}).observe($('#top'));
new IntersectionObserver(function(e){wsIn=e[0].isIntersecting;dk()},{threshold:.15}).observe($('#workshop'));
once($('.ngrid'),function(g){if(RM)return;$$('[data-n]',g).forEach(function(b){var to=+b.dataset.n,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1100);b.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)})});
$$('.ic').forEach(function(c){new IntersectionObserver(function(e){c.classList.toggle('in-view',e[0].isIntersecting)},{threshold:.3}).observe(c)});
function copyInstall(btn){var t=$('#ipr').textContent,done=function(){$$('[data-copy]').forEach(function(x){x.classList.remove('ok')});btn.classList.add('ok');var o=btn.dataset.lbl||(btn.dataset.lbl=btn.innerHTML);btn.textContent='Copied. Now paste it into Claude Code';if(btn.classList.contains('pcopy'))btn.textContent='Copied';setTimeout(function(){btn.classList.remove('ok');btn.innerHTML=o},4000)};
(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(done).catch(function(){var r=document.createRange();r.selectNodeContents($('#ipr'));var sel=getSelection();sel.removeAllRanges();sel.addRange(r);try{document.execCommand('copy');done()}catch(e){}})}
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copyInstall(b)})});
scene($('#ic1'),async function(ok){var c=$('#ccur'),b=$('#cbtn');c.classList.remove('go');b.classList.remove('ok');b.textContent='Copy';await wait(500);c.classList.add('go');await wait(800);if(!ok())return;b.classList.add('ok');b.textContent='Copied';await wait(2400)});
scene($('#ic2'),async function(ok){var q=$('#tq'),l=$$('#term [data-t]'),m='Install Brand Intake for me…';q.textContent='';l.forEach(function(x){x.classList.remove('on')});await wait(400);
for(var j=0;j<m.length&&ok();j++){q.textContent+=m[j];await wait(35)}await wait(400);for(var i=0;i<l.length&&ok();i++){l[i].classList.add('on');await wait(650)}await wait(2600)});
scene($('#ic3'),async function(ok){var b=$('#askbx'),c=$$('#ic3 [data-c]');b.textContent='';c.forEach(function(x){x.classList.remove('on')});await wait(400);
for(var i=0;i<c.length;i++){c[i].classList.add('on');await wait(450)}var p='/brand-run yourbrand.com';for(var j=0;j<p.length&&ok();j++){b.textContent+=p[j];await wait(55)}await wait(2600)});
