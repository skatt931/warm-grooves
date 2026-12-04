import {escapeHtml as e,safeUrl,nextIndex} from './catalogue.js';
import {wirePhotoViewer} from './photo-gestures.js';
import {reduced} from './experience.js';

const labels={
 uk:{pressing:'Фото мого видання',openArchive:'Відкрити архівне фото',viewer:'Перегляд фото',source:'Відкрити джерело',larger:'Завантажити оригінал',largerError:'Більше зображення недоступне. Залишився локальний знімок.',loading:'Завантаження оригіналу…',offlinePreview:'Офлайн-мініатюра. Більший файл доступний після завантаження.',zoomIn:'Збільшити',zoomOut:'Зменшити',fit:'Вмістити',zoom:'Масштаб фото'},
 en:{pressing:'Photos of my pressing',openArchive:'Open archive photo',viewer:'Photo viewer',source:'Open source',larger:'Load original',largerError:'The larger image is unavailable. The local image is still shown.',loading:'Loading original…',offlinePreview:'Offline thumbnail. Load the larger file when it is available.',zoomIn:'Zoom in',zoomOut:'Zoom out',fit:'Fit',zoom:'Photo zoom'}
};
const ext=(url,text)=>{
 const href=safeUrl(url||'');
 return /^https?:\/\//i.test(href)?`<a href="${e(href)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>`:'';
};
const dims=photo=>({width:Number(photo.width)||600,height:Number(photo.height)||600});
const formatCount=(i,n)=>`${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}`;

