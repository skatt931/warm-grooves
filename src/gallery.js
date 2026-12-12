import {escapeHtml as e,safeUrl,nextIndex} from './catalogue.js';
import {wirePhotoViewer} from './photo-gestures.js';
import {reduced} from './experience.js';

const labels={
 uk:{pressing:'Фото мого видання',openArchive:'Відкрити архівне фото',viewer:'Перегляд фото',source:'Відкрити джерело',larger:'Завантажити оригінал',largerError:'Більше зображення недоступне. Залишився локальний знімок.',loading:'Завантаження оригіналу…',offlinePreview:'Офлайн-мініатюра. Більший файл доступний після завантаження.',keyboard:'Клавіші + і − змінюють масштаб, 0 повертає фото до розміру екрана.'},
 en:{pressing:'Photos of my pressing',openArchive:'Open archive photo',viewer:'Photo viewer',source:'Open source',larger:'Load original',largerError:'The larger image is unavailable. The local image is still shown.',loading:'Loading original…',offlinePreview:'Offline thumbnail. Load the larger file when it is available.',keyboard:'Use + or − to zoom and 0 to fit the image.'}
};
const ext=(url,text)=>{
 const href=safeUrl(url||'');
 return /^https?:\/\//i.test(href)?`<a href="${e(href)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>`:'';
};
const dims=photo=>({width:Number(photo.width)||600,height:Number(photo.height)||600});
const formatCount=(i,n)=>`${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}`;

