/* legal footer: links (and #privacy / #terms / #disclaimer in the URL) open their section */
(function(){
  function open(id){var d=document.getElementById(id);if(!d)return;d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}
  document.querySelectorAll('.legal [data-open]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a.dataset.open)})});
  var h=location.hash.slice(1);if(/^(privacy|terms|disclaimer)$/.test(h))setTimeout(function(){open(h)},400);
  var y=document.getElementById('lgYear');if(y)y.textContent=new Date().getFullYear();
})();
