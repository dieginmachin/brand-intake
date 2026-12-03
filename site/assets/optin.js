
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
/* legal footer: links (and #privacy / #terms / #disclaimer in the URL) open their section */
(function(){
function open(id){var d=document.getElementById(id);if(!d)return;d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelectorAll('.legal [data-open]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a.dataset.open)})});
var h=location.hash.slice(1);if(/^(privacy|terms|disclaimer)$/.test(h))setTimeout(function(){open(h)},400);
var y=document.getElementById('lgYear');if(y)y.textContent=new Date().getFullYear();
})();
window.RUN={mails:["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/emails/we-01-bienvenida.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/emails/we-02-producto.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/emails/we-03-bundle.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/emails/we-04-resenas.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/emails/nav-01-navidad.jpg"],photos:[["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s1-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s1-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s1-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s1-4.jpg"], ["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s5-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s5-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s5-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s5-4.jpg"], ["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s9-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s9-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s9-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s9-4.jpg"], ["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s12-1.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s12-2.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s12-3.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/photos/s12-4.jpg"]],ads:["https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/ads/ad-01.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/ads/ad-02.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/ads/ad-03.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/ads/ad-04.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/ads/ad-05.jpg", "https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@41655fc/site/img/showcase/ads/ad-06.jpg"]};
var NEXT='https://www.halloftemplates.com/brand-intake-repo';
// entrance: words land one by one
setTimeout(function(){$$('#hh .wd').forEach(function(w,i){w.style.transitionDelay=(i*.08)+'s'});$('#stage').classList.add('on')},60);
// the haul fans out when it comes into view
(function(){var f=$('#fan');function chk(){if(f.getBoundingClientRect().top<innerHeight*.85){f.classList.add('on');removeEventListener('scroll',chk)}}addEventListener('scroll',chk,{passive:true});setTimeout(chk,300);if(!('IntersectionObserver' in window)){f.classList.add('on');return}new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){f.classList.add('on');o.disconnect()}})},{threshold:.25}).observe(f)})();
// the 7 stages only the workshop installs light up in turn
(function(){var t=$$('#nine .s9:not(.free)'),i=0;setInterval(function(){t.forEach(function(x,j){x.classList.toggle('lit',j===i)});i=(i+1)%t.length},900)})();
// next close date: every 14 days from the first close
(function(){var b=Date.parse('2026-12-09T05:59:59Z'),p=14*864e5,n=Date.now(),c=n<=b?b:b+Math.ceil((n-b)/p)*p;var d=new Date(c).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'America/Monterrey'});$$('.fechaCierre').forEach(function(e){e.textContent=d})})();
$('#tzgo').addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'});setTimeout(function(){$('#fn').focus({preventScroll:true})},600)});
if(/claude\.ai/.test($('#tzws').href)){$('#tzws').target='_blank';$('#tzws').rel='noopener'}
var CAPS=[['Step 1 · Brand','It reads the site. <em>You sign the Brand Card.</em>'],['Step 2 · Photo shoot','A reference from Pinterest, <em>the real pack in Pomelli.</em>'],['Step 3 · Emails','5 emails, <em>built on those photos.</em>'],['Step 4 · Ads','10 static ads <em>from the same shoot.</em>'],['Step 5 · Figma','A file you can <em>present tomorrow.</em>']];
var played=false,skip=false;
function cap(i,name){var c=$('#cap');if(i<0){c.innerHTML='<small>Hi'+(name?', '+name.replace(/[<&>"]/g,''):'')+'</small><b>Here\'s what you just got. <em>One website in.</em></b>';return}
if(i>4)return;c.innerHTML='<small>'+CAPS[i][0]+'</small><b>'+CAPS[i][1]+'</b>';$$('#dots i').forEach(function(d,j){d.classList.toggle('on',j<=i)})}
// Sign-up: the contact goes to ClickFunnels (CfSdk.contact.submit) while the run plays, then the visitor moves on to the next step.
var busy=false;
function sdkReady(ms){return new Promise(function(res){var t0=Date.now();(function f(){if(window.CfSdk&&CfSdk.contact)return res(true);if(Date.now()-t0>ms)return res(false);setTimeout(f,120)})()})}
function sendContact(email,name){
if(!document.querySelector('meta[name="cf-page-token"]'))return Promise.resolve({preview:true});
return sdkReady(8000).then(function(ok){if(!ok)return {ok:false,message:'The sign-up form did not load. Refresh the page and try again.'};
return CfSdk.contact.submit({email:email,first_name:name})})}
function oerr(msg){var o=$('#oerr');o.textContent=msg||'';o.hidden=!msg}
window.addEventListener('submit',function(e){
if(e.target.id!=='optin')return;var f=e.target;
e.preventDefault();e.stopImmediatePropagation(); // we send the contact ourselves, below
if(busy)return;
if(!f.checkValidity()){f.reportValidity();return}
busy=true;oerr('');$('#go').disabled=true;
var name=$('#fn').value.trim(),email=$('#em').value.trim();keep('bi-name',name);
var req=sendContact(email,name);
var r=$('#go').getBoundingClientRect();
play(r.left+r.width/2,r.top+r.height/2,name).then(function(){return req}).then(function(res){
var a=$('#endgo');res=res||{};
if(res.ok===false||res.status==='failed'){ // close the loader and say what went wrong
var ld=$('#ld');ld.classList.remove('show');document.body.style.overflow='';busy=false;$('#go').disabled=false;
var fe=res.fields&&(res.fields.email||res.fields['first-name']);
oerr(fe||res.message||'Something went wrong. Please try again.');return}
var next=NEXT;
if(res.next_url){try{var u=new URL(res.next_url,location.href);if(u.origin!==location.origin||u.pathname!==location.pathname)next=u.href}catch(_){}}
a.href=next;
if(/claude\.ai/.test(next)){a.target='_blank';a.rel='noopener'}
$('#end').classList.add('on');var sk=$('#skip');if(sk)sk.remove();
if(res.status==='succeeded'&&next.indexOf('%%')<0)setTimeout(function(){location.assign(next)},4500);
});
},true);
async function play(x,y,name){
var ld=$('#ld');ld.style.setProperty('--cx',x+'px');ld.style.setProperty('--cy',y+'px');ld.classList.add('show');document.body.style.overflow='hidden';
$('#skip').onclick=function(){skip=true};
if(name)$('#endh').innerHTML='You\'re in, '+name.replace(/[<&>"]/g,'')+'.<br><em>Check your inbox.</em>';
cap(-1,name);await wait(skip?0:900);
await runStory($('#ld .rn'),{skip:function(){return skip},onStep:function(i){cap(i)},prompt:'Run Brand Intake on yourbrand.com'});
}
