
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
/* legal footer: links (and #privacy / #terms / #disclaimer in the URL) open their section */
(function(){
function open(id){var d=document.getElementById(id);if(!d)return;d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelectorAll('.legal [data-open]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a.dataset.open)})});
var h=location.hash.slice(1);if(/^(privacy|terms|disclaimer)$/.test(h))setTimeout(function(){open(h)},400);
var y=document.getElementById('lgYear');if(y)y.textContent=new Date().getFullYear();
})();
reveals();setTimeout(function(){$$('.uhead .rv').forEach(function(e){e.classList.add('shown')})},60);
var SALES='https://www.halloftemplates.com/brand-intake-repo',THANKS='https://www.halloftemplates.com/brand-intake-welcome',PLAN='full',LINES={};
function toOffer(){var o=$('#offer');o.classList.add('shown');scrollTo({top:o.getBoundingClientRect().top+scrollY-80,behavior:'smooth'})}
$('#toOffer').addEventListener('click',toOffer);$('#dockGo').addEventListener('click',toOffer);
// timeline line fills as you scroll, moves light up, the offer rail follows
(function(){var tl=$('#tl'),fill=$('#fill'),mv=$$('.mv',tl),ri=$$('#riel i'),WK=[0,2,4,6,8,10,12];
function f(){var r=tl.getBoundingClientRect(),mid=innerHeight*.6,h=Math.max(0,Math.min(r.height-16,mid-r.top));fill.style.height=h+'px';
var lit=-1;mv.forEach(function(m,i){var on=m.getBoundingClientRect().top<mid;m.classList.toggle('lit',on);if(on)lit=i});
var w=lit<0?-1:WK[lit];ri.forEach(function(x,i){x.classList.toggle('on',i<=w)});$('#rielN').innerHTML='<b>Week '+Math.max(0,w)+'</b> of 12'}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()})();
// dock: shows once you scroll past the hero, hides while the offer is on screen
(function(){var d=$('#dock'),o=$('#offer'),seen=false;new IntersectionObserver(function(es){seen=es[0].isIntersecting;t()}).observe(o);
function t(){d.classList.toggle('on',scrollY>600&&!seen)}addEventListener('scroll',t,{passive:true});t()})();
// hero: the week runs, statuses move through the stages
(function(){var S=['','Intake','Precedent picked','Build in Figma','Bouncer: ADMIT','Preflight: Ready','You approved ✓'],D=['Monday','Tuesday','Wednesday','Thursday','Friday'];
var st=$$('#queue .st'),days=$$('.wk-days div'),di=0;
function day(){var n=D[di%5];$('#wkClock').textContent=n;days.forEach(function(x){var k=+x.dataset.d;x.classList.toggle('on',k===0&&n==='Monday'||k===1&&n!=='Monday'&&n!=='Friday'||k===2&&n==='Friday')})}
day();if(RM)return;
scene($('#week'),async function(alive){await wait(1100);if(!alive())return;st.forEach(function(x){var s=+x.dataset.s;s=s>=6?1:s+1;x.dataset.s=s;x.textContent=S[s]});di++;day()})})();
// bento: install, the first email assembles while the clock runs
(function(){var rows=$$('#iMail i'),clk=$('#iClk'),stp=$('#iStamp');function set(m){clk.firstChild.nodeValue=(m<10?'0':'')+m}
if(RM){rows.forEach(function(r){r.classList.add('in')});stp.classList.add('in');set(60);return}
scene($('#bxInstall'),async function(alive){rows.forEach(function(r){r.classList.remove('in')});stp.classList.remove('in');
for(var m=0;m<=60;m+=2){if(!alive())return;set(m);var k=Math.floor((m-30)/3.4);rows.forEach(function(r,i){if(i<=k)r.classList.add('in')});await wait(90)}
stp.classList.add('in');await wait(2600)})})();
// bento: 12 weeks, two calls
(function(){var c=$('#cal');for(var i=0;i<12;i++){var d=document.createElement('div');d.textContent='W'+(i+1);if(i===2||i===6)d.className='call';c.appendChild(d)}
var ds=$$('div',c);if(RM){ds.forEach(function(d){d.classList.add('on')});return}
scene($('#bxCalls'),async function(alive){ds.forEach(function(d){d.classList.remove('on')});await wait(400);
for(var i=0;i<12;i++){if(!alive())return;ds[i].classList.add('on');await wait(i===2||i===6?1300:320)}await wait(1800)})})();
// bento: six moves tick
(function(){var li=$$('#mvs li');if(RM){li.forEach(function(l){l.classList.add('on')});return}
scene($('#bxMoves'),async function(alive){li.forEach(function(l){l.classList.remove('on')});await wait(300);for(var i=0;i<li.length;i++){if(!alive())return;li[i].classList.add('on');await wait(520)}await wait(1800)})})();
// bento: nine stages sweep
(function(){var t=$$('#nine9 div'),i=0;if(RM)return;scene($('#bxStudio'),async function(alive){t.forEach(function(x,j){x.classList.toggle('on',j===i)});i=(i+1)%t.length;await wait(800)})})();
// bento: a DM and its answer
(function(){var b=$$('#chat .bub'),ty=$('#chat .typing');if(RM){b.forEach(function(x){x.classList.add('in')});return}
scene($('#bxDm'),async function(alive){b.forEach(function(x){x.classList.remove('in')});ty.classList.remove('in');ty.style.display='';await wait(500);if(!alive())return;
b[0].classList.add('in');await wait(900);ty.classList.add('in');await wait(1500);ty.classList.remove('in');ty.style.display='none';b[1].classList.add('in');await wait(2600)})})();
// bento: new skills land
(function(){var t=$$('#toasts .toast'),n=0;function lay(){t.forEach(function(x,i){var k=(i-n+t.length)%t.length;x.style.transform='translateY('+(k*58)+'px) scale('+(1-k*.04)+')';x.style.opacity=k===t.length-1&&!RM?0:1;x.style.zIndex=10-k})}
lay();if(RM)return;scene($('#bxNew'),async function(alive){await wait(1800);if(!alive())return;n=(n+t.length-1)%t.length;lay()})})();
// before the install: the checklist ticks
once($('#need'),function(){$$('#need li').forEach(function(l,i){setTimeout(function(){l.classList.add('in')},RM?0:i*220)})},.3);
// install: the dial runs the hour, rows light up
(function(){var rows=$$('#mins .mrow'),fg=$('#dialFg'),n=$('#dialN'),C=502.65;function set(m){fg.style.strokeDashoffset=C*(1-m/60);n.textContent=m;rows.forEach(function(r){r.classList.toggle('on',m>=+r.dataset.m)})}
if(RM){set(60);return}set(0);
scene($('#mins'),async function(alive){for(var m=0;m<=60;m++){if(!alive())return;set(m);await wait(m%5?70:150)}await wait(2600);set(0);await wait(400)})})();
// week 12: the box opens and counts the weeks
once($('#gift'),function(g){$('#box').classList.add('open');g.classList.add('open');var k=0,t=setInterval(function(){k++;$('#wkN').textContent=k;if(k>=12)clearInterval(t)},RM?0:90)},.35);
// one-click offer
function setLine(){var l=LINES[PLAN]||LINES.full;if(l)$('#yes').value=l}
$$('.plan').forEach(function(b){b.addEventListener('click',function(){PLAN=b.dataset.plan;$$('.plan').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});
$('#yes').textContent=PLAN==='plan'?'Yes, add the 12 weeks (4 × $625)':'Yes, add the 12 weeks to my order';$('#dock b').textContent=PLAN==='plan'?'4 × $625':'$1,197';setLine()})});
var hasSdk=!!document.querySelector('meta[name="cf-page-token"]');
if(!hasSdk){$('#yes').addEventListener('click',function(){var t=$('#otoErr');t.hidden=false;t.textContent='Preview only: the one-click offer runs on the live page.'});$('#no').addEventListener('click',function(){if(THANKS.indexOf('%%')<0)window.open(THANKS,'_blank')})}
document.addEventListener('DOMContentLoaded',function(){if(!window.CfSdk)return;
CfSdk.products().then(function(r){var p=(r.products||[])[0],v=p&&p.variants.find(function(x){return x.prices.length});if(!v)return;
v.prices.forEach(function(pr){var plan=pr.payment_type==='payment_plan'||/625/.test(String(pr.amount));LINES[plan?'plan':'full']=v.id+'|'+pr.id});
if(!LINES.plan)$$('.plan')[1].style.display='none';setLine()});
CfSdk.checkout.onOtoOutcome(function(o){if(o.status==='unavailable'){location.assign(SALES);return}var t=$('#otoErr');t.hidden=false;t.textContent=(o.message||'The charge did not go through.')+' Your workshop seat is still saved.'});
});
