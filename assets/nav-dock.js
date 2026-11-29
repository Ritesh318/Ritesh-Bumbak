(function(){
  const nav=document.querySelector('.nav,.dknav'),GAP=28;
  let last=scrollY,anchor=scrollY,dir=0,compact=false,tick=false;
  function set(next){
    if(next===compact)return;compact=next;
    nav.classList.toggle('compact',compact);
    nav.classList.remove('squash','stretch');void nav.offsetWidth;
    nav.classList.add(compact?'squash':'stretch');
  }
  function update(){
    const y=scrollY,d=y-last;last=y;tick=false;
    if(y<60){set(false);anchor=y;dir=0;return}
    const nd=d>0?1:d<0?-1:dir;
    if(nd!==dir){dir=nd;anchor=y}            /* direction changed: restart the distance count */
    if(dir===1&&y-anchor>GAP)set(true);      /* scrolled down far enough: shrink */
    else if(dir===-1&&anchor-y>GAP)set(false); /* scrolled up far enough: grow */
  }
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
})();
