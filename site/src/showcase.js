/* Showcase: emails scroll inside their frames, the shoot swaps photos, the ads deck deals, the Figma window walks its pages, the crew lights up in order. Everything runs only while visible. */
(function(){
  var PHOTOS=%%IMGS:showcase/photos%%, ADS=%%IMGS:showcase/ads%%;
  window.SCX={photos:PHOTOS,ads:ADS};
  var ADWHY=["Their About line as a sticker headline","The product description in a black band","Colour bars + the price as a stamp","Their home-page line + a CTA","Checklist offer: build a bundle","Split screen, one word per half","The question from their home page","A real review on top (waiting on the brand)","Seasonal edition + order-by date","Line-up of three packs"];
  // the Figma window reuses the email images (one copy each in the page)
  $$('[data-m]').forEach(function(im){var o=$('#scMails img[data-k="'+im.dataset.m+'"]');if(o)im.src=o.src});
  // 1 · emails: scroll distance from each image's real height
  var mails=$('#scMails');
  if(mails){
    var fit=function(){$$('.scr',mails).forEach(function(s,i){var im=$('img',s);if(!im.naturalHeight)return;var h=im.getBoundingClientRect().height,d=Math.max(0,h-s.clientHeight);
      im.style.setProperty('--dist',(-d)+'px');im.style.setProperty('--dur',Math.max(14,d/90)+'s');im.style.setProperty('--del',(-i*2.3)+'s')})};
    $$('.scr img',mails).forEach(function(im){if(im.complete)fit();else im.addEventListener('load',fit)});
    addEventListener('resize',fit);
    if(!RM)new IntersectionObserver(function(es){mails.classList.toggle('play',es[0].isIntersecting);fit()},{threshold:.1}).observe(mails);
  }
  // 2 · shoot: 8 tiles, one swaps at a time
  var sh=$('#shoot');
  if(sh&&PHOTOS.length){
    var order=PHOTOS.map(function(_,i){return i}),k=0;
    for(var i=0;i<8;i++){var t=document.createElement('div');t.className='ph2';var im=document.createElement('img');im.loading='lazy';im.alt='';im.src=PHOTOS[(i*4)%PHOTOS.length];t.appendChild(im);sh.appendChild(t)}
    var nxt=8;
    scene(sh,async function(alive){await wait(1400);if(!alive())return;var tiles=$$('.ph2',sh),t=tiles[k%tiles.length];k+=3;
      var old=$('img',t),nw=document.createElement('img');nw.alt='';nw.className='out';nw.src=PHOTOS[(nxt++*5)%PHOTOS.length];t.appendChild(nw);
      await wait(40);nw.classList.remove('out');old.classList.add('out');await wait(1000);old.remove()});
  }
  // 3 · ads: a fanned deck, the top card flies off and goes to the back
  var dk=$('#deck2'),why=$('#adwhy');
  if(dk&&ADS.length){
    var cards=ADS.map(function(src,i){var im=document.createElement('img');im.src=src;im.alt='Ad '+(i+1);im.loading='lazy';dk.appendChild(im);return im});
    var top=0;
    function lay(){cards.forEach(function(c,i){var p=(i-top+cards.length)%cards.length;c.style.zIndex=50-p;
      c.style.transform='translateX(-50%) translateX('+(p===0?0:(p%2?1:-1)*Math.min(p,4)*16)+'px) rotate('+(p===0?-2:(p%2?1:-1)*Math.min(p,4)*4)+'deg) scale('+(1-Math.min(p,4)*.05)+')';
      c.style.opacity=p>5?0:1;c.style.filter=p?'saturate(.85)':'none'});why.textContent=String(top+1).padStart(2,'0')+' · '+ADWHY[top%ADWHY.length]}
    lay();
    scene(dk,async function(alive){await wait(2200);if(!alive())return;var c=cards[top];c.style.transform='translateX(-50%) translate(140%,-30px) rotate(24deg)';c.style.opacity=0;await wait(450);top=(top+1)%cards.length;lay()});
  }
  // 4 · Figma window: the cursor walks the pages
  var fw=$('#fwin');
  if(fw){
    var pg=$('#pgrid');if(pg){PHOTOS.slice(0,12).concat(ADS.slice(0,4)).forEach(function(s){var im=document.createElement('img');im.src=s;im.alt='';im.loading='lazy';pg.appendChild(im)})}
    var links=$$('.fw-pages a',fw),pages=$$('.fp',fw),cur=$('#fwcur'),can=$('#fwcan'),p=0;
    function go(n){p=n;links.forEach(function(a,i){a.classList.toggle('on',i===n)});pages.forEach(function(x,i){x.classList.toggle('on',i===n)})}
    links.forEach(function(a,i){a.addEventListener('click',function(){go(i)})});
    scene(fw,async function(alive){
      var r=can.getBoundingClientRect();cur.style.transform='translate('+(r.width*.55)+'px,'+(r.height*.45)+'px)';
      await wait(3200);if(!alive())return;
      var n=(p+1)%links.length;go(n);
      cur.style.transform='translate('+(r.width*(.3+.12*n))+'px,'+(r.height*(.25+.12*n))+'px)'});
  }
  // 5 · crew: light each agent in turn
  var cr=$('#crew');
  if(cr){var ags=$$('.ag',cr),a=0;scene(cr,async function(alive){ags.forEach(function(x,i){x.classList.toggle('lit',i===a)});a=(a+1)%ags.length;await wait(1500)})}
  // the opt-in has no copy buttons or reveals of its own
  if(!$('#install')){reveals();$$('.crew .cp').forEach(function(b){b.addEventListener('click',function(){var t=b.dataset.copy;if(navigator.clipboard)navigator.clipboard.writeText(t);b.classList.add('ok');setTimeout(function(){b.classList.remove('ok')},1400)})})}
})();
