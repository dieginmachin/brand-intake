/* process flow loop: the brand card travels gate to gate; each gate does its job, then hands over */
(function(){
  var pf=document.getElementById('pf');if(!pf)return;
  var st=[].slice.call(pf.querySelectorAll('.pf-st')),tok=document.getElementById('pfTok'),say=document.getElementById('pfSay'),fill=document.getElementById('pfFill');
  function lays(){return typeof CAT!=='undefined'?CAT:(typeof LAYOUTS!=='undefined'?LAYOUTS:[])}
  if(RM){st.forEach(function(s){s.classList.add('done')});say.textContent='The brand, signed at 100%, its templates, the moves you love: one folder, ready to design.';return}
  function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
  function goTo(k){var a=pf.getBoundingClientRect(),r=st[k].querySelector('.pf-ic').getBoundingClientRect();var x=r.left-a.left+r.width/2-tok.offsetWidth/2,y=r.top-a.top-tok.offsetHeight-6;tok.classList.remove('hop');void tok.offsetWidth;tok.classList.add('hop');tok.style.transform='translate('+x+'px,'+y+'px)';fill.style.width=(k/5*100)+'%'}
  function on(k){st.forEach(function(s,i){s.classList.toggle('on',i===k);if(i<k)s.classList.add('done')})}
  function files(id,list){var box=document.getElementById(id);box.innerHTML='';return list.map(function(n){var f=el('div','pf-file',n);box.appendChild(f);return f})}
  function line(t){say.textContent=t}
  function reset(){st.forEach(function(s){s.classList.remove('on','done')});['pfF1','pfF3','pfF4','pfSw','pfCk','pfDeck','pfCov','pfMv','pfDir'].forEach(function(i){document.getElementById(i).innerHTML=''});
    document.getElementById('pfUrl').innerHTML='&nbsp;';document.getElementById('pfM').style.width='0';document.getElementById('pfPct').textContent='0%';document.getElementById('pfGate').classList.remove('up');document.getElementById('pfReady').classList.remove('in')}
  addEventListener('resize',function(){var k=st.findIndex?st.findIndex(function(s){return s.classList.contains('on')}):-1;if(k>=0)goTo(k)});
  scene(pf,async function(vivo){
    reset();goTo(0);on(0);line('A brand comes in: its website and its Figma file.');
    var u='fernhill.com',ub=document.getElementById('pfUrl');for(var i=0;i<u.length;i++){if(!vivo())return;ub.textContent=u.slice(0,i+1);await wait(55)}
    await wait(700);if(!vivo())return;
    // gate 1
    goTo(1);await wait(700);on(1);line('Gate 1 reads colours, type, voice and assets. Every value keeps its source.');
    ['#2F5D46','#E9B44C','#FBF7EE','#1D2420','#C9643B'].forEach(function(c,i){var s=el('i');s.style.background=c;s.style.animationDelay=(i*.12)+'s';document.getElementById('pfSw').appendChild(s)});
    var f1=files('pfF1',['BRAND.md','VOICE.md','ASSETS.md']);for(var j=0;j<f1.length;j++){await wait(420);f1[j].classList.add('in')}
    await wait(600);if(!vivo())return;
    // gate 2
    goTo(2);await wait(700);on(2);line('Gate 2: you sign the Brand Card line by line. It stays shut below 100%.');
    var ck=document.getElementById('pfCk'),M=document.getElementById('pfM'),P=document.getElementById('pfPct');
    var rows=['palette','type','voice','photo style','sample lines'].map(function(n){var r=el('div','pf-ck');r.appendChild(el('span','',n));r.appendChild(el('i'));ck.appendChild(r);return r});
    for(var k=0;k<rows.length;k++){if(!vivo())return;await wait(480);
      if(k===3){rows[k].classList.add('no');line('Wrong photo style. Fixed at the source, then asked again.');await wait(1100);rows[k].classList.remove('no')}
      rows[k].classList.add('ok');var pc=Math.round((k+1)/rows.length*100);M.style.width=pc+'%';P.textContent=pc+'%'}
    await wait(300);document.getElementById('pfGate').classList.add('up');line('100% understood. The gate opens.');await wait(900);if(!vivo())return;
    // gate 3
    goTo(3);await wait(700);on(3);line('Gate 3 reads their approved emails in Figma, then fills the gaps from 249 layouts.');
    var L=lays(),deck=document.getElementById('pfDeck'),cards=[];for(var d=0;d<5;d++){var s=skel(L.length?L[(d*47+3)%L.length][1]:'HERO › FOOTER',d);s.style.transform='translateX(-50%) translateY('+(d*2)+'px) rotate('+((d-2)*5)+'deg)';deck.appendChild(s);cards.push(s)}
    var cov=document.getElementById('pfCov'),cells=['c','c','g','c','g','c','g','c','c','g'].map(function(t){var c=el('i',t==='g'?'g':'');c.dataset.t=t;cov.appendChild(c);return c});
    await wait(400);cells.forEach(function(c){if(c.dataset.t==='c')c.className='c'});await wait(700);
    for(var g=0;g<cells.length;g++){if(!vivo())return;if(cells[g].dataset.t!=='g')continue;var top=cards.pop();if(top){top.style.transform='translateX(-50%) translateY(60px) scale(.4)';top.style.opacity=0}cells[g].className='p';await wait(420)}
    var f3=files('pfF3',['templates.json','TEMPLATES.md']);for(var m=0;m<f3.length;m++){await wait(350);f3[m].classList.add('in')}
    await wait(600);if(!vivo())return;
    // gate 4
    goTo(4);await wait(700);on(4);line('Gate 4 turns the brands you love into moves, mapped onto your templates.');
    var mv=document.getElementById('pfMv');var moves=[['price sticker',0],['hand-signed note',0],['neon gradient',1]].map(function(x){var e=el('div','pf-mv'+(x[1]?' rej':''),'→ '+x[0]);mv.appendChild(e);return e});
    for(var n=0;n<moves.length;n++){await wait(500);moves[n].classList.add('in')}line('A move that breaks a Hard rule gets rejected out loud.');
    var f4=files('pfF4',['INSPO.md']);await wait(500);f4[0].classList.add('in');await wait(700);if(!vivo())return;
    // ready
    goTo(5);await wait(700);on(5);st[5].classList.add('done');line('Everything lands in one folder. Now you design.');
    var dir=document.getElementById('pfDir');var names=['brands/fernhill/','  BRAND.md','  VOICE.md','  ASSETS.md','  BRAND-CARD.html','  templates.json','  INSPO.md'];
    for(var q=0;q<names.length;q++){var sp=el('span','',names[q].replace(/^ +/,'  '));dir.appendChild(sp);await wait(120);sp.classList.add('in')}
    document.getElementById('pfReady').classList.add('in');await wait(2800)});
})();
