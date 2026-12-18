const ready=()=>{
 const body=document.body,root=document.documentElement,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,coarse=matchMedia('(pointer: coarse)').matches;
 const embedded=new URLSearchParams(location.search).get('embedded')==='1';
 if(embedded){
  root.classList.add('embedded-studio');
  const inputStage=document.querySelector('#inputStage');
  if(inputStage)inputStage.open=false;
  const comfortButton=document.querySelector('#uiComfort');
  let comfortable=true;
  try{comfortable=localStorage.getItem('xenvora-ui-density')!=='compact';}catch{}
  const setComfort=enabled=>{
   comfortable=enabled;
   root.classList.toggle('comfortable-ui',enabled);
   if(!comfortButton)return;
   comfortButton.setAttribute('aria-pressed',String(enabled));
   comfortButton.querySelector('strong').textContent=enabled?'Comfortable':'Compact';
   comfortButton.querySelector('small').textContent=enabled?'Larger text on':'Larger text off';
  };
  setComfort(comfortable);
  comfortButton?.addEventListener('click',()=>{
   setComfort(!comfortable);
   try{localStorage.setItem('xenvora-ui-density',comfortable?'comfortable':'compact');}catch{}
  });
  const launcher=document.querySelector('#aiBuddyLauncher'),previewHeading=document.querySelector('.preview-heading');
  if(launcher&&previewHeading)previewHeading.append(launcher);
  const stageButtons=[...document.querySelectorAll('.workflow-dock [data-stage-target]')];
  const setStage=button=>stageButtons.forEach(item=>item.classList.toggle('is-current',item===button));
  stageButtons.forEach(button=>button.addEventListener('click',()=>{
   const target=document.getElementById(button.dataset.stageTarget);
   if(target?.matches('details'))target.open=true;
   target?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
   setStage(button);
  }));
  const stages=stageButtons.map(button=>({button,target:document.getElementById(button.dataset.stageTarget)})).filter(item=>item.target);
  if('IntersectionObserver'in window){
   const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    const match=visible&&stages.find(item=>item.target===visible.target);
    if(match)setStage(match.button);
   },{rootMargin:'-18% 0px -58% 0px',threshold:[.08,.2,.45]});
   stages.forEach(item=>observer.observe(item.target));
  }
 }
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
