// Physical interactions use transforms only; no animation framework or remote assets.
export const reduced = () => document.documentElement.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
let lightingToken=0,lightContext,departure=null;
const palettes=new Map();
const fallback=[172,117,76];
const lightChannels=['--light-r','--light-g','--light-b'];

function paletteFor(src){
 if(!palettes.has(src)){
  const loading=(async()=>{
   const img=new Image();
   img.decoding='async';
   img.src=/^https?:/.test(src)?src:`${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;
   await img.decode();
   if(!lightContext){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=16;
    lightContext=canvas.getContext('2d',{willReadFrequently:true});
   }
   if(!lightContext)return fallback;
   lightContext.clearRect(0,0,16,16);
   lightContext.drawImage(img,0,0,16,16);
   const pixels=lightContext.getImageData(0,0,16,16).data;
   let r=0,g=0,b=0,total=0;
   for(let i=0;i<pixels.length;i+=4){
    const red=pixels[i],green=pixels[i+1],blue=pixels[i+2];
    const max=Math.max(red,green,blue),min=Math.min(red,green,blue);
    if(pixels[i+3]<128||max<40||min>220)continue;
    const weight=1+(max-min)/24;
    r+=red*weight;g+=green*weight;b+=blue*weight;total+=weight;
   }
   // A copper tint keeps cooler sleeves within the stage's warm lighting.
   return total?[Math.round(r/total*.75+60),Math.round(g/total*.75+33),Math.round(b/total*.75+18)]:fallback;
  })().catch(()=>{palettes.delete(src);return fallback;});
  palettes.set(src,loading);
 }
 return palettes.get(src);
}

export async function lightAlbum(src){
 if(!src)return;
 const token=++lightingToken,root=document.documentElement;
 if(root.dataset.lighting===src)return;
 const values=await paletteFor(src);
 if(token!==lightingToken)return;
 const rgb=values.join(' ');
 if(root.style.getPropertyValue('--album-light')!==rgb){
  root.style.setProperty('--album-light',rgb);
  values.forEach((value,i)=>root.style.setProperty(lightChannels[i],String(value)));
 }
 root.dataset.lighting=src;
}

export function wireCrate(stage,onAdvance){
 let drag=null,suppressUntil=0,frame=0,lastPointer=null;
 const record=stage.querySelector('.main-record');
 if(!record)return;
 const tilt=(x,y)=>{
  record.style.setProperty('--tilt-x',x);
  record.style.setProperty('--tilt-y',y);
 };
 const clearFrame=()=>{
  if(frame)cancelAnimationFrame(frame);
  frame=0;lastPointer=null;
 };
 const reset=()=>{
  clearFrame();
  record.style.translate='';record.style.rotate='';
  record.style.setProperty('--bend','0deg');
  stage.classList.remove('dragging');
 };
 const draw=()=>{
  frame=0;
  if(!stage.isConnected||!lastPointer||reduced())return;
  const {x,y,pointerType}=lastPointer;
  if(drag?.moved){
   const dx=x-drag.x;
   record.style.translate=`${dx*.85}px ${Math.abs(dx)*-.08}px`;
   record.style.rotate=`${clamp(dx/23,-14,14)}deg`;
   record.style.setProperty('--bend',`${clamp(-dx/18,-12,12)}deg`);

  }else if(pointerType==='mouse'){
   const rect=stage.getBoundingClientRect();
   if(!rect.width||!rect.height)return;
   // Transform the sleeve, not the large radial gradient on every pointer event.
   tilt(`${-clamp((y-rect.y-rect.height/2)/rect.height*8,-4,4)}deg`,`${clamp((x-rect.x-rect.width/2)/rect.width*12,-6,6)}deg`);
  }
 };
 stage.addEventListener('pointerdown',event=>{
  if(event.button!==0||drag||event.isPrimary===false)return;
  suppressUntil=0;
  drag={x:event.clientX,y:event.clientY,lastX:event.clientX,time:performance.now(),velocity:0,id:event.pointerId,moved:false};
 });
 stage.addEventListener('pointermove',event=>{
  if(event.isPrimary===false||drag&&event.pointerId!==drag.id)return;
  if(drag){
   const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
   if(!drag.moved&&Math.abs(dy)>Math.abs(dx)+12){drag=null;reset();return;}
   if(!drag.moved&&Math.abs(dx)>7){
    drag.moved=true;
    try{stage.setPointerCapture(event.pointerId);}catch{/* Capture may have already been released. */}
    if(!reduced()){
     for(const animation of record.getAnimations({subtree:true}))if(animation.id==='crate-entry'||animation.id==='crate-vinyl')animation.cancel();
     stage.classList.add('dragging');
    }
   }
   if(drag.moved){
    const now=performance.now();
    drag.velocity=(event.clientX-drag.lastX)/Math.max(1,now-drag.time);
    drag.time=now;drag.lastX=event.clientX;
   }
  }
  if(reduced()||(!drag?.moved&&event.pointerType!=='mouse'))return;
  lastPointer={x:event.clientX,y:event.clientY,pointerType:event.pointerType};
  if(!frame)frame=requestAnimationFrame(draw);
 });
 function finish(event,cancel=false){
  if(!drag||event.pointerId!==drag.id)return;
  const current=drag,dx=event.clientX-current.x;
  drag=null;
  if(current.moved)suppressUntil=performance.now()+500;
  if(!cancel&&current.moved&&(Math.abs(dx)>45||Math.abs(current.velocity)>.55)){
   const steps=Math.abs(current.velocity)>1.8?Math.min(3,1+Math.floor(Math.abs(dx)/220)):1;
   // Preserve the last drag transform until the departing sleeve is sampled.
   try{onAdvance((dx<0?1:-1)*steps);}finally{reset();}
  }else{
   const {translate,rotate}=record.style;
   reset();
   if(current.moved&&!reduced()&&translate)record.animate([
    {translate,rotate:rotate||'none'},{translate:'none',rotate:'none'}
   ],{id:'crate-entry',duration:185,easing:'cubic-bezier(.22,.75,.2,1)'});
  }
 }
 stage.addEventListener('pointerup',event=>finish(event));
 stage.addEventListener('pointercancel',event=>finish(event,true));
 stage.addEventListener('lostpointercapture',event=>{
  if(event.target===stage&&drag?.id===event.pointerId){drag=null;reset();}
 });
 stage.addEventListener('pointerleave',()=>{if(!drag){clearFrame();tilt('0deg','0deg');}});
 stage.addEventListener('click',event=>{if(event.detail!==0&&performance.now()<suppressUntil){suppressUntil=0;event.preventDefault();event.stopPropagation();}},true);
}

export function departingSleeve(stage,direction){
 departure?.dispose();
 if(reduced()||!stage)return;
 const record=stage.querySelector('.main-record'),original=record?.querySelector('.front-sleeve img');
 if(!original?.complete||!original.naturalWidth)return;
 const {offsetWidth:width,offsetHeight:height,offsetTop:top,offsetLeft:left}=record;
 if(!width||!height)return;
 const style=getComputedStyle(record);
 const {transform,translate,rotate}=style;
 const x=parseFloat(translate)||0;
 const y=parseFloat(translate.split(' ')[1])||0;
 const disc=record.querySelector(':scope > .vinyl');
 const distance=Math.min(145,width*.43);
 const image=document.createElement('div');
 image.className='departing-record';image.inert=true;image.setAttribute('aria-hidden','true');
 if(disc){
  const copy=disc.cloneNode(true),discStyle=getComputedStyle(disc);
  Object.assign(copy.style,{transform:discStyle.transform,translate:discStyle.translate});
  image.append(copy);
 }
 const sleeve=document.createElement('div');
 sleeve.className='departing-sleeve';
 const art=new Image();art.alt='';art.src=original.currentSrc||original.src;
 sleeve.append(art);image.append(sleeve);
 Object.assign(image.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px',transform,rotate});
 stage.append(image);
 const endX=x+(direction>0?-distance:distance);
 const at=fraction=>`${x+(endX-x)*fraction}px ${y}px`;
 const animation=image.animate([
  {opacity:1,translate:at(0),scale:'1'},
  {opacity:1,translate:at(.42),scale:'.98',offset:.27},
  {opacity:0,translate:at(1),scale:'.85'}
 ],{id:'crate-exit',duration:350,easing:'cubic-bezier(.28,.2,.17,1)'});
 // Slide the disc back into its sleeve as the old jacket leaves the foreground.
 image.querySelector('.vinyl')?.animate([
  {transform:getComputedStyle(disc).transform},
  {transform:'translateX(6%)'}
 ],{duration:320,easing:'cubic-bezier(.25,.65,.25,1)',fill:'forwards'});
 let timer;
 const overlay={dispose(){
  clearTimeout(timer);
  if(departure===overlay)departure=null;
  animation.cancel();image.remove();
 }};
 departure=overlay;timer=setTimeout(overlay.dispose,500);
 animation.finished.then(overlay.dispose,overlay.dispose);
}
export async function transferRecord(dialog,source,targetSleeve,targetDisc,reverse=false){
 if(reduced()||!source||source.width<1||!targetSleeve||!targetDisc)return;
 const owner=Symbol('transfer');dialog._transferOwner=owner;
 // A rotated square's bounding box grows as it turns. Anchor its actual size
 // on the projected centre to avoid a scale jump when the real deck takes over.
 const square=(bounds,size)=>({
  width:size,height:size,
  left:bounds.left+(bounds.width-size)/2,top:bounds.top+(bounds.height-size)/2
 });
 const sleeveRect=square(targetSleeve.getBoundingClientRect(),targetSleeve.offsetWidth);
 const discRect=square(targetDisc.getBoundingClientRect(),targetDisc.offsetWidth);
 const image=targetSleeve.querySelector('img');if(!image||!sleeveRect.width||!sleeveRect.height||!discRect.width||!discRect.height)return;
 const layer=document.createElement('div');layer.className='transfer-layer';layer.setAttribute('aria-hidden','true');layer.inert=true;
 const sleeve=document.createElement('img');sleeve.src=image.src;sleeve.className='transfer-sleeve';
 const disc=targetDisc.cloneNode(true);disc.className='transfer-disc vinyl';
 layer.append(disc,sleeve);dialog.append(layer);dialog.classList.add('transferring');
 // Place both pieces once. The shared-element motion then changes only
 // compositor transforms, not four layout properties on every frame.
 const place=(element,rect)=>Object.assign(element.style,{
  left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',transformOrigin:'center'
 });
 place(sleeve,sleeveRect);place(disc,discRect);
 const frame=(base,rect,degrees,scale=1)=>({
  transform:`translate(${rect.left-base.left+(rect.width-base.width)/2}px,${rect.top-base.top+(rect.height-base.height)/2}px) rotate(${degrees}deg) scale(${rect.width/base.width*scale},${rect.height/base.height*scale})`
 });
 const jacket=source.size?square(source,source.size):source;
 const vinyl=source.disc?square(source.disc,source.size*.96):square(source,source.width*.92);
 const lift=(from,to,amount)=>({
  width:(from.width+to.width)/2,height:(from.height+to.height)/2,
  left:(from.left+to.left)/2+amount,top:(from.top+to.top)/2-Math.min(55,innerHeight*.05)
 });
 const sleeveFrames=[
  {...frame(sleeveRect,jacket,source.size?-5:0),offset:0},
  {...frame(sleeveRect,lift(jacket,sleeveRect,-jacket.width*.12),-11),offset:.42},
  {...frame(sleeveRect,sleeveRect,-13),offset:1}
 ];
 const discFrames=[
  {...frame(discRect,vinyl,source.size?-5:0),offset:0},
  {...frame(discRect,lift(vinyl,discRect,jacket.width*.15),-18,1.04),offset:.44},
  {...frame(discRect,discRect,0),offset:1}
 ];
 const duration=reverse?560:850;
 const options={duration,direction:reverse?'reverse':'normal',easing:'cubic-bezier(.32,.08,.19,1)',fill:'both'};
 const animations=[];
 let timer=0,settle;
 const limit=new Promise(resolve=>{
  settle=resolve;
  timer=setTimeout(resolve,duration+180);
 });
 dialog._transferCancel=()=>settle();
 try{
  animations.push(sleeve.animate(sleeveFrames,options),disc.animate(discFrames,options));
  await Promise.race([Promise.all(animations.map(animation=>animation.finished)),limit]);
 }catch{/* Interrupted or unavailable animations must never intercept the real controls. */}
 finally{
  clearTimeout(timer);
  for(const animation of animations)animation.cancel();
  layer.remove();
  if(dialog._transferOwner===owner){dialog.classList.remove('transferring');dialog._transferCancel=null;}
 }
}
export function wireTurntable(dialog,labels){
 const table=dialog.querySelector('.turntable'),disc=table.querySelector('.playing-disc'),arm=table.querySelector('.tonearm');
 const rows=[...dialog.querySelectorAll('.tracklist li')];
 const sides=[...new Set(rows.map(row=>row.querySelector('.track-position').textContent.match(/^[A-Za-z]+/)?.[0]).filter(Boolean))];
 let sideIndex=0;
 const controls=document.createElement('div');controls.className='side-controls';controls.innerHTML=`<button class="flip-record" type="button">${labels.flip}</button><span class="side-indicator" aria-live="polite"></span><button class="all-tracks" type="button">${labels.all}</button>`;dialog.querySelector('.turntable-controls').after(controls);
 const indicator=controls.querySelector('.side-indicator');
 function showSide(){
  controls.querySelector('.all-tracks').setAttribute('aria-pressed','false');
  const side=sides[sideIndex]||'A';
  table.dataset.side=side;
  indicator.textContent=`${labels.side} ${side}`;
  disc.dataset.side=side;
  disc.querySelector('.vinyl-label').style.backgroundImage=labels.label(sideIndex);
  rows.forEach(row=>{row.hidden=(row.querySelector('.track-position').textContent.match(/^[A-Za-z]+/)?.[0]||side)!==side;});
 }
 const flip=controls.querySelector('.flip-record');
 flip.disabled=sides.length<2;
 flip.onclick=async()=>{
  flip.disabled=true;
  const animate=!reduced();
  table.classList.add('flipping');
  const flat='perspective(850px) rotateY(0deg)';
  const edge=angle=>`perspective(850px) translateY(-9%) scale(1.05) rotateY(${angle}deg)`;
  try{
   if(animate){
    await disc.animate([{transform:flat},{transform:edge(90)}],{
     delay:180,duration:290,easing:'ease-in'
    }).finished;
   }
   // Swap labels while the disc is edge-on and the tonearm is parked.
   sideIndex=(sideIndex+1)%sides.length;
   showSide();
   if(animate){
    await disc.animate([{transform:edge(-90)},{transform:flat}],{
     duration:330,easing:'cubic-bezier(.15,.55,.3,1)'
    }).finished;
   }
  }catch(error){
   if(error.name!=='AbortError')throw error;
  }finally{
   table.classList.remove('flipping');
   flip.disabled=false;
  }
 };
 const showAll=()=>{rows.forEach(row=>row.hidden=false);controls.querySelector('.all-tracks').setAttribute('aria-pressed','true');};
 controls.querySelector('.all-tracks').onclick=showAll;showSide();showAll();
 disc.removeAttribute('aria-hidden');disc.setAttribute('role','button');disc.tabIndex=0;disc.setAttribute('aria-label',labels.hold);
 let speedFrame=0;function speedTo(target){cancelAnimationFrame(speedFrame);const spin=disc.getAnimations().find(a=>a.animationName==='spin');if(!spin||reduced())return;const start=spin.playbackRate,time=performance.now();function step(now){const progress=Math.min(1,(now-time)/380);spin.updatePlaybackRate(start+(target-start)*(1-Math.pow(1-progress,3)));if(progress<1)speedFrame=requestAnimationFrame(step);}speedFrame=requestAnimationFrame(step);}
 const brake=()=>{table.classList.add('braking');speedTo(.08);};const release=()=>{table.classList.remove('braking');speedTo(1);};
 disc.addEventListener('pointerdown',event=>{disc.setPointerCapture(event.pointerId);brake();});for(const name of ['pointerup','pointercancel','lostpointercapture'])disc.addEventListener(name,event=>{if(name!=='lostpointercapture'||event.target===disc)release();});
 disc.addEventListener('keydown',event=>{if([' ','Enter'].includes(event.key)){event.preventDefault();brake();}});disc.addEventListener('keyup',release);disc.addEventListener('blur',release);
 arm.setAttribute('role','slider');arm.tabIndex=0;arm.setAttribute('aria-label',labels.arm);arm.setAttribute('aria-valuemin','0');arm.setAttribute('aria-valuemax','35');arm.setAttribute('aria-valuenow','25');
 let drag=null;function angle(value){const v=clamp(value,0,35);arm.style.transform=`rotate(${v}deg)`;arm.style.animation='none';arm.setAttribute('aria-valuenow',String(Math.round(v)));const paused=v<8||reduced();table.classList.toggle('paused',paused);const button=dialog.querySelector('[data-action="rotation"]');button.textContent=paused?labels.spin:labels.pause;button.setAttribute('aria-pressed',String(!paused));}
 arm.addEventListener('pointerdown',event=>{drag={x:event.clientX,angle:Number(arm.getAttribute('aria-valuenow'))};arm.dataset.dragging='';arm.setPointerCapture(event.pointerId);event.preventDefault();});arm.addEventListener('pointermove',event=>{if(drag)angle(drag.angle+(drag.x-event.clientX)/3);});for(const name of ['pointerup','pointercancel','lostpointercapture'])arm.addEventListener(name,event=>{if(name!=='lostpointercapture'||event.target===arm){drag=null;delete arm.dataset.dragging;}});
 arm.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)){event.preventDefault();angle(event.key==='Home'?0:event.key==='End'?35:Number(arm.getAttribute('aria-valuenow'))+(['ArrowLeft','ArrowDown'].includes(event.key)?-3:3));}});
 return ()=>{table.classList.remove('braking');};
}
