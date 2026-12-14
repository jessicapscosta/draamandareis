/* Navegação compartilhada, sem dependências. */
(()=>{'use strict';
  const nav=document.getElementById('navbar');
  if(!nav)return;
  const trigger=nav.querySelector('.nav-toggle');
  const links=nav.querySelector('.nav-links');
  if(!trigger||!links)return;
  const narrow=window.matchMedia('(max-width:900px)');
  const setOpen=open=>{
    nav.classList.toggle('menu-open',open);
    trigger.setAttribute('aria-expanded',String(open));
    trigger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    trigger.querySelector('span').textContent=open?'Fechar':'Menu';
  };
  nav.classList.add('menu-ready');
  trigger.addEventListener('click',()=>setOpen(trigger.getAttribute('aria-expanded')!=='true'));
  links.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&trigger.getAttribute('aria-expanded')==='true'){
      setOpen(false);trigger.focus();
    }
  });
  document.addEventListener('pointerdown',event=>{if(!nav.contains(event.target))setOpen(false)});
  narrow.addEventListener('change',()=>setOpen(false));
})();
