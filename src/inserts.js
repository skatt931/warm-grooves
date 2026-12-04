import {focusableSectionForRatio} from './navigation.js';
import {animateDetailDisclosures} from './detail-disclosure.js';
import {wireTrackChoices} from './track-motion.js';
import {reduced} from './experience.js';
import './release-flow.css';

const cleanupByDialog=new WeakMap();

// Read the layout position rather than a section's temporary reveal transform.
function sectionTop(dialog,section){
 let offset=0,node=section;
 for(;node&&node!==dialog;node=node.offsetParent)offset+=node.offsetTop;
 if(node===dialog)return offset;
 return dialog.scrollTop+section.getBoundingClientRect().top-dialog.getBoundingClientRect().top-dialog.clientTop;
}

export function arrangeInserts(dialog,lang){
 cleanupByDialog.get(dialog)?.();
 const cleanupDisclosures=animateDetailDisclosures(dialog);
 const article=dialog.querySelector('.record-story');
 const wrap=(nodes,id)=>{const section=document.createElement('section');section.className='album-insert';section.id=id;nodes[0].before(section);nodes.forEach(n=>section.append(n));return section;};
 const historyHeading=article.querySelector('h3');
 const history=wrap([historyHeading,article.querySelector('.summary'),...article.querySelectorAll('.story-note')],'album-history');
 const tracks=wrap([article.querySelector('.track-heading'),article.querySelector('.tracklist')],'album-tracks');
 const sources=article.querySelector('.source-links');sources.classList.add('album-insert');
 const gallery=dialog.querySelector('.release-gallery');gallery.id='album-photos';gallery.classList.add('album-insert','photo-insert');
 article.insertBefore(gallery,tracks);
 const cleanupTracks=wireTrackChoices(tracks,dialog,lang);
 const navigation=document.createElement('nav');navigation.className='insert-nav';navigation.setAttribute('aria-label',lang==='uk'?'Розділи альбому':'Album sections');
 const sections=[[history,lang==='uk'?'Історія':'Story'],[gallery,lang==='uk'?'Фото':'Photos'],[tracks,lang==='uk'?'Треки':'Tracks']];
 const setCurrent=id=>{for(const b of navigation.children){if(b.dataset.section===id)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');}};
 const top=dialog.querySelector('.detail-top');
 const chrome=document.createElement('div');chrome.className='detail-chrome';
 top.before(chrome);chrome.append(top,navigation);
 let frame=0,flight=null,flightTimer=0;
 const dropFlight=()=>{clearTimeout(flightTimer);flight=null;};
 const readCurrent=()=>{
  if(flight){
   setCurrent(flight.id);
   if(Math.abs(dialog.scrollTop-flight.destination)<=2)dropFlight();
   return;
  }
  const max=dialog.scrollHeight-dialog.clientHeight;
  const marker=dialog.scrollTop+chrome.offsetHeight+22;
  const positions=sections.map(([section])=>[section.id,sectionTop(dialog,section)]);
  const atEnd=max>0&&dialog.scrollTop>=max-2;
  setCurrent(atEnd?tracks.id:focusableSectionForRatio(positions,marker));
 };
 const onScroll=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;readCurrent();});};
 for(const [section,label]of sections){
  const button=document.createElement('button');
  button.type='button';button.textContent=label;button.dataset.section=section.id;button.setAttribute('aria-controls',section.id);section.tabIndex=-1;
  const heading=section.querySelector(':scope > h3');
  if(heading){heading.id=section.id+'-heading';section.setAttribute('aria-labelledby',heading.id);}
  button.onclick=()=>{
   dropFlight();
   const margin=chrome.offsetHeight+10;
   const destination=Math.max(0,Math.min(sectionTop(dialog,section)-margin,dialog.scrollHeight-dialog.clientHeight));
   setCurrent(section.id);section.focus({preventScroll:true});
   const smooth=!reduced()&&Math.abs(destination-dialog.scrollTop)>2;
   if(smooth){
    flight={id:section.id,destination};
    flightTimer=setTimeout(()=>{dropFlight();onScroll();},1000);
   }
   dialog.scrollTo({top:destination,behavior:smooth?'smooth':'instant'});
  };
  navigation.append(button);
 }
 const interrupt=()=>{if(flight){dropFlight();onScroll();}};
 const keyboardInterrupt=event=>{
  if(['PageUp','PageDown','ArrowUp','ArrowDown','Home','End',' '].includes(event.key))interrupt();
 };
 const updateRail=()=>{
  dialog.style.setProperty('--detail-top-height',(top.offsetHeight||chrome.offsetHeight)+'px');
  dialog.style.setProperty('--detail-nav-height',chrome.offsetHeight+'px');
  onScroll();
 };
 const sizeObserver=new ResizeObserver(updateRail);sizeObserver.observe(chrome);sizeObserver.observe(article);
 dialog.addEventListener('scroll',onScroll,{passive:true});
 dialog.addEventListener('wheel',interrupt,{passive:true});dialog.addEventListener('touchstart',interrupt,{passive:true});
 dialog.addEventListener('keydown',keyboardInterrupt);updateRail();
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('insert-visible');observer.unobserve(entry.target);}},{root:dialog,threshold:.05});
 [history,tracks,sources,gallery].forEach(section=>{section.classList.add('insert-awaiting');observer.observe(section);});
 const onClose=()=>{if(!dialog.open)cleanup();};
 const cleanup=()=>{
  observer.disconnect();sizeObserver.disconnect();
  dialog.removeEventListener('scroll',onScroll);dialog.removeEventListener('close',onClose);
  dialog.removeEventListener('wheel',interrupt);dialog.removeEventListener('touchstart',interrupt);dialog.removeEventListener('keydown',keyboardInterrupt);
  cancelAnimationFrame(frame);dropFlight();cleanupTracks();cleanupDisclosures();cleanupByDialog.delete(dialog);
 };
 cleanupByDialog.set(dialog,cleanup);
 dialog.addEventListener('close',onClose);
}
