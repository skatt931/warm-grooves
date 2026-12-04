import {reduced} from './experience.js';

const sideOf=row=>row.querySelector('.track-position')?.textContent.match(/^[A-Za-z]+/)?.[0]||'';

export function wireTrackChoices(section,dialog,language){
 const list=section.querySelector('.tracklist'),rows=[...list.children],sides=[...new Set(rows.map(sideOf).filter(Boolean))];
 const stage=document.createElement('div');stage.className='track-stage';
 list.before(stage);stage.append(list);
 const choices=document.createElement('div');
 choices.className='track-side-tabs';choices.setAttribute('role','group');
 choices.setAttribute('aria-label',language==='uk'?'Сторони платівки':'Record sides');
 section.querySelector('h3').after(choices);
 if(sides.length<2)choices.hidden=true;

 const controls=new Map(),tableAll=dialog.querySelector('.all-tracks');
 for(const side of ['',...sides]){
  const button=document.createElement('button');button.type='button';
  button.textContent=side||(language==='uk'?'Усі':'All');
  button.onclick=()=>rows.forEach(row=>{row.hidden=!!side&&sideOf(row)!==side;});
  choices.append(button);controls.set(side,button);
 }

 const snapshot=()=>new Map(rows.filter(row=>!row.hidden).map(row=>[row,{top:row.offsetTop,height:row.offsetHeight}]));
 const shown=()=>rows.filter(row=>!row.hidden);
 const sync=visible=>{
  const all=visible.length===rows.length;
  const side=!all&&visible.length&&visible.every(row=>sideOf(row)===sideOf(visible[0]))?sideOf(visible[0]):null;
  for(const [key,button] of controls)button.setAttribute('aria-pressed',String(key?key===side:all));
  tableAll?.setAttribute('aria-pressed',String(all));
 };
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const duration=260,easing='cubic-bezier(.22,.7,.25,1)';
 let visible=shown(),last=snapshot(),lastHeight=list.offsetHeight,effects=[],remnants=[],timer,width=stage.clientWidth;
 sync(visible);
 function clear(){
  clearTimeout(timer);
  effects.forEach(effect=>effect.cancel());
  remnants.forEach(node=>node.remove());
  effects=[];remnants=[];
  delete stage.dataset.turning;
 }
 function update(){
  const next=shown();
  if(next.length===visible.length&&next.every((row,i)=>row===visible[i])){sync(next);return;}
  const animated=!reduced()&&typeof stage.animate==='function'&&lastHeight>0;
  // Sample an interrupted transition before clearing it; canonical rows keep their native hidden state.
  const fromHeight=stage.dataset.turning!==undefined?stage.offsetHeight:lastHeight;
  const from=new Map(last);
  for(const effect of effects){
   const row=effect.effect?.target;
   if(from.has(row)&&!row.hidden){
    const shift=row.getBoundingClientRect().top-list.getBoundingClientRect().top;
    from.set(row,{...from.get(row),top:shift});
   }
  }
  clear();sync(next);
  const old=visible;
  visible=next;last=snapshot();lastHeight=list.offsetHeight;
  if(!animated)return;

  stage.dataset.turning='';
  const play=(node,frames,time=duration)=>effects.push(node.animate(frames,{duration:time,easing,fill:'both'}));
  play(stage,[{height:fromHeight+'px'},{height:lastHeight+'px'}]);
  for(const row of next){
   const before=from.get(row)?.top;
   if(before!==undefined){
    const delta=before-last.get(row).top;
    if(Math.abs(delta)>1)play(row,[{translate:`0 ${delta}px`},{translate:'0 0'}]);
   }else play(row,[{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}]);
  }
  for(const row of old){
   const state=from.get(row);
   if(last.has(row)||!state)continue;
   const ghost=row.cloneNode(true);ghost.hidden=false;ghost.inert=true;ghost.setAttribute('aria-hidden','true');
   // The ghost is visual only, outside the live ordered list.
   const layer=document.createElement('ol');layer.className='track-remnant';layer.setAttribute('aria-hidden','true');layer.inert=true;
   layer.style.top=state.top+'px';layer.style.height=state.height+'px';layer.append(ghost);stage.append(layer);remnants.push(layer);
   play(layer,[{opacity:.65,translate:'0 0'},{opacity:0,translate:'0 -6px'}],145);
  }
  timer=setTimeout(clear,duration+85);
 }
 const changes=new MutationObserver(update);changes.observe(list,{subtree:true,attributes:true,attributeFilter:['hidden']});
 const resized=new ResizeObserver(()=>{
  const nextWidth=stage.clientWidth;
  if(nextWidth!==width){width=nextWidth;clear();}
  if(!stage.hasAttribute('data-turning')){last=snapshot();lastHeight=list.offsetHeight;}
 });
 resized.observe(list);
 preference.addEventListener('change',clear);
 return ()=>{clear();changes.disconnect();resized.disconnect();preference.removeEventListener('change',clear);};
}
