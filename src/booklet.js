import {escapeHtml as e,safeUrl} from './catalogue.js';
import {dossiers} from './editorial-data.js';

const mediaLabels={
 'studio-audio':{uk:'Студійний запис',en:'Studio audio'},
 'live-video':{uk:'Виконання наживо',en:'Live performance'},
 archive:{uk:'Архів',en:'Archive'}
};
const ui={
 uk:{label:'Вкладка з конверта',open:'Розгорнути буклет',look:'01 / Роздивись конверт',studio:'02 / Зазирни за лаштунки',listen:'03 / Постав голку'},
 en:{label:'From inside the sleeve',open:'Unfold the booklet',look:'01 / Look at the sleeve',studio:'02 / Go behind the sessions',listen:'03 / Drop the needle'}
};
function urlOf(value) {
 try { const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u:null; }
 catch { return null; }
}

export function genericMediaSearch(url) {
 const u=urlOf(url?.replaceAll?.('&amp;','&')??url);
 if(!u)return false;
 let pathname=u.pathname.toLowerCase();
 try { pathname=decodeURIComponent(pathname); } catch { /* an invalid path is not a useful search */ }
 if(['www.youtube.com','youtube.com','m.youtube.com'].includes(u.hostname))return pathname==='/results'||pathname==='/results/';
 if(u.hostname!=='commons.wikimedia.org')return false;
 const title=u.searchParams.get('title')?.toLowerCase()||'';
 return /(?:^|\/)special:(?:mediasearch|search)(?:\/|$)/.test(pathname)||
  ['special:mediasearch','special:search'].includes(title)||pathname==='/w/index.php'&&u.searchParams.has('search');
}

// The catalogue generator currently emits whole list rows consisting of search URLs.
// Clean those rows and their orphaned labels while leaving genuine sources intact.
export function stripGenericMediaSearch(markdown) {
 if(typeof markdown!=='string')return markdown;
 const parts=markdown.split(/\n\s*\n/g);
 const output=[];
 let changed=false;
 for(const part of parts) {
  let removed=false;
  const clean=part.split('\n').map(line=>line.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,
   (token,label,url)=>{if(!genericMediaSearch(url))return token;removed=true;return '';}))
   .filter(line=>!/^\s*[-*]?\s*$/.test(line)).join('\n').trim();
  if(removed){
   changed=true;
   if(!clean&&/^\*\*[^\n]+\*\*$/.test(output.at(-1)||''))output.pop();
  }
  if(clean)output.push(clean);
 }
 return changed?output.join('\n\n'):markdown;
}

export function validEditorialMedia(entry) {
 const u=urlOf(entry?.url);
 if(!u||!Object.hasOwn(mediaLabels,entry.kind)||genericMediaSearch(entry.url))return false;
 try { decodeURIComponent(u.pathname); } catch { return false; }
 if(['live-video','studio-audio'].includes(entry.kind)){
  return ['www.youtube.com','youtube.com','m.youtube.com'].includes(u.hostname)&&u.pathname==='/watch'&&
   /^[\w-]{11}$/.test(u.searchParams.get('v')||'')&&!u.searchParams.has('autoplay');
 }
 return u.pathname!=='/'&&!u.searchParams.has('autoplay');
}
const pick=(localized,lang)=>localized[lang]??localized.en;

export function editorialFor(record,lang) {
 const d=dossiers[record?.id];
 if(!d)return undefined;
 const {visual,media,cue}=d;
 return {
  title:pick(d.title,lang),hook:pick(d.hook,lang),albumKey:d.albumKey,year:d.year,
  visual:{galleryIndex:visual.galleryIndex,title:ui[lang]?.look??ui.en.look,alt:lang==='uk'?(visual.galleryIndex===1?'Зворот конверта':'Лицьова обкладинка'):(visual.galleryIndex===1?'Back of the sleeve':'Front cover'),description:pick(visual.description,lang),credit:pick(visual.credit,lang)},
  story:pick(d.story,lang),
  cue:{...cue,note:pick(cue.note,lang)},
  media:validEditorialMedia(media)?{kind:media.kind,url:media.url,title:pick(media.title,lang),context:pick(media.context,lang)}:undefined,
  sources:d.sources.filter(item=>urlOf(item.url)&&!genericMediaSearch(item.url)).map(item=>({...item,label:pick(item.label,lang)}))
 };
}

export function editorialAuditLinks() {
 return Object.keys(dossiers).flatMap(id=>{
  const dossier=editorialFor({id},'en');
  const context='editorial '+id+' · '+dossier.albumKey;
  return [
   ...(dossier.media?[{url:dossier.media.url,context:context+' · '+dossier.media.kind}]:[]),
   ...dossier.sources.map(item=>({url:item.url,context:context+' · source'}))
  ];
 });
}

const anchor=(url,label,decoration='')=>`<a ${decoration}href="${e(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;

/** coverMarkup is trusted HTML from the existing local gallery renderer. */
export function bookletMarkup(record,lang,coverMarkup='') {
 const d=editorialFor(record,lang);
 if(!d)return '';
 const words=ui[lang]||ui.en;
 const m=d.media;
 return `<details class="album-booklet" id="album-booklet" aria-labelledby="booklet-title">
  <summary><span class="booklet-kicker">${e(words.label)} · ${e(d.year)}</span><strong id="booklet-title">${e(d.title)}</strong><span class="booklet-fold">${e(words.open)}</span></summary>
  <div class="booklet-pages">
   <div class="booklet-cover-page"><h3>${e(d.visual.title)}</h3>
    ${coverMarkup?`<figure>${coverMarkup}<figcaption>${e(d.visual.credit)}</figcaption></figure>`:`<small>${e(d.visual.credit)}</small>`}
    <p>${e(d.visual.description)}</p>
   </div>
   <div><h3>${e(words.studio)}</h3>${d.story.map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}</div>
   <div><h3>${e(words.listen)}</h3><span class="editorial-cue">${e(d.cue.position)} · ${e(d.cue.track)}</span><p>${e(d.cue.note)}</p>
   ${m?`<div class="editorial-media">${anchor(m.url,m.title,`data-editorial-media="${e(m.kind)}" `)}<small>${e(pick(mediaLabels[m.kind],lang))} · ${e(m.context)}</small></div>`:''}
   <div class="booklet-links editorial-sources">${d.sources.map(item=>anchor(item.url,item.label)).join('')}</div></div>
  </div>
 </details>`;
}
