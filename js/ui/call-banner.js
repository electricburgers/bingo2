"use strict";
/* Scroll-away call banner: when the big ball + banter scroll off the top of the screen, a banner slides down
   with the current ball number and its banter. Tap it to jump back to the ball. */
let callBannerOff = false;   // true while the ball block is scrolled above the viewport

function syncCallBanner(){
  const b=$('#callBanner'); if(!b) return;
  const show = callBannerOff && S.called.length>0;
  b.classList.toggle('show', show);
  b.setAttribute('aria-hidden', show ? 'false' : 'true');
  b.tabIndex = show ? 0 : -1;
}

function renderCallBanner(last, co){
  const b=$('#callBanner'); if(!b) return;
  if(last){
    const lt=letterFor(last);
    b.style.setProperty('--ball-color', `var(--col-${lt})`);
    b.style.setProperty('--ball-text', `var(--col-${lt}-fg)`);
    $('#cbLetter').textContent=lt; $('#cbNum').textContent=last;
  }
  $('#cbIdx').textContent=S.called.length;
  $('#cbText').textContent=co;
  syncCallBanner();
}

function wireCallBanner(){
  const b=$('#callBanner'), wrap=document.querySelector('.ball-wrap');
  if(!b || !wrap) return;
  b.onclick=()=>window.scrollTo({top:0, behavior:'smooth'});
  if(!('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e])=>{
    callBannerOff = !e.isIntersecting && e.boundingClientRect.bottom<=0;
    syncCallBanner();
  }).observe(wrap);
}
