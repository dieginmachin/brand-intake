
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
(function(){var n=keep('bi-name'),s=keep('bi-seat');if(n)$('#nm').textContent=', '+n;if(s){$('#sn').textContent=s;$('#tkb').textContent='Seat '+s+' is yours'}
if(RM)return;var c=$('#conf'),cols=['#c9f135','#7b61ff','#0d99ff','#e8447a','#ffd400','#14ae5c'];for(var i=0;i<70;i++){var p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.background=cols[i%cols.length];p.style.animationDuration=(2.4+Math.random()*2)+'s';p.style.animationDelay=(Math.random()*.8)+'s';c.appendChild(p)}setTimeout(function(){c.remove()},5500)})();
