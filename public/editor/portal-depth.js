const ready=()=>{
 const body=document.body,root=document.documentElement,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,coarse=matchMedia('(pointer: coarse)').matches;
 if(new URLSearchParams(location.search).get('embedded')==='1')root.classList.add('embedded-studio');
 body.classList.add('portal-3d-ready');
 if(reduced||coarse){body.classList.add('portal-3d-static');return;}
 let pointerFrame=0;
 addEventListener('pointermove',event=>{
  cancelAnimationFrame(pointerFrame);
  pointerFrame=requestAnimationFrame(()=>{
   root.style.setProperty('--portal-pointer-x',`${event.clientX}px`);
   root.style.setProperty('--portal-pointer-y',`${event.clientY}px`);
  });
 },{passive:true});
 const targets=[...document.querySelectorAll('.ai-buddy-home-banner,.media-setup-grid>div,.preview-well,.effect-card,.export-bar')];
 targets.forEach((element,index)=>{
  element.classList.add('portal-depth-card');
  element.style.setProperty('--depth-delay',`${Math.min(index,10)*35}ms`);
  const strength=element.matches('.preview-well')?2.8:element.matches('.ai-buddy-home-banner,.export-bar')?1.5:1.9;
  let frame=0;
  const reset=()=>{element.style.setProperty('--tilt-x','0deg');element.style.setProperty('--tilt-y','0deg');element.style.setProperty('--depth-lift','0px');};
  element.addEventListener('pointermove',event=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const box=element.getBoundingClientRect(),x=(event.clientX-box.left)/box.width-.5,y=(event.clientY-box.top)/box.height-.5;
    element.style.setProperty('--tilt-x',`${(-y*strength).toFixed(2)}deg`);
    element.style.setProperty('--tilt-y',`${(x*strength).toFixed(2)}deg`);
    element.style.setProperty('--depth-lift','-4px');
   });
  },{passive:true});
  element.addEventListener('pointerleave',reset,{passive:true});
  element.addEventListener('focusout',()=>{if(!element.contains(document.activeElement))reset();});
 });
};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',ready,{once:true});else ready();
