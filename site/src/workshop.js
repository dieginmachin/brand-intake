/* Email Studio stages + workshop ticket: 25 seats (all shown as available, never fake "taken" ones),
   a live countdown to the next close date (every 14 days from FIRST_CLOSE), a closed state when it passes. */
(function(){
  var FIRST_CLOSE='%%WORKSHOP_CLOSE%%', EVERY=14, SEATS=25, TZ='America/Monterrey';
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
