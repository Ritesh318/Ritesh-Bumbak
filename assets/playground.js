/* playground: muted previews while on screen, full video with sound in a dialog, category filters */
(function(){
  const cards=[...document.querySelectorAll('.pg-card')];
  if(!cards.length)return;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen=new Set();
  const play=v=>v.play().catch(()=>{});

  const dlg=document.createElement('dialog');
  dlg.className='pg-dialog';
  dlg.innerHTML='<div class="pg-bar"><span></span><button type="button">Close</button></div><video controls playsinline></video><img alt="">';
  document.body.append(dlg);
  const full=dlg.querySelector('video'),still=dlg.querySelector('img'),title=dlg.querySelector('span');

  const io=new IntersectionObserver(list=>list.forEach(e=>{
    const v=e.target;
    if(e.isIntersecting){seen.add(v);if(!calm&&!dlg.open)play(v)}else{seen.delete(v);v.pause()}
  }),{threshold:.35});

  cards.forEach(card=>{
    const preview=card.querySelector('video');if(preview)io.observe(preview);
    card.addEventListener('click',()=>{
      seen.forEach(v=>v.pause());
      const name=card.querySelector('b').textContent;
      title.textContent=name;full.setAttribute('aria-label',name);
      const image=card.dataset.image;
      dlg.classList.toggle('is-image',!!image);full.hidden=!!image;still.hidden=!image;
      if(image){still.src=image;still.alt=card.querySelector('img').alt;dlg.showModal();return}
      full.src=card.dataset.video;
      dlg.showModal();play(full);
    });
  });
  dlg.querySelector('button').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>{full.pause();full.removeAttribute('src');full.load();if(!calm)seen.forEach(play)});

  const tabs=[...document.querySelectorAll('[data-filter]')],empty=document.querySelector('.pg-empty'),grid=document.querySelector('[data-filter]')&&cards[0].parentElement;
  tabs.forEach(tab=>tab.addEventListener('click',()=>{
    const f=tab.dataset.filter;
    tabs.forEach(t=>t.setAttribute('aria-pressed',t===tab));
    let n=0;
    cards.forEach(c=>{c.hidden=!(f==='all'||c.dataset.tags.split(' ').includes(f));if(!c.hidden)n++});
    empty.hidden=!!n;grid.hidden=!n;
  }));
})();