export function mountGallery({content,dialog,record,pressing,archive,lang,t,icon,asset,readNotes,hasPrint}){
 const copy=labels[lang]||labels.en;
 const photoCaption=photo=>(lang==='uk'?photo.captionUk:photo.captionEn)||photo.caption;
 const prague=record.id===13980605;
 const archiveHeading=prague?(lang==='uk'?'«Люцерна» і тур Армстронґа':'Lucerna and Armstrong’s tour'):t('archive');
 const pragueExhibit='https://www.louisarmstronghouse.org/virtual-exhibits/to-remember-your-visit-in-prague-a-60th-anniversary-photographic-celebration/';
 const museumLink=prague?ext(pragueExhibit,lang==='uk'?'Фото з концерту й закулісся, березень 1965 · музейний архів':'Concert and backstage photographs, March 1965 · museum archive'):'';

 const sets={pressing,archive};
 let installed=true,pressingIndex=0,mode='pressing',index=0,opener=null,openedIndex=0,gesture=null,request=0,closing=null,lift=null;
 const pages=new Map();
 const sourceLink=(photo,set)=>ext(set==='archive'?photo.source||photo.page:photo.releaseUrl||record.url||photo.source,copy.source);
 function credits(photo,set){
  if(set==='pressing'){
   const lead=photo.credit?(ext(photo.creditUrl||photo.source,photo.credit)||e(photo.credit)):e(t('photoCredit'));
   return [lead,sourceLink(photo,set)].filter(Boolean).join(' · ');
  }
  const license=ext(photo.licenseUrl,photo.license)||e(photo.license||'');
  const provenance=ext(photo.source||photo.page,'Wikimedia Commons');
  const line=[e(photo.author||''),license,provenance,photo.localMaxEdge?(lang==='uk'?'зменшена копія':'resized copy'):''].filter(Boolean).join(' · ');
  return `<strong>${e(photoCaption(photo)||record.artist)}</strong><br>${e(t('archiveDate'))}: ${e(photo.date||t('archiveUnknown'))}${line?`<br>${line}`:''}`;
 }
 function alt(photo,set,i){
  return set==='archive'&&photoCaption(photo)?photoCaption(photo):`${record.artist} — ${record.title} · ${t('photo')} ${i+1}`;
 }
 const thumbPath=photo=>/^\/(?:gallery|archive|covers)\//.test(photo.src)&&!import.meta.env.DEV?
  asset(photo.thumb||`/thumbs${photo.src}`):'';
 const thumb=(photo)=>{
  const fallback=asset(photo.src);
  const src=thumbPath(photo)||fallback;
  return `<img src="${e(src)}" data-fallback="${e(fallback)}" alt="" loading="${src===fallback?'lazy':'eager'}" decoding="async" width="160" height="160">`;
 };
 const notesLink=readNotes?`<a href="#album-history" class="read-sleeve">${lang==='uk'?'Читати нотатки':hasPrint?'Read sleeve notes':'Read collection notes'}</a>`:'';
 const nav=(where)=>`<div class="gallery-navigation" data-photo-nav="${where}">
   <button type="button" class="round-button" data-action="photo-prev" aria-label="${e(t('previousPhoto'))}">${icon('left')}</button>
   <span data-photo-count aria-live="polite"></span>
   <button type="button" class="round-button" data-action="photo-next" aria-label="${e(t('nextPhoto'))}">${icon('right')}</button>
  </div>`;
 content.innerHTML=`<section class="pressing-gallery" aria-label="${e(copy.pressing)}">
  <div class="pressing-heading"><h4 class="gallery-set-label">${e(copy.pressing)}</h4>${notesLink}</div>
  <button type="button" class="gallery-image" data-action="photo-full" aria-label="${e(t('enlarge'))}"><span class="photo-plane"><img alt="" decoding="async"></span><span>${e(t('enlarge'))}</span></button>
  ${nav('inline')}<div class="gallery-thumbnails" role="group" aria-label="${e(copy.pressing)}">
  ${pressing.map((photo,i)=>`<button type="button" data-photo="${i}" aria-label="${e(alt(photo,'pressing',i))}" aria-pressed="false">${thumb(photo)}</button>`).join('')}
  </div><p class="photo-credit"></p></section>
  ${archive.length?`<section class="artist-archive" aria-label="${e(archiveHeading)}"><h4>${e(archiveHeading)}</h4>
   <div class="archive-strip">${archive.map((photo,i)=>`<button type="button" data-archive="${i}" aria-label="${e(copy.openArchive)}: ${e(alt(photo,'archive',i))}">${thumb(photo)}<span>${e(alt(photo,'archive',i))}</span><small>${e(photo.date||t('archiveUnknown'))}</small></button>`).join('')}</div>
   ${museumLink?`<p class="archive-exhibit">${museumLink}</p>`:''}
  </section>`:''}`;
 if(readNotes)content.querySelector('.read-sleeve').onclick=event=>{event.preventDefault();readNotes();};
 const openerButton=content.querySelector('.gallery-image');
 const inlineImg=openerButton.querySelector('img');
 const inlineCredit=content.querySelector('.pressing-gallery .photo-credit');
 const thumbButtons=[...content.querySelectorAll('[data-photo]')];
 [...content.querySelectorAll('img[data-fallback]')].forEach(img=>img.addEventListener('error',()=>{
  if(img.getAttribute('src')!==img.dataset.fallback)img.src=img.dataset.fallback;
 },{once:true}));
 function setImage(el,photo,set,i){
  const {width,height}=dims(photo),url=asset(photo.src),small=thumbPath(photo);
  el.width=width;el.height=height;el.alt=alt(photo,set,i);
  el.dataset.requested=url;el.dataset.preview='false';
  el.onerror=()=>{
   if(!small||el.dataset.requested!==url||el.getAttribute('src')===small)return;
   el.dataset.preview='true';el.src=small;
   if(el.closest('#photo-dialog'))dialog.querySelector('[data-original-status]').textContent=copy.offlinePreview;
  };
  if(el.getAttribute('src')!==url)el.src=url;
 }
 function updateNav(root,i,n){
  root.querySelector('[data-photo-count]').textContent=formatCount(i,n);
  for(const button of root.querySelectorAll('[data-action]'))button.disabled=n<2;
 }
 const usable=image=>image?.complete&&image.naturalWidth>0;
 const paintedBox=image=>{
  if(!usable(image))return null;
  const r=image.getBoundingClientRect();
  if(!r.width||!r.height)return null;
  const fit=getComputedStyle(image).objectFit;
  if(fit!=='contain'&&fit!=='scale-down')return r;
  const ratio=Math.min(r.width/image.naturalWidth,r.height/image.naturalHeight,fit==='scale-down'?1:Infinity);
  const width=image.naturalWidth*ratio,height=image.naturalHeight*ratio;
  return {left:r.left+(r.width-width)/2,top:r.top+(r.height-height)/2,width,height};
 };
 function stopPage(plane){
  pages.get(plane)?.stop();
  pages.delete(plane);
 }
 const distance=plane=>Math.min(100,Math.max(51,plane.parentElement.clientWidth*.17));
 function drag(image,x){
  const plane=image.parentElement;
  if(pages.has(plane)||reduced())return;
  if(x){
   const limit=distance(plane);
   plane.style.transform=`translateX(${limit*Math.tanh(x/limit)}px)`;
  }else if(plane.style.transform){
   plane.animate([{transform:plane.style.transform},{transform:'none'}],{id:'photo-return-drag',duration:165,easing:'ease-out'});
   plane.style.transform='';
  }
 }
 function pagePhoto(image,direction,render){
  const plane=image.parentElement;
  const current=pages.get(plane);
  const oldPlane=usable(image)&&!plane.hasAttribute('data-awaiting-photo')&&
   (Number(getComputedStyle(plane).opacity)>.52||!current?.outgoing)?plane:current?.outgoing;
  const old=oldPlane?.querySelector('img');
  const clone=old?.cloneNode(false);
  const oldStyle=oldPlane?getComputedStyle(oldPlane):null;
  const departedFrom=oldStyle?{transform:oldStyle.transform,opacity:oldStyle.opacity}:null;
  stopPage(plane);
  plane.style.transform='';
  for(const effect of plane.getAnimations())if(effect.id==='photo-return-drag')effect.cancel();
  if(!direction||reduced()||typeof plane.animate!=='function'){render();return;}
  const outgoing=clone?document.createElement('div'):null;
  const effects=[];
  let timer=0,readyDelay=0,loadTimeout=0,ended=false,ready=false,revealed=false;
  const state={outgoing,stop:()=>{
   ended=true;clearTimeout(timer);clearTimeout(readyDelay);clearTimeout(loadTimeout);
   plane.removeAttribute('data-awaiting-photo');
   for(const effect of effects)effect.cancel();
   outgoing?.remove();
   image.removeEventListener('load',loaded);image.removeEventListener('error',failed);
  }};
  const finish=()=>{if(pages.get(plane)===state)stopPage(plane);};
  const travel=distance(plane);
  let exit;
  const animate=(node,frames,id)=>{
   const effect=node.animate(frames,{id,duration:260,fill:'both',easing:'cubic-bezier(.27,.44,.49,.94)'});
   effects.push(effect);return effect;
  };
  if(outgoing){
   outgoing.className='photo-plane photo-outgoing';outgoing.setAttribute('aria-hidden','true');outgoing.inert=true;
   clone.removeAttribute('id');clone.alt='';outgoing.append(clone);plane.after(outgoing);
   // Hold the actual previous frame until the replacement has been decoded.
   exit=animate(outgoing,[departedFrom,{offset:.86,opacity:Math.min(.4,Number(departedFrom.opacity))},
    {transform:`translateX(${-direction*(travel+26)}px)`,opacity:0}],'photo-page-out');
   exit.pause();exit.currentTime=0;
  }
  plane.setAttribute('data-awaiting-photo','');
  pages.set(plane,state);
  function reveal(){
   if(ended||revealed||pages.get(plane)!==state)return;
   revealed=true;
   if(reduced()){finish();return;}
   plane.removeAttribute('data-awaiting-photo');
   const effect=animate(plane,[{transform:`translateX(${direction*travel}px)`,opacity:.24},{transform:'none',opacity:1}],'photo-page-in');
   // Both planes share a single timeline, even after a slow load or a reversal.
   if(exit)exit.startTime=effect.startTime=document.timeline.currentTime;
   effect.onfinish=finish;timer=setTimeout(finish,345);
  }
  function loaded(){
   if(ended||ready||!usable(image))return;
   ready=true;clearTimeout(loadTimeout);
   const displayed=()=>{clearTimeout(readyDelay);reveal();};
   // A decode failure or a suspended animation timeline must not hold the viewer.
   readyDelay=setTimeout(reveal,375);
   if(typeof image.decode==='function')image.decode().then(displayed,displayed);else displayed();
  }
  function failed(){if(ended||ready)return;clearTimeout(loadTimeout);loadTimeout=setTimeout(()=>{
   if(!usable(image)&&!image.complete){loadTimeout=setTimeout(reveal,2200);return;}
   if(!ready){ready=true;reveal();}
  },90);}
  image.addEventListener('load',loaded);image.addEventListener('error',failed);
  render();loaded();
  if(!ready)loadTimeout=setTimeout(()=>{if(!ready){ready=true;reveal();}},4500);
 }
 function stopLift(){
  if(!lift)return;
  clearTimeout(lift.timer);lift.node?.remove();
  for(const effect of lift.effects)effect.cancel();
  dialog.removeAttribute('data-lifting');
  lift=null;
 }
 function expectedFit(plane,image,source){
  const area=plane.getBoundingClientRect();
  const width=Number(image.getAttribute('width'))||source.naturalWidth;
  const height=Number(image.getAttribute('height'))||source.naturalHeight;
  const ratio=Math.min(1,area.width/width,area.height/height),w=width*ratio,h=height*ratio;
  return {left:area.left+(area.width-w)/2,top:area.top+(area.height-h)/2,width:w,height:h};
 }
 function liftPhoto(from,to,{reverse=false,onfinish=()=>{}}={}){
  const plane=dialog.querySelector('.gallery-stage .photo-plane:not(.photo-outgoing)');
  const fromBox=paintedBox(from),source=fromBox?from.cloneNode(false):null;
  const toBox=paintedBox(to)||(!reverse&&fromBox?expectedFit(plane,to,from):null);
  stopLift();
  const fromVisible=fromBox&&fromBox.top+fromBox.height>0&&fromBox.top<innerHeight;
  const toVisible=toBox&&toBox.top+toBox.height>0&&toBox.top<innerHeight;
  const matched=fromVisible&&toVisible&&Math.abs(Math.log((fromBox.width/fromBox.height)/(toBox.width/toBox.height)))<.24;
  const effects=[];
  const duration=reverse?235:350,easing='cubic-bezier(.34,.04,.22,1)';
  let node=null;
  const play=(el,keyframes,id)=>{const a=el.animate(keyframes,{id,duration,easing,fill:'both'});effects.push(a);return a;};
  if(matched){
   const imageNode=source;imageNode.removeAttribute('style');imageNode.alt='';
   const base=toBox;
   node=document.createElement('div');node.className='gallery-lift';node.inert=true;node.setAttribute('aria-hidden','true');
   Object.assign(node.style,{left:base.left+'px',top:base.top+'px',width:base.width+'px',height:base.height+'px'});
   node.append(imageNode);dialog.append(node);dialog.setAttribute('data-lifting','');
   const start=`translate3d(${fromBox.left-base.left}px,${fromBox.top-base.top}px,0) scale(${fromBox.width/base.width},${fromBox.height/base.height})`;
   const frame=[{transform:start,opacity:1}];
   if(!reverse&&Math.abs(fromBox.top-base.top)<30&&Math.abs(fromBox.width-base.width)<50)
    frame.push({transform:'translate3d(-4px,-12px,0) scale(1.025)',offset:.72,opacity:1});
   frame.push({transform:'none',opacity:1});
   play(node,frame,reverse?'photo-return':'photo-lift');
   play(plane,reverse?[{opacity:0},{opacity:0}]:[{opacity:0,offset:0},{opacity:0,offset:.60},{opacity:1,offset:1}],'photo-lift-surface');
  }else{
   play(plane,reverse?[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.965)'}]
    :[{opacity:.25,transform:'translateY(12px) scale(.96)'},{opacity:1,transform:'none'}],reverse?'photo-return-fallback':'photo-lift-fallback');
  }
  play(plane.parentElement,reverse?[{backgroundColor:'#171a14'},{backgroundColor:'transparent'}]
    :[{backgroundColor:'transparent'},{backgroundColor:'#171a14'}],'photo-stage-veil');
  play(dialog,reverse?[{backgroundColor:'#131610'},{backgroundColor:'rgba(19,22,16,.22)'}]
    :[{backgroundColor:'rgba(19,22,16,.22)'},{backgroundColor:'#131610'}],'photo-veil');
  for(const el of [dialog.querySelector('.photo-top'),dialog.querySelector('.gallery-viewer-kit')])
   play(el,reverse?[{opacity:1},{opacity:0}]:[{opacity:0,offset:0},{opacity:.44,offset:.46},{opacity:1,offset:1}],'photo-kit');
  const finish=()=>{if(lift?.effects!==effects)return;stopLift();onfinish();};
  lift={node,effects,timer:setTimeout(finish,duration+85)};
  effects[0].onfinish=finish;
 }
 function closeViewer(){
  if(!dialog.open||closing)return;
  if(reduced()||typeof dialog.animate!=='function'){stopLift();dialog.close();return;}
  const image=dialog.querySelector('.gallery-stage .photo-plane:not(.photo-outgoing) img');
  const originImage=opener?.querySelector('.photo-plane:not(.photo-outgoing) img, :scope > img, picture img');
  const exiting=lift?.node?.querySelector('img')||image;
  const reverse=gesture?.scale===1&&(opener===openerButton||openedIndex===index);
  stopPage(image.parentElement);
  closing=true;dialog.setAttribute('data-gallery-closing','');
  liftPhoto(exiting,reverse?originImage:null,{reverse:true,onfinish:()=>{
   closing=null;dialog.removeAttribute('data-gallery-closing');if(dialog.open)dialog.close();
  }});
 }
 function updatePressing(i,direction=0){
  const changed=pressingIndex!==i;pressingIndex=i;
  const photo=pressing[i];
  if(changed||!inlineImg.getAttribute('src'))pagePhoto(inlineImg,direction,()=>setImage(inlineImg,photo,'pressing',i));
  inlineCredit.innerHTML=credits(photo,'pressing');
  updateNav(content.querySelector('[data-photo-nav="inline"]'),i,pressing.length);
  const thumb=thumbButtons[i],strip=thumb.parentElement;
  const left=thumb.getBoundingClientRect().left-strip.getBoundingClientRect().left;
  if(changed&&(left<5||left+thumb.offsetWidth>strip.clientWidth-5)){
   strip.scrollBy({left:left+(thumb.offsetWidth-strip.clientWidth)/2,behavior:reduced()?'instant':'smooth'});
  }
  thumbButtons.forEach((b,j)=>{b.classList.toggle('selected',i===j);b.setAttribute('aria-pressed',String(i===j));});
 }
 function buildViewer(){
  dialog.classList.add('gallery-viewer');
  dialog.setAttribute('aria-label',copy.viewer);
  dialog.innerHTML=`<div class="photo-top">
    <div><strong data-photo-set></strong><span>${e(record.artist)} — ${e(record.title)}</span></div>
    ${mode==='pressing'?notesLink:''}
    <button type="button" class="icon-button" data-action="photo-close"  aria-label="${e(t('close'))}">${icon('close')}</button>
   </div>
   <div class="full-photo gallery-stage" tabindex="0" role="group" aria-label="${e(copy.viewer)}" aria-description="${e(copy.keyboard)}"><div class="photo-plane"><img alt="" draggable="false"></div></div>
   <div class="gallery-viewer-kit">
    ${nav('viewer')}
    <div class="gallery-photo-meta">
     <p class="photo-credit"></p><span data-photo-size></span>
     <button type="button" data-photo-original hidden>${e(copy.larger)}</button>
     <span data-original-status role="status"></span>
    </div>
   </div>`;
  const stage=dialog.querySelector('.gallery-stage');
  const image=stage.querySelector('img');
  gesture=wirePhotoViewer(stage,image,{onSwipe:navigateViewer,onDrag:x=>{
   if(sets[mode].length>1)drag(image,x);
  }});
  const readButton=dialog.querySelector('.read-sleeve');
  if(readButton)readButton.onclick=event=>{
   event.preventDefault();
   opener=null;
   dialog.close();
   readNotes();
  };
  stage.addEventListener('pointerdown',()=>{if(!closing)stopLift();});
  image.addEventListener('load',()=>{if(image.naturalWidth)dialog.querySelector('[data-photo-size]').textContent=`${image.naturalWidth} × ${image.naturalHeight} px`;});
  dialog.querySelector('[data-action="photo-close"]').onclick=closeViewer;
  dialog.querySelector('[data-action="photo-prev"]').onclick=()=>navigateViewer(-1);
  dialog.querySelector('[data-action="photo-next"]').onclick=()=>navigateViewer(1);
  dialog.querySelector('[data-photo-original]').onclick=loadOriginal;
 }
 function refreshViewer(direction=0){
  request++;
  const list=sets[mode],photo=list[index],size=dims(photo);
  dialog.querySelector('[data-photo-set]').textContent=mode==='archive'?archiveHeading:copy.pressing;
  updateNav(dialog.querySelector('[data-photo-nav="viewer"]'),index,list.length);
  dialog.querySelector('.gallery-photo-meta').scrollTop=0;
  dialog.querySelector('.photo-credit').innerHTML=credits(photo,mode);
  dialog.querySelector('[data-original-status]').textContent='';
  dialog.querySelector('[data-photo-size]').textContent=`${size.width} × ${size.height} px`;
  const original=dialog.querySelector('[data-photo-original]');
  original.disabled=false;
  original.hidden=!originalPath(photo);
  const image=dialog.querySelector('.gallery-stage .photo-plane:not(.photo-outgoing) img');
  pagePhoto(image,direction,()=>{gesture.reset();setImage(image,photo,mode,index);});
 }
 function originalPath(photo){
  const local=photo.highResSrc;
  if(local&&/^\/(?:archive|gallery|originals)\//.test(local))return asset(local);
  const url=safeUrl(photo.originalUrl||'');
  return /^https?:\/\//i.test(url)?url:'';
 }
 async function loadOriginal(){
  const photo=sets[mode][index],url=originalPath(photo);
  if(!url)return;
  const id=++request;
  const button=dialog.querySelector('[data-photo-original]'),status=dialog.querySelector('[data-original-status]');
  button.disabled=true;status.textContent=copy.loading;
  const image=new Image();image.referrerPolicy='no-referrer';image.src=url;
  try{
   await image.decode();
   if(request!==id||!dialog.open)return;
   const displayed=dialog.querySelector('.gallery-stage .photo-plane:not(.photo-outgoing) img');
   displayed.referrerPolicy='no-referrer';displayed.dataset.preview='false';
   displayed.width=image.naturalWidth;displayed.height=image.naturalHeight;displayed.src=url;
   status.textContent='';if(document.activeElement===button)dialog.querySelector('.gallery-stage').focus({preventScroll:true});button.hidden=true;
  }catch{
   if(request!==id||!dialog.open)return;
   status.textContent=copy.largerError;button.disabled=false;
  }
 }
 function navigateViewer(delta){
  if(!dialog.open||closing)return;
  const list=sets[mode];
  if(list.length<2)return;
  index=nextIndex(index,delta,list.length);
  if(mode==='pressing')updatePressing(index);
  stopLift();refreshViewer(delta);
 }
 function open(set,i,origin,pointer){
  request++;stopLift();closing=null;
  mode=set;index=i;openedIndex=i;opener=origin;
  dialog.removeAttribute('data-gallery-closing');
  gesture?.destroy();
  buildViewer();refreshViewer();
  dialog.toggleAttribute('data-pointer-open',pointer);dialog.showModal();
  const stage=dialog.querySelector('.gallery-stage');
  (pointer?stage:dialog.querySelector('[data-action="photo-close"]')).focus({preventScroll:true});
  if(!reduced()&&typeof dialog.animate==='function'){
   const displayed=stage.querySelector('img'),source=origin?.querySelector('.photo-plane:not(.photo-outgoing) img, :scope > img, picture img');
   // The viewer may already have the exact decoded source in its inline preview.
   liftPhoto(source,displayed);
  }
 }
 function close(){
  if(!installed||dialog.open)return;
  stopLift();closing=null;dialog.removeAttribute('data-pointer-open');dialog.removeAttribute('data-gallery-closing');
  const plane=dialog.querySelector('.gallery-stage .photo-plane:not(.photo-outgoing)');if(plane)stopPage(plane);
  request++;
  gesture?.destroy();gesture=null;
  if(content.closest('dialog')?.open)opener?.focus({preventScroll:true});
 }
 function key(event){
  if(!dialog.open||event.ctrlKey||event.metaKey||event.altKey)return;
  dialog.removeAttribute('data-pointer-open');
  if(closing)return;
  const {key}=event;
  const isStage=event.target===dialog.querySelector('.gallery-stage');
  if(['+','=','-','0'].includes(key)){
   event.preventDefault();stopLift();
   if(key==='0')gesture.reset(true);else if(key==='-')gesture.zoomOut();else gesture.zoomIn();
  }else if(isStage&&gesture?.scale>1&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key)){
   event.preventDefault();gesture.shift(key==='ArrowLeft'?65:key==='ArrowRight'?-65:0,key==='ArrowUp'?65:key==='ArrowDown'?-65:0);
  }else if(key==='ArrowLeft'||key==='ArrowRight'){event.preventDefault();navigateViewer(key==='ArrowLeft'?-1:1);}
 }
 dialog.onclose=close;
 dialog.oncancel=event=>{event.preventDefault();closeViewer();};
 dialog.onkeydown=key;
 openerButton.onclick=event=>open('pressing',pressingIndex,openerButton,event.detail>0);
 content.querySelector('[data-action="photo-prev"]').onclick=()=>updatePressing(nextIndex(pressingIndex,-1,pressing.length),-1);
 content.querySelector('[data-action="photo-next"]').onclick=()=>updatePressing(nextIndex(pressingIndex,1,pressing.length),1);
 for(const b of thumbButtons)b.onclick=()=>{const next=Number(b.dataset.photo);updatePressing(next,Math.sign(next-pressingIndex));};
 for(const b of content.querySelectorAll('[data-archive]'))b.onclick=event=>open('archive',Number(b.dataset.archive),b,event.detail>0);
 let previewTouch=null;
 openerButton.addEventListener('touchstart',event=>{
  previewTouch=event.touches.length===1&&pressing.length>1?{x:event.touches[0].clientX,y:event.touches[0].clientY}:null;
 },{passive:true});
 openerButton.addEventListener('touchmove',event=>{
  if(!previewTouch||event.touches.length!==1){drag(inlineImg,0);return;}
  const dx=event.touches[0].clientX-previewTouch.x,dy=event.touches[0].clientY-previewTouch.y;
  if(Math.abs(dx)>Math.abs(dy)*1.3)drag(inlineImg,dx);
 },{passive:true});
 openerButton.addEventListener('touchend',event=>{
  if(!previewTouch||event.changedTouches.length!==1)return;
  const touch=event.changedTouches[0],x=touch.clientX-previewTouch.x,y=touch.clientY-previewTouch.y;
  previewTouch=null;if(Math.abs(x)>42&&Math.abs(x)>Math.abs(y)*1.3){event.preventDefault();updatePressing(nextIndex(pressingIndex,x<0?1:-1,pressing.length),x<0?1:-1);}
  else drag(inlineImg,0);
 });
 openerButton.addEventListener('touchcancel',()=>{previewTouch=null;drag(inlineImg,0);});
 updatePressing(0);
 const dispose=()=>{
  installed=false;request++;gesture?.destroy();
  stopLift();closing=null;dialog.removeAttribute('data-pointer-open');dialog.removeAttribute('data-gallery-closing');
  const plane=dialog.querySelector('.gallery-stage .photo-plane:not(.photo-outgoing)');if(plane)stopPage(plane);
  for(const plane of pages.keys())stopPage(plane);
  dialog.onclose=dialog.oncancel=dialog.onkeydown=null;
 };
 dispose.openPressing=(number,origin,pointer=false)=>{
  if(!installed||!Number.isInteger(number)||!pressing[number])return false;
  updatePressing(number);open('pressing',number,origin||openerButton,pointer);return true;
 };
 return dispose;
}