export function mountGallery({content,dialog,record,pressing,archive,lang,t,icon,asset}){
 const copy=labels[lang]||labels.en;
 const sets={pressing,archive};
 let installed=true,pressingIndex=0,mode='pressing',index=0,opener=null,gesture=null,request=0,closing=null;
 const photoMotion=new WeakMap();
 const sourceLink=(photo,set)=>ext(set==='archive'?photo.source||photo.page:photo.releaseUrl||record.url||photo.source,copy.source);
 function credits(photo,set){
  if(set==='pressing'){
   const lead=photo.credit?(ext(photo.creditUrl||photo.source,photo.credit)||e(photo.credit)):e(t('photoCredit'));
   return [lead,sourceLink(photo,set)].filter(Boolean).join(' · ');
  }
  const license=ext(photo.licenseUrl,photo.license)||e(photo.license||'');
  const provenance=ext(photo.source||photo.page,'Wikimedia Commons');
  const line=[e(photo.author||''),license,provenance].filter(Boolean).join(' · ');
  return `<strong>${e(photo.caption||record.artist)}</strong><br>${e(t('archiveDate'))}: ${e(photo.date||t('archiveUnknown'))}${line?`<br>${line}`:''}`;
 }
 function alt(photo,set,i){
  return set==='archive'&&photo.caption?photo.caption:`${record.artist} — ${record.title} · ${t('photo')} ${i+1}`;
 }
 const thumbPath=photo=>/^\/(?:gallery|archive|covers)\//.test(photo.src)&&!import.meta.env.DEV?
  asset(photo.thumb||`/thumbs${photo.src}`):'';
 const thumb=(photo)=>{
  const fallback=asset(photo.src);
  const src=thumbPath(photo)||fallback;
  return `<img src="${e(src)}" data-fallback="${e(fallback)}" alt="" loading="lazy" decoding="async" width="160" height="160">`;
 };
 const nav=(where)=>`<div class="gallery-navigation" data-photo-nav="${where}">
   <button type="button" class="round-button" data-action="photo-prev" aria-label="${e(t('previousPhoto'))}">${icon('left')}</button>
   <span data-photo-count aria-live="polite"></span>
   <button type="button" class="round-button" data-action="photo-next" aria-label="${e(t('nextPhoto'))}">${icon('right')}</button>
  </div>`;
 content.innerHTML=`<section class="pressing-gallery" aria-label="${e(copy.pressing)}">
  <h4 class="gallery-set-label">${e(copy.pressing)}</h4>
  <button type="button" class="gallery-image" data-action="photo-full" aria-label="${e(t('enlarge'))}"><img alt="" decoding="async"><span>${e(t('enlarge'))}</span></button>
  ${nav('inline')}<div class="gallery-thumbnails" role="group" aria-label="${e(copy.pressing)}">
  ${pressing.map((photo,i)=>`<button type="button" data-photo="${i}" aria-label="${e(alt(photo,'pressing',i))}" aria-pressed="false">${thumb(photo)}</button>`).join('')}
  </div><p class="photo-credit"></p></section>
  ${archive.length?`<section class="artist-archive" aria-label="${e(t('archive'))}"><h4>${e(t('archive'))}</h4>
   <div class="archive-strip">${archive.map((photo,i)=>`<button type="button" data-archive="${i}" aria-label="${e(copy.openArchive)}: ${e(alt(photo,'archive',i))}">${thumb(photo)}<span>${e(alt(photo,'archive',i))}</span><small>${e(photo.date||t('archiveUnknown'))}</small></button>`).join('')}</div>
  </section>`:''}`;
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
 function softenPhoto(image){
  photoMotion.get(image)?.effect?.cancel();
  const state={effect:null};
  photoMotion.set(image,state);
  if(reduced()||typeof image.animate!=='function')return;
  // Wait for this frame to decode, not for the previous frame or the next tap.
  image.decode?.().then(()=>{
   if(photoMotion.get(image)!==state||!image.isConnected||!installed||reduced())return;
   state.effect=image.animate([{opacity:.55},{opacity:1}],{
    duration:160,easing:'cubic-bezier(.22,.75,.2,1)'
   });
  },()=>{});
 }
 function closeViewer(){
  if(!dialog.open||closing)return;
  if(reduced()||typeof dialog.animate!=='function'){dialog.close();return;}
  const effect=dialog.animate([{opacity:1},{opacity:0}],{duration:135,easing:'ease-in',fill:'forwards'});
  const finish=()=>{
   if(closing?.effect!==effect)return;
   clearTimeout(closing.timer);closing=null;
   if(dialog.open)dialog.close();
   effect.cancel();
  };
  closing={effect,timer:setTimeout(finish,190)};
  effect.onfinish=finish;
 }
 function updatePressing(i,animate=false){
  const changed=pressingIndex!==i;pressingIndex=i;
  const photo=pressing[i];
  setImage(inlineImg,photo,'pressing',i);inlineCredit.innerHTML=credits(photo,'pressing');
  if(animate&&changed)softenPhoto(inlineImg);
  updateNav(content.querySelector('[data-photo-nav="inline"]'),i,pressing.length);
  thumbButtons.forEach((b,j)=>{b.classList.toggle('selected',i===j);b.setAttribute('aria-pressed',String(i===j));});
 }
 function buildViewer(){
  dialog.classList.add('gallery-viewer');
  dialog.setAttribute('aria-label',copy.viewer);
  dialog.innerHTML=`<div class="photo-top">
    <div><strong data-photo-set></strong><span>${e(record.artist)} — ${e(record.title)}</span></div>
    <button type="button" class="icon-button" data-action="photo-close" aria-label="${e(t('close'))}">${icon('close')}</button>
   </div>
   <div class="full-photo gallery-stage" tabindex="0" role="group" aria-label="${e(copy.viewer)}"><img alt="" draggable="false"></div>
   <div class="gallery-viewer-kit">
    ${nav('viewer')}
    <div class="gallery-zoom" role="group" aria-label="${e(copy.zoom)}">
     <button type="button" data-zoom="out" class="round-button" aria-label="${e(copy.zoomOut)}">−</button>
     <button type="button" data-zoom="fit" class="gallery-fit">${e(copy.fit)}</button>
     <button type="button" data-zoom="in" class="round-button" aria-label="${e(copy.zoomIn)}">+</button>

    </div>

    <div class="gallery-photo-meta">
     <p class="photo-credit"></p><span data-photo-size></span>
     <button type="button" data-photo-original hidden>${e(copy.larger)}</button>
     <span data-original-status role="status"></span>
    </div>
   </div>`;
  const stage=dialog.querySelector('.gallery-stage');
  const image=stage.querySelector('img');
  gesture=wirePhotoViewer(stage,image,{onSwipe:navigateViewer,onTransform:({scale})=>{
   for(const name of ['out','fit'])dialog.querySelector(`[data-zoom="${name}"]`).setAttribute('aria-disabled',String(scale<=1.001));
   dialog.querySelector('[data-zoom="in"]').setAttribute('aria-disabled',String(scale>=3.999));
  }});
  image.addEventListener('load',()=>{if(image.naturalWidth)dialog.querySelector('[data-photo-size]').textContent=`${image.naturalWidth} × ${image.naturalHeight} px`;});
  dialog.querySelector('[data-action="photo-close"]').onclick=closeViewer;
  dialog.querySelector('[data-action="photo-prev"]').onclick=()=>navigateViewer(-1);
  dialog.querySelector('[data-action="photo-next"]').onclick=()=>navigateViewer(1);
  const zooms={in:()=>gesture.zoomIn(),out:()=>gesture.zoomOut(),fit:()=>gesture.reset(true)};
  dialog.querySelectorAll('[data-zoom]').forEach(button=>button.onclick=()=>{
   if(button.getAttribute('aria-disabled')!=='true')zooms[button.dataset.zoom]();
  });
  dialog.querySelector('[data-photo-original]').onclick=loadOriginal;
 }
 function refreshViewer(animate=false){
  request++;
  gesture.reset();
  const list=sets[mode],photo=list[index],size=dims(photo);
  dialog.querySelector('[data-photo-set]').textContent=mode==='archive'?t('archive'):copy.pressing;
  updateNav(dialog.querySelector('[data-photo-nav="viewer"]'),index,list.length);
  dialog.querySelector('.photo-credit').innerHTML=credits(photo,mode);
  dialog.querySelector('[data-original-status]').textContent='';
  dialog.querySelector('[data-photo-size]').textContent=`${size.width} × ${size.height} px`;
  const original=dialog.querySelector('[data-photo-original]');
  original.disabled=false;
  original.hidden=!originalPath(photo);
  const image=dialog.querySelector('.gallery-stage img');
  setImage(image,photo,mode,index);
  if(animate)softenPhoto(image);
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
   const displayed=dialog.querySelector('.gallery-stage img');
   displayed.referrerPolicy='no-referrer';displayed.dataset.preview='false';
   displayed.width=image.naturalWidth;displayed.height=image.naturalHeight;displayed.src=url;
   status.textContent='';if(document.activeElement===button)dialog.querySelector('[data-zoom="in"]').focus({preventScroll:true});button.hidden=true;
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
  refreshViewer(true);
 }
 function open(set,i,origin){
  request++;
  mode=set;index=i;opener=origin;
  gesture?.destroy();
  buildViewer();refreshViewer();dialog.showModal();
  dialog.querySelector('[data-action="photo-close"]').focus({preventScroll:true});
 }
 function close(){
  if(!installed||dialog.open)return;
  if(closing){clearTimeout(closing.timer);closing.effect.cancel();closing=null;}
  request++;
  gesture?.destroy();gesture=null;
  if(content.closest('dialog')?.open)opener?.focus({preventScroll:true});
 }
 function key(event){
  if(!dialog.open||event.ctrlKey||event.metaKey||event.altKey)return;
  const {key}=event;
  const isStage=event.target===dialog.querySelector('.gallery-stage');
  if(['+','=','-','0'].includes(key)){
   event.preventDefault();
   if(key==='0')gesture.reset();else if(key==='-')gesture.zoomOut();else gesture.zoomIn();
  }else if(isStage&&gesture?.scale>1&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key)){
   event.preventDefault();gesture.shift(key==='ArrowLeft'?65:key==='ArrowRight'?-65:0,key==='ArrowUp'?65:key==='ArrowDown'?-65:0);
  }else if(key==='ArrowLeft'||key==='ArrowRight'){event.preventDefault();navigateViewer(key==='ArrowLeft'?-1:1);}
 }
 dialog.onclose=close;
 dialog.oncancel=event=>{event.preventDefault();closeViewer();};
 dialog.onkeydown=key;
 openerButton.onclick=()=>open('pressing',pressingIndex,openerButton);
 content.querySelector('[data-action="photo-prev"]').onclick=()=>updatePressing(nextIndex(pressingIndex,-1,pressing.length),true);
 content.querySelector('[data-action="photo-next"]').onclick=()=>updatePressing(nextIndex(pressingIndex,1,pressing.length),true);
 for(const b of thumbButtons)b.onclick=()=>updatePressing(Number(b.dataset.photo),true);
 for(const b of content.querySelectorAll('[data-archive]'))b.onclick=()=>open('archive',Number(b.dataset.archive),b);
 let previewTouch=null;
 openerButton.addEventListener('touchstart',event=>{
  previewTouch=event.touches.length===1?{x:event.touches[0].clientX,y:event.touches[0].clientY}:null;
 },{passive:true});
 openerButton.addEventListener('touchend',event=>{
  if(!previewTouch||event.changedTouches.length!==1)return;
  const touch=event.changedTouches[0],x=touch.clientX-previewTouch.x,y=touch.clientY-previewTouch.y;
  previewTouch=null;if(Math.abs(x)>42&&Math.abs(x)>Math.abs(y)*1.3){event.preventDefault();updatePressing(nextIndex(pressingIndex,x<0?1:-1,pressing.length),true);}
 });
 openerButton.addEventListener('touchcancel',()=>{previewTouch=null;});
 updatePressing(0);
 const dispose=()=>{
  installed=false;request++;gesture?.destroy();
  if(closing){clearTimeout(closing.timer);closing.effect.cancel();closing=null;}
  dialog.onclose=dialog.oncancel=dialog.onkeydown=null;
 };
 dispose.openPressing=(number,origin)=>{
  if(!installed||!Number.isInteger(number)||!pressing[number])return false;
  updatePressing(number);open('pressing',number,origin||openerButton);return true;
 };
 return dispose;
}
