import {reduced} from './experience.js';

const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
const FIT=Object.freeze({scale:1,x:0,y:0});
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const midpoint=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});

export function fitPhotoTransform({scale,x,y},stage,image){
 const boundedScale=clamp(scale,1,4);
 if(boundedScale<=1.001)return {...FIT};
 const bx=Math.max(0,(image.width*boundedScale-stage.width)/2);
 const by=Math.max(0,(image.height*boundedScale-stage.height)/2);
 return {scale:boundedScale,x:bx?clamp(x,-bx,bx):0,y:by?clamp(y,-by,by):0};
}

export function zoomPhotoAt(state,scale,from,to,stage,image){
 const boundedScale=clamp(scale,1,4);
 const ratio=boundedScale/state.scale;
 return fitPhotoTransform({
  scale:boundedScale,x:to.x-(from.x-state.x)*ratio,y:to.y-(from.y-state.y)*ratio
 },stage,image);
}

/** Wire one fitted canvas. The photo and controls survive page navigation. */
export function wirePhotoViewer(stage,image,{onSwipe,onDrag=()=>{},onTransform=()=>{}}){
 let state={...FIT},single=null,multi=null,skipSwipe=false,zoomEffect=null;
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const pointers=new Map();
 const measure=()=>[{width:stage.clientWidth,height:stage.clientHeight},{width:image.clientWidth,height:image.clientHeight}];
 const point=event=>{const box=stage.getBoundingClientRect();return {x:event.clientX-box.left-box.width/2,y:event.clientY-box.top-box.height/2};};
 const apply=next=>{
  state=next;
  image.style.transform=`translate3d(${state.x}px,${state.y}px,0) scale(${state.scale})`;
  stage.classList.toggle('is-zoomed',state.scale>1);
  onTransform({...state});
 };
 const stopZoom=()=>{zoomEffect?.cancel();zoomEffect=null;};
 const animateZoom=next=>{
  const before=getComputedStyle(image).transform;
  stopZoom();apply(next);
  if(!reduced()&&before!=='none'&&before!==getComputedStyle(image).transform){
   const effect=image.animate([{transform:before},{transform:image.style.transform}],{
    id:'photo-zoom',duration:185,easing:'cubic-bezier(.22,.75,.2,1)'
   });
   zoomEffect=effect;
   effect.onfinish=()=>{if(zoomEffect===effect)zoomEffect=null;};
  }
 };
 const zoom=(scale,at={x:0,y:0})=>animateZoom(zoomPhotoAt(state,scale,at,at,...measure()));
 const shift=(x,y)=>{stopZoom();apply(fitPhotoTransform({scale:state.scale,x:state.x+x,y:state.y+y},...measure()));};
 const reset=(animate=false)=>{pointers.clear();single=multi=null;skipSwipe=false;if(animate)animateZoom({...FIT});else{stopZoom();apply({...FIT});}};
 function startMulti(){
  onDrag(0);
  const [a,b]=pointers.values();
  multi={state:{...state},from:midpoint(a,b),distance:Math.max(distance(a,b),1)};
  single=null;skipSwipe=true;
 }
 function down(event){
  if(event.button!==0&&event.pointerType==='mouse')return;
  if(zoomEffect){
   // Take over the image at the frame the finger actually touched.
   const visible=new DOMMatrixReadOnly(getComputedStyle(image).transform);
   stopZoom();
   apply(state.scale===1?{...FIT}:fitPhotoTransform({scale:visible.a,x:visible.e,y:visible.f},...measure()));
  }
  const p=point(event);
  pointers.set(event.pointerId,p);
  try{stage.setPointerCapture?.(event.pointerId);}catch{/* Ignore synthetic or already-lost pointers. */}
  if(event.pointerType!=='mouse')event.preventDefault();
  if(pointers.size===1){single={id:event.pointerId,start:p,initial:{...state}};skipSwipe=false;}
  if(pointers.size>=2)startMulti();
 }
 function move(event){
  if(!pointers.has(event.pointerId))return;
  const p=point(event);pointers.set(event.pointerId,p);
  if(pointers.size>=2&&multi){
   const [a,b]=pointers.values();
   apply(zoomPhotoAt(multi.state,multi.state.scale*distance(a,b)/multi.distance,multi.from,midpoint(a,b),...measure()));
  }else if(single?.id===event.pointerId&&single.initial.scale>1){
   apply(fitPhotoTransform({scale:single.initial.scale,x:single.initial.x+p.x-single.start.x,y:single.initial.y+p.y-single.start.y},...measure()));
  }else if(single?.id===event.pointerId&&!skipSwipe){
   const dx=p.x-single.start.x,dy=p.y-single.start.y;
   if(Math.abs(dx)>Math.abs(dy)*1.3)onDrag(dx);
  }
 }
 function finish(event,cancelled=false){
  if(!pointers.has(event.pointerId))return;
  const p=point(event),start=single;
  pointers.delete(event.pointerId);
  if(cancelled){
   onDrag(0);
   single=multi=null;
   skipSwipe=true;
   return;
  }
  if(pointers.size>=2){startMulti();return;}
  if(pointers.size===1){
   const [[id,remaining]]=pointers;
   single={id,start:remaining,initial:{...state}};
   multi=null;skipSwipe=true;return;
  }
  single=multi=null;
  if(skipSwipe||!start||start.id!==event.pointerId)return;
  const dx=p.x-start.start.x,dy=p.y-start.start.y;
  if(start.initial.scale<=1&&Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.3)onSwipe?.(dx<0?1:-1);
  else onDrag(0);
 }
 stage.onpointerdown=down;
 stage.onpointermove=move;
 stage.onpointerup=event=>finish(event);
 stage.onpointercancel=event=>finish(event,true);
 stage.onlostpointercapture=event=>finish(event,true);
 stage.ondragstart=event=>event.preventDefault();
 const refit=()=>{stopZoom();apply(fitPhotoTransform(state,...measure()));};
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(refit):null;
 resize?.observe(stage);resize?.observe(image);
 preference.addEventListener('change',stopZoom);
 apply({...FIT});
 return {zoomIn:()=>zoom(state.scale*1.35),zoomOut:()=>zoom(state.scale/1.35),reset,shift,
  get scale(){return state.scale;},
  destroy(){stopZoom();preference.removeEventListener('change',stopZoom);resize?.disconnect();for(const name of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','dragstart'])stage['on'+name]=null;}
 };
}
