(function(){
  var btn=document.querySelector('.navtoggle'),menu=document.getElementById('mobilemenu');
  if(!btn||!menu)return;
  function set(open){
    menu.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open?'true':'false');
    btn.textContent=open?'Close':'Menu';
    document.documentElement.style.overflow=open?'hidden':'';
  }
  btn.addEventListener('click',function(){set(!menu.classList.contains('open'));});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  window.addEventListener('resize',function(){if(window.innerWidth>900)set(false);});
})();
