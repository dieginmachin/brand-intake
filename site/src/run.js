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
